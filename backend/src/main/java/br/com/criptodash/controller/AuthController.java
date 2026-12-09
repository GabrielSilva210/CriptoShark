
package br.com.criptodash.controller;

import br.com.criptodash.dto.LoginRequest;
import br.com.criptodash.dto.RegisterRequest;
import br.com.criptodash.entity.User;
import br.com.criptodash.service.AuthService;

import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpSession;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.web.csrf.CsrfToken;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

    private final AuthService authService;

    public AuthController(AuthService authService) {
        this.authService = authService;
    }

    // Fornece o token CSRF para o React
    @GetMapping("/csrf")
    public Map<String, String> csrf(CsrfToken token) {
        return Map.of(
            "token", token.getToken(),
            "headerName", token.getHeaderName()
        );
    }

    // Cadastro
    @PostMapping("/register")
    public ResponseEntity<?> register(
            @RequestBody RegisterRequest request) {

        try {
            User user = authService.register(request);

            return ResponseEntity.status(HttpStatus.CREATED).body(
                Map.of(
                    "message", "Cadastro realizado!",
                    "name", user.getName(),
                    "email", user.getEmail()
                )
            );

        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().body(
                Map.of("message", e.getMessage())
            );
        }
    }

    // Login
    @PostMapping("/login")
    public ResponseEntity<?> login(
            @RequestBody LoginRequest request,
            HttpServletRequest httpRequest) {

        boolean valid = authService.validateLogin(
            request.getEmail(),
            request.getPassword()
        );

        if (!valid) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED)
                .body(Map.of("message", "E-mail ou senha incorretos."));
        }

        HttpSession session = httpRequest.getSession(true);

        httpRequest.changeSessionId();

        session.setAttribute(
            "userEmail",
            request.getEmail().trim().toLowerCase()
        );

        return ResponseEntity.ok(
            Map.of("message", "Login realizado com sucesso!")
        );
    }

    // Verificar sessão
    @GetMapping("/me")
    public ResponseEntity<?> me(HttpSession session) {

        String email = (String) session.getAttribute("userEmail");

        if (email == null) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED)
                .body(Map.of("message", "Não autenticado."));
        }

        return authService.findByEmail(email)
            .<ResponseEntity<?>>map(user -> ResponseEntity.ok(
                Map.of(
                    "name", user.getName(),
                    "email", user.getEmail()
                )
            ))
            .orElseGet(() -> {
                session.invalidate();
                return ResponseEntity.status(HttpStatus.UNAUTHORIZED)
                    .body(Map.of("message", "Usuário não encontrado."));
            });
    }

    // Logout
    @PostMapping("/logout")
    public ResponseEntity<?> logout(HttpSession session) {

        session.invalidate();

        return ResponseEntity.ok(
            Map.of("message", "Logout realizado!")
        );
    }
}
