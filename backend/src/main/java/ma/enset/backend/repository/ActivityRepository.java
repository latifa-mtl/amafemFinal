package ma.enset.backend.repository;

import ma.enset.backend.entities.Activity;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface ActivityRepository extends JpaRepository<Activity, Long> {
    List<Activity> findByIdIn(List<Long> ids);

    // Récupérer tous les topics distincts (topics est une collection dans Activity)
    @Query("SELECT DISTINCT t FROM Activity a JOIN a.topics t")
    List<String> findDistinctTopics();



    // Récupérer les activités contenant un topic donné dans leur liste topics
    List<Activity> findByTopicsContaining(String topic);

    List<Activity> findTop5ByOrderByDateDesc();

    @Query("SELECT a FROM Activity a ORDER BY a.date DESC")
    List<Activity> findTopNByOrderByDateDesc(Pageable pageable);

    default List<Activity> findTopNByOrderByDateDesc(int n) {
        return findTopNByOrderByDateDesc(PageRequest.of(0, n));
    }
}