package ma.enset.backend.service;

import ma.enset.backend.dtos.CafeMathematiqueDto;
import ma.enset.backend.entities.CafeMathematique;
import ma.enset.backend.repository.CafeMathematiqueRepository;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;


import java.io.IOException;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

/**
 * @author admin
 **/
@Service
public class CafeMathematiqueService {
    private final CafeMathematiqueRepository repository;

    public CafeMathematiqueService(CafeMathematiqueRepository repository) {
        this.repository = repository;
    }

    public List<CafeMathematiqueDto> getAll() {
        return repository.findAll()
                .stream()
                .map(CafeMathematiqueDto::new)
                .collect(Collectors.toList());
    }

    public Optional<CafeMathematiqueDto> getById(Long id) {
        return repository.findById(id)
                .map(CafeMathematiqueDto::new);
    }

    public CafeMathematiqueDto update(Long id, CafeMathematiqueDto dto) {
        CafeMathematique existing = repository.findById(id)
                .orElseThrow(() -> new RuntimeException("Café mathématique non trouvé avec l'id: " + id));

        existing.setTitle(dto.title());
        existing.setDate(dto.date());
        existing.setCategory(dto.category());
        existing.setDescription(dto.description());
        existing.setImage(dto.image());

        CafeMathematique saved = repository.save(existing);
        return new CafeMathematiqueDto(saved);
    }



    public CafeMathematiqueDto createCafeMathematique(CafeMathematiqueDto dto) {
        CafeMathematique cafeMathematique = new CafeMathematique(
                null,
                dto.title(),
                dto.date(),
                dto.category(),
                dto.description(),
                LocalDate.now(),
                dto.image(),
                LocalDate.now()
        );
        CafeMathematique saved = repository.save(cafeMathematique);
        return new CafeMathematiqueDto(saved);

    }

    //get all categories
    public List<String> getAllDistinctCategories() {
        return repository.findDistinctCategories();
    }

    public void delete(Long id) {
        repository.deleteById(id);
    }

}
