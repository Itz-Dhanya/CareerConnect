
package com.careerconnect.dto;

import jakarta.validation.constraints.NotBlank;

public record OpportunityRequest(

    @NotBlank
    String title,

    @NotBlank
    String company,

    @NotBlank
    String location,

    @NotBlank
    String type,

    @NotBlank
    String description,

    String eligibility,

    String applicationLink

) {}

