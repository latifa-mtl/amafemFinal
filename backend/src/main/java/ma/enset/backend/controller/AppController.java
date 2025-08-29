package ma.enset.backend.controller;

import ma.enset.backend.repository.UserRepository;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.*;

@RestController
@CrossOrigin("http://localhost:4200/")
public class AppController {

    private final UserRepository userRepository;

    AppController(UserRepository userRepository) {
        this.userRepository = userRepository;
    }

    @GetMapping()
    public ResponseEntity<String> dashboard() {
        return ResponseEntity.ok("Dashboard");
    }



}
