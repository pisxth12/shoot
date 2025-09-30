package com.example.demo.controller;

import com.example.demo.model.User;
import com.example.demo.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = "http://localhost:5173")
public class AuthController {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody User loginRequest){
        return userRepository.findByEmail(loginRequest.getEmail())
                .map(user -> {
                    if(passwordEncoder.matches(loginRequest.getPassword(), user.getPassword())){
                        // ✅ Return JSON with role
                        return ResponseEntity.ok(Map.of(
                                "message", "Login success!",
                                "role", user.getRole()
                        ));
                    } else {
                        return ResponseEntity.status(401).body(Map.of(
                                "message", "Invalid password"
                        ));
                    }
                })
                .orElse(ResponseEntity.status(401).body(Map.of(
                        "message", "Email not found"
                )));
    }
}
