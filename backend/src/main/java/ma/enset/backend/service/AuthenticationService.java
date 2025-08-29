package ma.enset.backend.service;

import ma.enset.backend.enums.Role;
import ma.enset.backend.exceptions.UserNotFoundException;
import ma.enset.backend.entities.AuthenticationResponse;
import ma.enset.backend.entities.User;
import ma.enset.backend.repository.UserRepository;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;


@Service
public class AuthenticationService {
    private final UserRepository repository;
    private final PasswordEncoder passwordEncoder;
    private final JwtService jwtService;

    private final AuthenticationManager authenticationManager;

    public AuthenticationService(UserRepository repository,
                                 PasswordEncoder passwordEncoder,
                                 JwtService jwtService,
                                 AuthenticationManager authenticationManager
    ) {
        this.repository = repository;
        this.passwordEncoder = passwordEncoder;
        this.jwtService = jwtService;
        this.authenticationManager = authenticationManager;
    }

    public AuthenticationResponse register(User request) {

        // check if user already exist. if exist than authenticate the user
        if(repository.findByUsername(request.getUsername()).isPresent()) {
            return new AuthenticationResponse(null, "User already exist");
        }
        User user = new User();
        user.setFirstName(request.getFirstName());
        user.setLastName(request.getLastName());
        user.setUsername(request.getUsername());
        user.setPassword(passwordEncoder.encode(request.getPassword())); // encoder le mot de passe avant de le stocker dans la base de données.
        user.setRole(Role.ADMIN);
        user.setCreatedAt(request.getCreatedAt());
        user = repository.save(user);
        String token = jwtService.generateToken(user);


        return new AuthenticationResponse(token, "User registration was successful");

    }

    public AuthenticationResponse authenticate(User request) { //C'est un bean Spring Security qui gère l'authentification. Il est configuré pour gérer l'authentification des utilisateurs de l'application.
        authenticationManager.authenticate( //Cette méthode est appelée sur l'objet authenticationManager pour effectuer le processus d'authentification
                new UsernamePasswordAuthenticationToken( //crée un objet UsernamePasswordAuthenticationToken qui représente les informations d'identification de l'utilisateur que nous voulons authentifier.
                        request.getUsername(),
                        request.getPassword()
                )
        );
        User user = repository.findByUsername(request.getUsername()).orElseThrow(()-> new UserNotFoundException("User not found!"));
        String token = jwtService.generateToken(user);
        return new AuthenticationResponse(token, "User login was successful");
    }

}
