
package com.careerconnect.dto;

public record RegistrationResponse(
        Long id,
        String name,
        String email,
        String role,
        String message
) {}

