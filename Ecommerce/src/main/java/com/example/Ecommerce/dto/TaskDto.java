package com.example.Ecommerce.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import lombok.Data;


@Data
public class TaskDto {

    @Size(max = 150, message = "Title max length is 150")
    private String title;

    @Size(max = 2000, message = "Description too long")
    private String description;

    // optional status field for updates (can be null for create)
    private String status;
}
