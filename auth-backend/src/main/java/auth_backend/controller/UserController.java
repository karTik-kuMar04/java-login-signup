package auth_backend.controller;

import auth_backend.model.User;
import auth_backend.service.UserService;

import org.springframework.web.bind.annotation.*;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;

import jakarta.validation.Valid;

import java.util.List;
import java.util.Map;
import java.util.Optional;

@RestController
@RequestMapping("/api/users")
public class UserController {
    private final UserService userService;

    public UserController(UserService userService) {
        this.userService = userService;
    }

    @PostMapping({"/lregister", "/register"})
    public ResponseEntity<?> createUser(@Valid @RequestBody User user) {
        if (userService.emailExists(user.getEmail())) {
            return ResponseEntity
                    .status(HttpStatus.CONFLICT)
                    .body(Map.of(
                        "success", false,
                        "message", "Email Already Exists"
                    ));
        }

        User savedUser = userService.createUser(user);

        return  ResponseEntity
                    .status(HttpStatus.CREATED)
                    .body(savedUser);
    }

    @GetMapping
    public List<User> getAllUsers() {
        return userService.getAllUsers();
    }


    @PostMapping("/login")
    public ResponseEntity<?> loginUser( 
            @RequestBody Map<String, String> credentials) {

        String email = credentials.get("email");
        String password = credentials.get("password");

        if (email == null || email.isBlank() ||
            password == null || password.isBlank()) {
                return ResponseEntity
                        .status(HttpStatus.BAD_REQUEST)
                        .body(Map.of(
                            "success", false,
                            "message", "Email and Password are required"
                        ));
        }

        Optional<User> user = userService.loginUser(email, password);

        if (user.isEmpty()) {
            return ResponseEntity
                    .status(HttpStatus.UNAUTHORIZED)
                    .body(Map.of(
                        "success", false,
                        "message", "Invalid Email or Password"
                    ));
        }


        User existUser = user.get();

        return ResponseEntity.ok(Map.of(
                    "success", true,
                    "message", "Login Successfully",
                    "user", Map.of(
                        "id", existUser.getId(),
                        "name", existUser.getName(),
                        "email", existUser.getEmail()
                    )
                ));
    }
}
