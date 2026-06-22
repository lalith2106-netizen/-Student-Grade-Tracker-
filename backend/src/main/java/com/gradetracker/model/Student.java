package com.gradetracker.model;

import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

public class Student {
    
    @NotBlank(message = "Student ID is required")
    private String id;
    
    @NotBlank(message = "Student Name is required")
    @Size(min = 2, max = 50, message = "Student Name must be between 2 and 50 characters")
    private String name;
    
    @NotNull(message = "Grade/Score is required")
    @Min(value = 0, message = "Grade/Score must be at least 0")
    @Max(value = 100, message = "Grade/Score cannot exceed 100")
    private Double score;

    public Student() {
    }

    public Student(String id, String name, Double score) {
        this.id = id;
        this.name = name;
        this.score = score;
    }

    public String getId() {
        return id;
    }

    public void setId(String id) {
        this.id = id;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public Double getScore() {
        return score;
    }

    public void setScore(Double score) {
        this.score = score;
    }

    @Override
    public String toString() {
        return "Student{" +
                "id='" + id + '\'' +
                ", name='" + name + '\'' +
                ", score=" + score +
                '}';
    }
}
