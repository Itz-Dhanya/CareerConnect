
package com.careerconnect.controller;

import com.careerconnect.dto.RegisterRequest;
import com.careerconnect.dto.RegistrationResponse;
import com.careerconnect.entity.User;
import com.careerconnect.service.UserService;

import jakarta.validation.Valid;

import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/users")
public class UserController {

    private final UserService userService;

    public UserController(UserService userService) {
        this.userService = userService;
    }

    @PostMapping(
            value = "/register",
            consumes = MediaType.MULTIPART_FORM_DATA_VALUE
    )
    public ResponseEntity<RegistrationResponse> registerUser(
            @Valid @ModelAttribute RegisterRequest request) {

        User user = userService.registerUser(request);

        RegistrationResponse response =
                new RegistrationResponse(
                        user.getId(),
                        user.getName(),
                        user.getEmail(),
                        user.getRole(),
                        "Registration successful"
                );

        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(response);
    }
}

