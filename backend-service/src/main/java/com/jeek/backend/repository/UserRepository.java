package com.jeek.backend.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.jeek.backend.model.Users;

import java.util.Optional;
import java.util.UUID;

public interface UserRepository extends JpaRepository<Users, UUID> {
    Optional<Users> findByUsername(String username);
}