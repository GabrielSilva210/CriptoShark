package br.com.criptoshark.controller;

import br.com.criptoshark.service.FavoriteService;

import jakarta.servlet.http.HttpSession;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;
import java.util.regex.Pattern;

@RestController
@RequestMapping("/api/favorites")
public class FavoriteController {

    // ids da CoinGecko: letras, números, hífen, ponto e underscore
    private static final Pattern COIN_ID = Pattern.compile("^[A-Za-z0-9._-]{1,100}$");

    private final FavoriteService favoriteService;

    public FavoriteController(FavoriteService favoriteService) {
        this.favoriteService = favoriteService;
    }

    // Lista os favoritos do usuário logado
    @GetMapping
    public ResponseEntity<?> list(HttpSession session) {
        String email = currentEmail(session);
        if (email == null) return unauthorized();

        List<String> favorites = favoriteService.list(email);
        return ResponseEntity.ok(Map.of("favorites", favorites));
    }

    // Adiciona (idempotente)
    @PutMapping("/{coinId}")
    public ResponseEntity<?> add(@PathVariable String coinId, HttpSession session) {
        String email = currentEmail(session);
        if (email == null) return unauthorized();

        if (!COIN_ID.matcher(coinId).matches()) {
            return ResponseEntity.badRequest()
                .body(Map.of("message", "Id de moeda inválido."));
        }

        favoriteService.add(email, coinId);
        return ResponseEntity.ok(Map.of("favorites", favoriteService.list(email)));
    }

    // Remove (idempotente)
    @DeleteMapping("/{coinId}")
    public ResponseEntity<?> remove(@PathVariable String coinId, HttpSession session) {
        String email = currentEmail(session);
        if (email == null) return unauthorized();

        favoriteService.remove(email, coinId);
        return ResponseEntity.ok(Map.of("favorites", favoriteService.list(email)));
    }

    private String currentEmail(HttpSession session) {
        return (String) session.getAttribute("userEmail");
    }

    private ResponseEntity<?> unauthorized() {
        return ResponseEntity.status(HttpStatus.UNAUTHORIZED)
            .body(Map.of("message", "Não autenticado."));
    }
}
