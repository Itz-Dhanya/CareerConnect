
package com.careerconnect.service;

import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;
import org.springframework.web.server.ResponseStatusException;
import org.springframework.http.HttpStatus;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.UUID;

@Service
public class ResumeStorageService {

    private static final long MAX_FILE_SIZE = 5 * 1024 * 1024;

    private final Path uploadDirectory =
            Path.of("uploads", "resumes").toAbsolutePath().normalize();

    public String storePdf(MultipartFile file) {

        if (file == null || file.isEmpty()) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Please upload your resume PDF"
            );
        }

        if (file.getSize() > MAX_FILE_SIZE) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Resume must be 5 MB or smaller"
            );
        }

        String originalName = file.getOriginalFilename();

        if (originalName == null ||
                !originalName.toLowerCase().endsWith(".pdf")) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Only PDF resumes are allowed"
            );
        }

        try {
            byte[] content = file.getBytes();

            // Check that the file begins with the PDF signature.
            if (content.length < 5 ||
                    content[0] != '%' ||
                    content[1] != 'P' ||
                    content[2] != 'D' ||
                    content[3] != 'F' ||
                    content[4] != '-') {

                throw new ResponseStatusException(
                        HttpStatus.BAD_REQUEST,
                        "The uploaded file is not a valid PDF"
                );
            }

            Files.createDirectories(uploadDirectory);

            // Use a generated filename instead of the original filename.
            String storedFileName = UUID.randomUUID() + ".pdf";

            Path destination = uploadDirectory
                    .resolve(storedFileName)
                    .normalize();

            if (!destination.startsWith(uploadDirectory)) {
                throw new ResponseStatusException(
                        HttpStatus.BAD_REQUEST,
                        "Invalid file path"
                );
            }

            Files.write(destination, content);

            return storedFileName;

        } catch (IOException exception) {
            throw new ResponseStatusException(
                    HttpStatus.INTERNAL_SERVER_ERROR,
                    "Unable to store the resume"
            );
        }
    }
}
