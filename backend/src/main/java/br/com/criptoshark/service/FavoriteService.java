package br.com.criptoshark.service;

import br.com.criptoshark.entity.User;
import br.com.criptoshark.repository.UserRepository;

import org.springframework.data.mongodb.core.MongoTemplate;
import org.springframework.data.mongodb.core.query.Criteria;
import org.springframework.data.mongodb.core.query.Query;
import org.springframework.data.mongodb.core.query.Update;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class FavoriteService {

    private final UserRepository userRepository;
    private final MongoTemplate mongoTemplate;

    public FavoriteService(UserRepository userRepository, MongoTemplate mongoTemplate) {
        this.userRepository = userRepository;
        this.mongoTemplate = mongoTemplate;
    }

    public List<String> list(String email) {
        return userRepository.findByEmail(normalize(email))
            .map(User::getFavorites)
            .orElse(List.of());
    }

    // $addToSet: não duplica e é seguro contra cliques/requisições simultâneas
    public void add(String email, String coinId) {
        mongoTemplate.updateFirst(
            byEmail(email),
            new Update().addToSet("favorites", coinId),
            User.class
        );
    }

    public void remove(String email, String coinId) {
        mongoTemplate.updateFirst(
            byEmail(email),
            new Update().pull("favorites", coinId),
            User.class
        );
    }

    private Query byEmail(String email) {
        return new Query(Criteria.where("email").is(normalize(email)));
    }

    private String normalize(String email) {
        return email.trim().toLowerCase();
    }
}
