package com.popmap.backend;

import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Service;

@Service
public class AuthService {

    private final UserRepository userRepository;
    private final BCryptPasswordEncoder passwordEncoder;

    public AuthService(UserRepository userRepository) {
        this.userRepository = userRepository;
        this.passwordEncoder = new BCryptPasswordEncoder();
    }

    public User signUp(
        String firstName,
        String lastName,
        String email,
        String password
    ) {
        String normalizedEmail = email
            .trim()
            .toLowerCase();

        if (userRepository.existsByEmail(normalizedEmail)) {
            throw new IllegalArgumentException(
                "An account with this email already exists."
            );
        }

        User user = new User();

        user.setFirstName(firstName.trim());
        user.setLastName(lastName.trim());
        user.setEmail(normalizedEmail);
        user.setPassword(
            passwordEncoder.encode(password)
        );

        return userRepository.save(user);
    }

    public User login(
        String email,
        String password
    ) {
        String normalizedEmail = email
            .trim()
            .toLowerCase();

        User user = userRepository
            .findByEmail(normalizedEmail)
            .orElseThrow(() ->
                new IllegalArgumentException(
                    "Invalid email or password."
                )
            );

        if (
            !passwordEncoder.matches(
                password,
                user.getPassword()
            )
        ) {
            throw new IllegalArgumentException(
                "Invalid email or password."
            );
        }

        return user;
    }

    public User resetPassword(
        String email,
        String newPassword
    ) {
        String normalizedEmail = email
            .trim()
            .toLowerCase();

        User user = userRepository
            .findByEmail(normalizedEmail)
            .orElseThrow(() ->
                new IllegalArgumentException(
                    "No account found with this email."
                )
            );

        user.setPassword(
            passwordEncoder.encode(newPassword)
        );

        return userRepository.save(user);
    }

    public User updateProfile(
        Long userId,
        String firstName,
        String lastName,
        String email
    ) {
        User user = userRepository
            .findById(userId)
            .orElseThrow(() ->
                new IllegalArgumentException(
                    "User not found."
                )
            );

        String normalizedEmail = email
            .trim()
            .toLowerCase();

        userRepository
            .findByEmail(normalizedEmail)
            .ifPresent(existingUser -> {
                if (!existingUser.getId().equals(userId)) {
                    throw new IllegalArgumentException(
                        "An account with this email already exists."
                    );
                }
            });

        user.setFirstName(firstName.trim());
        user.setLastName(lastName.trim());
        user.setEmail(normalizedEmail);

        return userRepository.save(user);
    }
}