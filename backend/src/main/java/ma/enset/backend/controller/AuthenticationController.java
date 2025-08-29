package ma.enset.backend.controller;

import ma.enset.backend.entities.AuthenticationResponse;
import ma.enset.backend.entities.User;
import ma.enset.backend.enums.Role;
import ma.enset.backend.service.AuthenticationService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@CrossOrigin(origins = "http://localhost:4200")
public class AuthenticationController {
    private final AuthenticationService authService;

    public AuthenticationController(AuthenticationService authService) {
        this.authService = authService;
    }

    @PostMapping("/auth/register")
    public ResponseEntity<AuthenticationResponse> register(
            @RequestBody User user
    ){
        return ResponseEntity.ok(authService.register(user));
    }

    @PostMapping("/auth/login")
    public ResponseEntity<?> login(@RequestBody User user) {
        try {
            AuthenticationResponse response = authService.authenticate(user);
            return ResponseEntity.ok(response);
        } catch (Exception ex) {
            // Return a more generic error message to avoid leaking information
            String errorMessage = "Invalid username or password";
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(errorMessage);
        }
    }
}