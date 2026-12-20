package com.example.demo.controller;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api")
public class HelloController {

    @GetMapping("/hello")
    public String helloWorld() {
        return "Hello World from Spring Boot!";
    }

   @GetMapping("/students/sample")
    public List sampleStudents() {
         return List.of(
            Map.of("studentId", 1, "fullName", "Aarav Patil", "email", "aarav@example.edu", "city", "Loni"),
            Map.of("studentId", 2, "fullName", "Meera Joshi", "email", "meera@example.edu", "city", "Pune")
    );
}
}