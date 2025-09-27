package com.example.demo.service;


import com.example.demo.apiResponse.ApiResponse;
import com.example.demo.model.User;
import com.example.demo.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class UserService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder; // បន្ថែម encoder

    @Autowired
    public UserService(UserRepository userRepository, PasswordEncoder passwordEncoder){
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
    }

    public ResponseEntity<ApiResponse<List<User>>> getAllUser(){
        List<User> userList = userRepository.findAll();
        ApiResponse<List<User>> response = new ApiResponse<>(
                true,
                "Get user success",
                userList
        );
        return ResponseEntity.ok(response);
    }

    public ResponseEntity<ApiResponse<User>> createUser(User user){
        // encode password មុន save
        user.setPassword(passwordEncoder.encode(user.getPassword()));
        User createUser = userRepository.save(user);
        return ResponseEntity.ok(
                new ApiResponse<>(
                        true,
                        "Create user Success",
                        createUser
                )
        );
    }

    public ResponseEntity<ApiResponse<User>> updateUser(User user){
        User existingUser = userRepository.findById(user.getId()).orElseThrow();

        existingUser.setUsername(user.getUsername());
        existingUser.setEmail(user.getEmail());

        // encode password បើមានការកែប្រែ
        existingUser.setPassword(passwordEncoder.encode(user.getPassword()));

        existingUser.setRole(user.getRole());

        User updateUser = userRepository.save(existingUser);
        ApiResponse<User> response = new ApiResponse<>(
                true,
                "Update user success",
                updateUser
        );
        return ResponseEntity.ok(response);
    }

    public ResponseEntity<ApiResponse<String>> deleteUser(Long id){
        if(!userRepository.existsById(id)){
            return ResponseEntity.badRequest()
                    .body(
                            new ApiResponse<>(
                                    false,
                                    "User not found",
                                    null
                            )
                    );
        }
        userRepository.deleteById(id);
        return ResponseEntity.ok(
                new ApiResponse<>(
                        true,
                        "User deleted successfully",
                        null
                )
        );
    }
}
