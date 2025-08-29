package ma.enset.backend.repository;

import ma.enset.backend.entities.News;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface NewsRepository extends JpaRepository<News, Long> {
    List<News> findTop5ByOrderByDateDesc();

    Page<News> findAll(Pageable pageable);


    @Query("SELECT DISTINCT c.category FROM News c WHERE c.category IS NOT NULL")
    List<String> findDistinctCategories();

}