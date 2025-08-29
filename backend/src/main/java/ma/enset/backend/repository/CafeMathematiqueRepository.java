package ma.enset.backend.repository;

import ma.enset.backend.entities.CafeMathematique;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.List;

/**
 * @author admin
 **/
@Repository
public interface CafeMathematiqueRepository extends JpaRepository<CafeMathematique, Long> {
    @Query("SELECT DISTINCT c.category FROM CafeMathematique c WHERE c.category IS NOT NULL")
    List<String> findDistinctCategories();
}
