
package com.careerconnect.service;

import com.careerconnect.dto.RegisterRequest;
import com.careerconnect.entity.User;
import com.careerconnect.repository.UserRepository;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpStatus;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import java.nio.charset.StandardCharsets;
import java.security.MessageDigest;
import java.util.Locale;

@Service
public class UserService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final ResumeStorageService resumeStorageService;

    @Value("abc123#")
    private String adminInvitationCode;

    public UserService(
            UserRepository userRepository,
            PasswordEncoder passwordEncoder,
            ResumeStorageService resumeStorageService) {

        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
        this.resumeStorageService = resumeStorageService;
    }

    public User registerUser(RegisterRequest request) {

        String email = request.getEmail().trim().toLowerCase(Locale.ROOT);

        if (userRepository.findByEmail(email).isPresent()) {
            throw new ResponseStatusException(
                    HttpStatus.CONFLICT,
                    "Email is already registered"
            );
        }

        String requestedRole = request.getRole()
                .trim()
                .toUpperCase(Locale.ROOT);

        if (!requestedRole.equals("STUDENT") &&
                !requestedRole.equals("ADMIN")) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Invalid registration role"
            );
        }

        User user = new User();

        user.setName(request.getName().trim());
        user.setEmail(email);

        // Always encrypt the password before saving it.
        user.setPasswordHash(
                passwordEncoder.encode(request.getPassword())
        );

        user.setLocation(requireValue(request.getLocation(), "Location"));
        user.setMobile(requireValue(request.getMobile(), "Mobile number"));

        if (!user.getMobile().matches("[0-9]{10}")) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Enter a valid 10-digit mobile number"
            );
        }

        if (requestedRole.equals("STUDENT")) {

            user.setRole("STUDENT");
            user.setDepartment(
                    requireValue(request.getDepartment(), "Department")
            );

            String resumeFileName =
                    resumeStorageService.storePdf(request.getResume());

            user.setResumePath(resumeFileName);

        } else {

            user.setRole("ADMIN");
            user.setCompanyName(
                    requireValue(request.getCompanyName(), "Company name")
            );

            String submittedCode = request.getInvitationCode();

            if (submittedCode == null ||
                    !MessageDigest.isEqual(
                            submittedCode.getBytes(StandardCharsets.UTF_8),
                            adminInvitationCode.getBytes(StandardCharsets.UTF_8))) {

                throw new ResponseStatusException(
                        HttpStatus.FORBIDDEN,
                        "Invalid admin invitation code"
                );
            }
        }

        return userRepository.save(user);
    }

    private String requireValue(String value, String fieldName) {

        if (value == null || value.trim().isEmpty()) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    fieldName + " is required"
            );
        }

        return value.trim();
    }
}

