package br.com.criptodash.repository;

import org.springframework.data.mongodb.repository.MongoRepository;
import br.com.criptodash.entity.User;

import java.util.Optional;

public interface UserRepository extends MongoRepository<User, String> {

    Optional<User> findByEmail(String email);

    boolean existsByEmail(String email);
}