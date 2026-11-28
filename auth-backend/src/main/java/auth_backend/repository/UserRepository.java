package auth_backend.repository;

import auth_backend.model.User;

import org.springframework.data.mongodb.repository.MongoRepository;

public interface UserRepository extends MongoRepository<User, String>{
    boolean existsByEmail(String Email);
    
}
