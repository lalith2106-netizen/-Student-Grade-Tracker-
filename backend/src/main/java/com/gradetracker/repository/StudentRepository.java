package com.gradetracker.repository;

import com.gradetracker.model.Student;
import org.springframework.stereotype.Repository;

import java.util.ArrayList;
import java.util.List;
import java.util.Optional;
import java.util.concurrent.ConcurrentHashMap;

@Repository
public class StudentRepository {
    
    private final ConcurrentHashMap<String, Student> studentMap = new ConcurrentHashMap<>();

    public StudentRepository() {
        // Pre-seed some mock data for realistic initial statistics and visuals
        studentMap.put("ST1001", new Student("ST1001", "Liam Neeson", 92.5));
        studentMap.put("ST1002", new Student("ST1002", "Jane Watson", 85.0));
        studentMap.put("ST1003", new Student("ST1003", "Bruce Wayne", 78.0));
        studentMap.put("ST1004", new Student("ST1004", "Clark Kent", 64.5));
        studentMap.put("ST1005", new Student("ST1005", "Peter Parker", 48.0));
        studentMap.put("ST1006", new Student("ST1006", "Diana Prince", 97.0));
        studentMap.put("ST1007", new Student("ST1007", "Tony Stark", 99.5));
        studentMap.put("ST1008", new Student("ST1008", "Steve Rogers", 74.0));
    }

    public List<Student> findAll() {
        return new ArrayList<>(studentMap.values());
    }

    public Optional<Student> findById(String id) {
        if (id == null) return Optional.empty();
        return Optional.ofNullable(studentMap.get(id));
    }

    public boolean existsById(String id) {
        if (id == null) return false;
        return studentMap.containsKey(id);
    }

    public Student save(Student student) {
        studentMap.put(student.getId(), student);
        return student;
    }

    public boolean deleteById(String id) {
        if (id == null || !studentMap.containsKey(id)) {
            return false;
        }
        studentMap.remove(id);
        return true;
    }
}
