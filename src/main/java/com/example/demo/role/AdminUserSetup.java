package com.example.demo.role;


import com.example.demo.model.User;
import com.example.demo.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.crypto.password.PasswordEncoder;

@Configuration
public class AdminUserSetup implements CommandLineRunner {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @Override
    public void run(String... args) throws Exception {
        // Check by email instead of ID
        if (userRepository.findByEmail("seth.dev.1100@gmail.com").isEmpty()) {
            User admin = new User();
            admin.setUsername("Admin");
            admin.setEmail("seth.dev.1100@gmail.com");
            admin.setPassword(passwordEncoder.encode("Pisethlove12"));
            admin.setRole("ADMIN");
            userRepository.save(admin);
            System.out.println("✅ Admin user created!");
        } else {
            System.out.println("ℹ️ Admin already exists, skipping creation.");
        }
    }
}