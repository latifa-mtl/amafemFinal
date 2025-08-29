package ma.enset.backend.controller;

import jakarta.validation.Valid;
import ma.enset.backend.dtos.DemandeAdhesionDto;
import ma.enset.backend.entities.DemandeAdhesion;
import ma.enset.backend.repository.DemandeAdhesionRepository;
import ma.enset.backend.service.DemandeAdhesionService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;


@RestController
@RequestMapping("/adhesions")
@CrossOrigin(origins = "http://localhost:4200")
public class AdhesionController {
    private final DemandeAdhesionService adhesionService;

    public AdhesionController(DemandeAdhesionService adhesionService) {
        this.adhesionService = adhesionService;
    }


    // Lister toutes les demandes
    @GetMapping
    public ResponseEntity<List<DemandeAdhesion>> getAllDemandes() {
        return ResponseEntity.ok(adhesionService.findAll());
    }

    @PostMapping
    public ResponseEntity<DemandeAdhesion> createDemande(@Valid @RequestBody DemandeAdhesionDto demandeDto) {
        try {
            DemandeAdhesion savedDemande = adhesionService.save(demandeDto);
            return ResponseEntity.status(HttpStatus.CREATED).body(savedDemande);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).build();
        }
    }

    // Récupérer une demande par son id
    @GetMapping("/{id}")
    public ResponseEntity<DemandeAdhesion> getDemandeById(@PathVariable Integer id) {
        return adhesionService.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    // Supprimer une demande par son id
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteDemande(@PathVariable Integer id) {
        adhesionService.deleteById(id);
        return ResponseEntity.noContent().build();
    }
}
