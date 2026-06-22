package com.gradetracker.service;

import com.gradetracker.exception.ResourceNotFoundException;
import com.gradetracker.model.Student;
import com.gradetracker.model.StudentStatistics;
import com.gradetracker.repository.StudentRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.*;
import java.util.stream.Collectors;

@Service
public class StudentService {

    private final StudentRepository repository;

    @Autowired
    public StudentService(StudentRepository repository) {
        this.repository = repository;
    }

    public List<Student> getAllStudents(String search, String sortBy, String direction) {
        List<Student> students = repository.findAll();

        // 1. Search Filter (by Name or ID, case-insensitive)
        if (search != null && !search.trim().isEmpty()) {
            String lowerSearch = search.toLowerCase().trim();
            students = students.stream()
                    .filter(s -> s.getName().toLowerCase().contains(lowerSearch) || 
                                 s.getId().toLowerCase().contains(lowerSearch))
                    .collect(Collectors.toList());
        }

        // 2. Sorting
        if (sortBy != null && !sortBy.trim().isEmpty()) {
            Comparator<Student> comparator;
            switch (sortBy.toLowerCase()) {
                case "name":
                    comparator = Comparator.comparing(Student::getName, String.CASE_INSENSITIVE_ORDER);
                    break;
                case "score":
                    comparator = Comparator.comparing(Student::getScore);
                    break;
                case "id":
                default:
                    comparator = Comparator.comparing(Student::getId);
                    break;
            }

            if ("desc".equalsIgnoreCase(direction)) {
                comparator = comparator.reversed();
            }

            students.sort(comparator);
        }

        return students;
    }

    public Student getStudentById(String id) {
        return repository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Student not found with ID: " + id));
    }

    public Student createStudent(Student student) {
        if (repository.existsById(student.getId())) {
            throw new IllegalArgumentException("Student with ID " + student.getId() + " already exists.");
        }
        return repository.save(student);
    }

    public Student updateStudent(String id, Student studentDetails) {
        Student student = getStudentById(id);
        student.setName(studentDetails.getName());
        student.setScore(studentDetails.getScore());
        return repository.save(student);
    }

    public void deleteStudent(String id) {
        if (!repository.existsById(id)) {
            throw new ResourceNotFoundException("Student not found with ID: " + id);
        }
        repository.deleteById(id);
    }

    public StudentStatistics getStatistics() {
        List<Student> students = repository.findAll();
        int total = students.size();
        
        if (total == 0) {
            Map<String, Long> emptyDistribution = new LinkedHashMap<>();
            emptyDistribution.put("A", 0L);
            emptyDistribution.put("B", 0L);
            emptyDistribution.put("C", 0L);
            emptyDistribution.put("D", 0L);
            emptyDistribution.put("F", 0L);
            return new StudentStatistics(0.0, 0.0, 0.0, 0, emptyDistribution);
        }

        double average = students.stream()
                .mapToDouble(Student::getScore)
                .average()
                .orElse(0.0);

        // Round average to 2 decimal places
        average = Math.round(average * 100.0) / 100.0;

        double max = students.stream()
                .mapToDouble(Student::getScore)
                .max()
                .orElse(0.0);

        double min = students.stream()
                .mapToDouble(Student::getScore)
                .min()
                .orElse(0.0);

        // Calculate Grade Distribution
        Map<String, Long> distribution = new LinkedHashMap<>();
        distribution.put("A", 0L);
        distribution.put("B", 0L);
        distribution.put("C", 0L);
        distribution.put("D", 0L);
        distribution.put("F", 0L);

        for (Student s : students) {
            double score = s.getScore();
            if (score >= 90.0) {
                distribution.put("A", distribution.get("A") + 1);
            } else if (score >= 80.0) {
                distribution.put("B", distribution.get("B") + 1);
            } else if (score >= 70.0) {
                distribution.put("C", distribution.get("C") + 1);
            } else if (score >= 60.0) {
                distribution.put("D", distribution.get("D") + 1);
            } else {
                distribution.put("F", distribution.get("F") + 1);
            }
        }

        return new StudentStatistics(average, max, min, total, distribution);
    }
}
