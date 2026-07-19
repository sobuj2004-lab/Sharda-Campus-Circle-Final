package com.sharda.campuscircle.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.sharda.campuscircle.entity.User;
import com.sharda.campuscircle.repository.UserRepository;

@Service
public class UserService {

    @Autowired
    private UserRepository userRepository;

    // Save User
    public User saveUser(User user) {
        return userRepository.save(user);
    }

    // Find User by Email
    public User getUserByEmail(String email) {
        return userRepository.findByEmail(email).orElse(null);
    }
}