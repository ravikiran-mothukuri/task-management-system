package com.example.Ecommerce.service;

import com.example.Ecommerce.dto.TaskDto;
import com.example.Ecommerce.model.Task;
import com.example.Ecommerce.model.User;
import com.example.Ecommerce.repository.TaskRepository;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;
import java.util.Optional;

@Service
public class TaskService {
    private final TaskRepository taskRepository;


    public TaskService(TaskRepository taskRepository){
        this.taskRepository = taskRepository;

    }

    public Task createTask(TaskDto dto, User user) {
        Task task = new Task();
        task.setTitle(dto.getTitle());
        task.setDescription(dto.getDescription());
        if (dto.getStatus() != null) task.setStatus(dto.getStatus());
        task.setUser(user);
        return taskRepository.save(task);
    }

    /**
     * If user is admin, return all tasks. Otherwise return only user's tasks.
     */
    public List<Task> listTasks(User user) {
        if (user != null && "ADMIN".equalsIgnoreCase(user.getRole())) {
            return taskRepository.findAll();
        } else {
            return taskRepository.findByUserId(user.getId());
        }
    }

    public Task getTaskById(Long id, User user) {
        Optional<Task> opt = taskRepository.findById(id);
        if (opt.isEmpty()) {
            throw new ResponseStatusException(HttpStatus.NOT_FOUND, "Task not found");
        }
        Task task = opt.get();
        // owner or admin can view — for viewing we allow any authenticated to view?
        // Here we allow owner or admin only to view to be strict:
        if (!isOwnerOrAdmin(task, user)) {
            throw new ResponseStatusException(HttpStatus.FORBIDDEN, "Access denied");
        }
        return task;
    }

    public Task updateTask(Long id, TaskDto dto, User user) {
        Task task = taskRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Task not found"));

        // Allow partial updates
        if (dto.getTitle() != null && !dto.getTitle().isBlank()) {
            task.setTitle(dto.getTitle());
        }

        if (dto.getDescription() != null) {
            task.setDescription(dto.getDescription());
        }

        if (dto.getStatus() != null) {
            task.setStatus(dto.getStatus());
        }

        return taskRepository.save(task);
    }



    public void deleteTask(Long id, User user) {
        Task task = taskRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Task not found"));

        if (!isOwnerOrAdmin(task, user)) {
            throw new ResponseStatusException(HttpStatus.FORBIDDEN, "Not allowed to delete this task");
        }

        taskRepository.delete(task);
    }

    private boolean isOwnerOrAdmin(Task task, User user) {
        if (user == null) return false;
        if ("ADMIN".equalsIgnoreCase(user.getRole())) return true;
        return task.getUser() != null && task.getUser().getId().equals(user.getId());
    }
}
