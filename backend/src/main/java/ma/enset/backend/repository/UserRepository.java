package ma.enset.backend.repository;

import ma.enset.backend.enums.Role;
import ma.enset.backend.entities.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;
@Repository
public interface UserRepository extends JpaRepository<User, Integer> {

    Optional<User> findByUsername(String username); //utilisée pour rechercher un utilisateur par son nom d'utilisateur dans la base de données. Elle renvoie un Optional, ce qui signifie que si aucun utilisateur correspondant n'est trouvé, elle retournera Optional.empty()
    List<User> findAllByRole(Role role);
}
