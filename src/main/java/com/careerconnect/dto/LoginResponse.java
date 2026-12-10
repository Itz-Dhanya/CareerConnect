package com.careerconnect.dto;

public record LoginResponse(
        String message,
        String email,
        String role
) {}
