package com.careerconnect.dto;

import jakarta.validation.constraints.NotNull;

public record ApplicationRequest(

    @NotNull
    Long opportunityId

) {}
