package ma.enset.backend.controller;

import ma.enset.backend.dtos.CafeMathematiqueDto;
import ma.enset.backend.entities.CafeMathematique;
import ma.enset.backend.repository.CafeMathematiqueRepository;
import ma.enset.backend.service.CafeMathematiqueService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.time.LocalDate;
import java.time.format.DateTimeFormatter;
import java.util.List;
import java.util.NoSuchElementException;

/**
 * @author admin
 **/

@RestController
@RequestMapping("/cafes-mathematiques")
@CrossOrigin(origins = "http://localhost:4200")
public class CafeMathematiqueController {

    private final CafeMathematiqueService cafeMathematiqueService;
    private final CafeMathematiqueRepository cafeMathematiqueRepository;

    public CafeMathematiqueController(CafeMathematiqueService cafeMathematiqueService, CafeMathematiqueRepository cafeMathematiqueRepository) {
        this.cafeMathematiqueRepository = cafeMathematiqueRepository;
        this.cafeMathematiqueService = cafeMathematiqueService;
    }


    @PostMapping()
    public ResponseEntity<CafeMathematiqueDto> createCafeMathematique(
            @RequestParam("title") String title,
            @RequestParam("date") String date,
            @RequestParam("category") String category,
            @RequestParam("description") String description,
            @RequestParam("image") MultipartFile image
    ) {
        try{
        DateTimeFormatter formatter = DateTimeFormatter.ISO_DATE_TIME;
        CafeMathematiqueDto dto = new CafeMathematiqueDto(
                null,
                title,
                LocalDate.parse(date, formatter),
                category,
                description,
                image.getBytes()
        );
        CafeMathematiqueDto created = cafeMathematiqueService.createCafeMathematique(dto);
        return ResponseEntity.ok(created);
        }catch (Exception e){
            return ResponseEntity.badRequest().build();

        }
    }

    @GetMapping
    public List<CafeMathematiqueDto> getAll() {
        return cafeMathematiqueService.getAll();
    }

    @GetMapping("/{id}")
    public ResponseEntity<CafeMathematiqueDto> getById(@PathVariable Long id) {
        return cafeMathematiqueService.getById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PutMapping("/{id}")
    public ResponseEntity<CafeMathematiqueDto> update(
            @PathVariable Long id,
            @RequestParam("title") String title,
            @RequestParam("date") String date,
            @RequestParam("category") String category,
            @RequestParam("description") String description,
            @RequestParam(value = "image", required = false) MultipartFile image
    ) {
        try {
            // Récupérer l'objet existant
            CafeMathematique existing = cafeMathematiqueRepository.findById(id)
                    .orElseThrow(() -> new NoSuchElementException("Café mathématique non trouvé avec l'id " + id));

            // Formater la date
            DateTimeFormatter formatter = DateTimeFormatter.ISO_DATE_TIME;
            LocalDate parsedDate = LocalDate.parse(date, formatter);

            // Utiliser la nouvelle image si elle existe, sinon garder l'image actuelle
            byte[] imageData;
            if (image != null && !image.isEmpty()) {
                imageData = image.getBytes();
            } else {
                imageData = existing.getImage(); // récupère l'image déjà enregistrée
            }

            // Créer le DTO avec les données mises à jour
            CafeMathematiqueDto dto = new CafeMathematiqueDto(
                    id,
                    title,
                    parsedDate,
                    category,
                    description,
                    imageData
            );

            CafeMathematiqueDto updated = cafeMathematiqueService.update(id, dto);
            return ResponseEntity.ok(updated);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).build();
        }
    }

    @GetMapping("/categories")
    public ResponseEntity<List<String>> getAllDistinctCategories() {
        List<String> categories = cafeMathematiqueService.getAllDistinctCategories();
        return ResponseEntity.ok(categories);
    }



    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        cafeMathematiqueService.delete(id);
        return ResponseEntity.noContent().build();
    }
}
