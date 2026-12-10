package com.careerconnect.dto;

import java.time.LocalDateTime;

public record AdminApplicationResponse(
    Long id,
    String studentName,
    String studentEmail,
    String opportunityTitle,
    LocalDateTime appliedAt,
    String status
) {}
