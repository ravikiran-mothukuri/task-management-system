package com.example.Ecommerce.service;

import com.example.Ecommerce.model.User;
import com.example.Ecommerce.repository.UserRepository;
import com.example.Ecommerce.security.JwtUtil;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Service;

@Service
public class UserService {

    private UserRepository userRepository;
    private JwtUtil jwtUtil;

    private BCryptPasswordEncoder encoder = new BCryptPasswordEncoder();

    public UserService(UserRepository userRepository,JwtUtil jwtUtil){
        this.userRepository= userRepository;
        this.jwtUtil= jwtUtil;
    }

    public ResponseEntity<?> register(User user){
        User existing= userRepository.findByEmail(user.getEmail());

        if(existing!=null){
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body("Email already Existed.");
        }
        user.setPassword(encoder.encode(user.getPassword()));
        if(user.getRole()==null)
        {
            user.setRole("USER");
        }
        userRepository.save(user);
        return ResponseEntity.status(HttpStatus.CREATED).body("User Registered successfully.");
    }

    public ResponseEntity<?> login(String email, String password){
        User user= userRepository.findByEmail(email);
        if(user==null)
        {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body("User is Not Found.");
        }
        if(!encoder.matches(password,user.getPassword())){
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body("Incorrect Password.");
        }

        return ResponseEntity.ok(jwtUtil.generateToken(email));
    }
}
