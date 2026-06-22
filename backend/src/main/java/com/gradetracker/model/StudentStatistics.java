package com.gradetracker.model;

import java.util.Map;

public class StudentStatistics {
    private Double averageScore;
    private Double highestScore;
    private Double lowestScore;
    private Integer totalStudents;
    private Map<String, Long> gradeDistribution;

    public StudentStatistics() {
    }

    public StudentStatistics(Double averageScore, Double highestScore, Double lowestScore, Integer totalStudents, Map<String, Long> gradeDistribution) {
        this.averageScore = averageScore;
        this.highestScore = highestScore;
        this.lowestScore = lowestScore;
        this.totalStudents = totalStudents;
        this.gradeDistribution = gradeDistribution;
    }

    public Double getAverageScore() {
        return averageScore;
    }

    public void setAverageScore(Double averageScore) {
        this.averageScore = averageScore;
    }

    public Double getHighestScore() {
        return highestScore;
    }

    public void setHighestScore(Double highestScore) {
        this.highestScore = highestScore;
    }

    public Double getLowestScore() {
        return lowestScore;
    }

    public void setLowestScore(Double lowestScore) {
        this.lowestScore = lowestScore;
    }

    public Integer getTotalStudents() {
        return totalStudents;
    }

    public void setTotalStudents(Integer totalStudents) {
        this.totalStudents = totalStudents;
    }

    public Map<String, Long> getGradeDistribution() {
        return gradeDistribution;
    }

    public void setGradeDistribution(Map<String, Long> gradeDistribution) {
        this.gradeDistribution = gradeDistribution;
    }
}
