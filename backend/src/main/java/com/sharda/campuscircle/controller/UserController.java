package com.sharda.campuscircle.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.sharda.campuscircle.entity.User;
import com.sharda.campuscircle.service.UserService;

@RestController
@RequestMapping("/api/users")
@CrossOrigin(origins = {
    "http://localhost:5173",
    "http://localhost:5174"
})
public class UserController {

    @Autowired
    private UserService userService;

    // Signup API
    @PostMapping("/signup")
    public User signup(@RequestBody User user) {
        return userService.saveUser(user);
    }


    // Login API
    @PostMapping("/login")
public User login(@RequestBody User user) {

    System.out.println("Login Email: " + user.getEmail());
    System.out.println("Login Password: " + user.getPassword());

    User existingUser = userService.getUserByEmail(user.getEmail());

    System.out.println("DB User: " + existingUser);

    if (existingUser != null &&
        existingUser.getPassword().equals(user.getPassword())) {

        return existingUser;
    }

    return null;
}

    // Get User By Email
    @GetMapping("/{email}")
    public User getUser(@PathVariable String email) {
        return userService.getUserByEmail(email);
    }
}