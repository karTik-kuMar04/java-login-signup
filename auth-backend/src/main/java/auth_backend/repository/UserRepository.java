package auth_backend.repository;

import auth_backend.model.User;

import org.springframework.data.mongodb.repository.MongoRepository;
import java.util.Optional;

public interface UserRepository extends MongoRepository<User, String>{
    boolean existsByEmail(String Email);

    Optional<User> findByEmail(String Email);
}
