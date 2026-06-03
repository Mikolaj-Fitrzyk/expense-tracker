package com.expensetracker.service;

import com.expensetracker.repository.UserRepository;
import com.expensetracker.repository.model.UserAccount;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class UserService {

    private final UserRepository userRepository;

    public UserService(UserRepository userRepository) {
        this.userRepository = userRepository;
    }

    public List<UserAccount> getAllUsers() {
        return userRepository.findAll();
    }

    //temp
    public UserAccount getFirstUser() {
        return userRepository.findAll().getFirst();
    }
}
