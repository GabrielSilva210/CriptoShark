package br.com.criptoshark.service;

import br.com.criptoshark.dto.RegisterRequest;
import br.com.criptoshark.repository.UserRepository;
import br.com.criptoshark.entity.User;

import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.Optional;

@Service
public class AuthService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    public AuthService(
            UserRepository userRepository,
            PasswordEncoder passwordEncoder) {
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
    }

    public User register(RegisterRequest request) {

        String email = request.getEmail().trim().toLowerCase();

        if (userRepository.existsByEmail(email)) {
            throw new RuntimeException("E-mail já cadastrado.");
        }

        if (request.getPassword() == null ||
                request.getPassword().length() < 8) {
            throw new RuntimeException(
                "A senha deve ter pelo menos 8 caracteres."
            );
        }

        User user = new User();

        user.setName(request.getName().trim());
        user.setEmail(email);
        user.setPassword(
            passwordEncoder.encode(request.getPassword())
        );

        return userRepository.save(user);
    }

    public boolean validateLogin(String email, String password) {

        return userRepository.findByEmail(
                email.trim().toLowerCase()
        ).map(user ->
                passwordEncoder.matches(
                    password,
                    user.getPassword()
                )
        ).orElse(false);
    }

    public Optional<User> findByEmail(String email) {

        return userRepository.findByEmail(
                email.trim().toLowerCase()
        );
    }
}
