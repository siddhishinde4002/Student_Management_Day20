package com.example.demo.service;

import com.example.demo.entity.Student;
import com.example.demo.repository.StudentRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class StudentService {

    private final StudentRepository studentRepository;

    public StudentService(StudentRepository studentRepository) {
        this.studentRepository = studentRepository;
    }

    public List<Student> getAllStudents() {
        return studentRepository.findAll();
    }

    public Optional<Student> getStudentById(Integer id) {
        return studentRepository.findById(id);
    }

    public String validateStudent(Student student) {
        if (student == null) {
            return "Request body is missing or invalid JSON.";
        }
        if (student.getFullName() == null || student.getFullName().isBlank()) {
            return "fullName is required.";
        }
        if (student.getEmail() == null || student.getEmail().isBlank() || !student.getEmail().contains("@")) {
            return "A valid email is required.";
        }
        if (student.getCity() == null || student.getCity().isBlank()) {
            return "city is required.";
        }
        return null;
    }

    public Student createStudent(Student student) {
        student.setStudentId(null); // Let MySQL AUTO_INCREMENT assign student_id
        return studentRepository.save(student);
    }

    public Optional<Student> updateStudent(Integer id, Student updatedData) {
        return studentRepository.findById(id).map(existing -> {
            existing.setFullName(updatedData.getFullName());
            existing.setEmail(updatedData.getEmail());
            existing.setCity(updatedData.getCity());
            return studentRepository.save(existing);
        });
    }

    public boolean deleteStudent(Integer id) {
        if (!studentRepository.existsById(id)) {
            return false;
        }
        studentRepository.deleteById(id);
        return true;
    }
}