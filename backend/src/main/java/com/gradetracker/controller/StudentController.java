package com.gradetracker.controller;

import com.gradetracker.model.Student;
import com.gradetracker.model.StudentStatistics;
import com.gradetracker.service.StudentService;
import jakarta.servlet.http.HttpServletResponse;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.io.IOException;
import java.io.PrintWriter;
import java.util.List;

@RestController
@RequestMapping("/api/students")
@CrossOrigin(origins = "*") // Allows seamless frontend-backend connection locally
public class StudentController {

    private final StudentService service;

    @Autowired
    public StudentController(StudentService service) {
        this.service = service;
    }

    // GET /api/students - List all students, supporting optional search, sort by, and direction
    @GetMapping
    public ResponseEntity<List<Student>> getAllStudents(
            @RequestParam(required = false) String search,
            @RequestParam(required = false, defaultValue = "id") String sortBy,
            @RequestParam(required = false, defaultValue = "asc") String direction) {
        return ResponseEntity.ok(service.getAllStudents(search, sortBy, direction));
    }

    // GET /api/students/{id} - Get a single student by ID
    @GetMapping("/{id}")
    public ResponseEntity<Student> getStudentById(@PathVariable String id) {
        return ResponseEntity.ok(service.getStudentById(id));
    }

    // POST /api/students - Create a new student (with input validation)
    @PostMapping
    public ResponseEntity<Student> createStudent(@Valid @RequestBody Student student) {
        Student created = service.createStudent(student);
        return new ResponseEntity<>(created, HttpStatus.CREATED);
    }

    // PUT /api/students/{id} - Update student details by ID (with input validation)
    @PutMapping("/{id}")
    public ResponseEntity<Student> updateStudent(
            @PathVariable String id,
            @Valid @RequestBody Student studentDetails) {
        return ResponseEntity.ok(service.updateStudent(id, studentDetails));
    }

    // DELETE /api/students/{id} - Delete student by ID
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteStudent(@PathVariable String id) {
        service.deleteStudent(id);
        return ResponseEntity.noContent().build();
    }

    // GET /api/students/statistics - Calculate and get grade statistics
    @GetMapping("/statistics")
    public ResponseEntity<StudentStatistics> getStatistics() {
        return ResponseEntity.ok(service.getStatistics());
    }

    // GET /api/students/export/csv - Export students report as a CSV file
    @GetMapping("/export/csv")
    public void exportToCSV(HttpServletResponse response) throws IOException {
        response.setContentType("text/csv");
        response.setCharacterEncoding("UTF-8");
        response.setHeader("Content-Disposition", "attachment; filename=\"student_grade_report.csv\"");

        try (PrintWriter writer = response.getWriter()) {
            // Write Header
            writer.println("Student ID,Student Name,Grade/Score,Letter Grade");

            List<Student> students = service.getAllStudents(null, "id", "asc");
            for (Student s : students) {
                String nameEscaped = s.getName().replace("\"", "\"\"");
                writer.println(String.format("\"%s\",\"%s\",%.2f,\"%s\"",
                        s.getId(),
                        nameEscaped,
                        s.getScore(),
                        getLetterGrade(s.getScore())));
            }
        }
    }

    // Helper method to convert score to grade letter
    private String getLetterGrade(double score) {
        if (score >= 90.0) return "A";
        if (score >= 80.0) return "B";
        if (score >= 70.0) return "C";
        if (score >= 60.0) return "D";
        return "F";
    }
}
