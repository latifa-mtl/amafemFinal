package ma.enset.backend.repository;

import ma.enset.backend.entities.DemandeAdhesion;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface DemandeAdhesionRepository extends JpaRepository<DemandeAdhesion, Integer> {

}
