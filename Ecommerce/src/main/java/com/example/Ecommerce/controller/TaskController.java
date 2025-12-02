package com.example.Ecommerce.controller;


import com.example.Ecommerce.dto.TaskDto;
import com.example.Ecommerce.model.Task;
import com.example.Ecommerce.model.User;
import com.example.Ecommerce.repository.UserRepository;
import com.example.Ecommerce.service.TaskService;
//import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@CrossOrigin(origins = "http://localhost:5173")
@RequestMapping("/api/v1/tasks")
public class TaskController {


        private final TaskService taskService;
        private final UserRepository userRepository;

        public TaskController(TaskService taskService, UserRepository userRepository){
            this.taskService = taskService;
            this.userRepository = userRepository;
        }

        // helper to get current User from security context (your JwtAuthFilter sets principal = User)
        private User getCurrentUser() {
            Object principal = SecurityContextHolder.getContext().getAuthentication().getPrincipal();
            if (principal instanceof User) {
                // principal is the full User entity loaded in JwtAuthFilter
                return (User) principal;
            } else if (principal instanceof String) {
                // fallback: principal may be username string; try lookup
                String email = (String) principal;
                return userRepository.findByEmail(email);
            }
            return null;
        }

        @PostMapping
        public ResponseEntity<?> createTask(@RequestBody TaskDto dto) {
            User current = getCurrentUser();
            if (current == null) return ResponseEntity.status(401).body("Unauthorized");

            Task created = taskService.createTask(dto, current);
            return ResponseEntity.status(201).body(created);
        }

        @GetMapping
        public ResponseEntity<?> listTasks() {
            User current = getCurrentUser();
            if (current == null) return ResponseEntity.status(401).body("Unauthorized");

            List<Task> tasks = taskService.listTasks(current);
            return ResponseEntity.ok(tasks);
        }

        @GetMapping("/{id}")
        public ResponseEntity<?> getTask(@PathVariable Long id) {
            User current = getCurrentUser();
            if (current == null) return ResponseEntity.status(401).body("Unauthorized");

            Task t = taskService.getTaskById(id, current);
            return ResponseEntity.ok(t);
        }

        @PutMapping("/{id}")
        public ResponseEntity<?> updateTask(@PathVariable Long id,@RequestBody TaskDto dto) {
            User current = getCurrentUser();
            if (current == null) return ResponseEntity.status(401).body("Unauthorized");

            Task updated = taskService.updateTask(id, dto, current);
            return ResponseEntity.ok(updated);
        }

        @DeleteMapping("/{id}")
        public ResponseEntity<?> deleteTask(@PathVariable Long id) {
            User current = getCurrentUser();
            if (current == null) return ResponseEntity.status(401).body("Unauthorized");

            taskService.deleteTask(id, current);
            return ResponseEntity.noContent().build();
        }
}
