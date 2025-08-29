package ma.enset.backend.service;

import ma.enset.backend.dtos.DemandeAdhesionDto;
import ma.enset.backend.entities.DemandeAdhesion;
import ma.enset.backend.repository.DemandeAdhesionRepository;
import org.springframework.stereotype.Service;

import java.util.Date;
import java.util.List;
import java.util.Optional;

/**
 * @author admin
 **/
@Service
public class DemandeAdhesionService {
    private final DemandeAdhesionRepository repository;

    public DemandeAdhesionService(DemandeAdhesionRepository repository) {
        this.repository = repository;
    }

    public DemandeAdhesion save(DemandeAdhesionDto dto) {
        DemandeAdhesion demande = new DemandeAdhesion();
        demande.setNom(dto.nom());
        demande.setPrenom(dto.prenom());
        demande.setEmail(dto.email());
        demande.setAffiliation(dto.affiliation());
        demande.setDejaMembre(dto.dejaMembreAssociation());
        demande.setNomAssociationPrecedente(dto.nomAssociationPrecedente());
        demande.setSourceDecouverte(dto.sourceDecouverte());
        demande.setDomainesCompetence(dto.domainesCompetence());
        demande.setDateCreation(new Date());
        demande.setMessage(dto.message());

        return repository.save(demande);
    }

    public List<DemandeAdhesion> findAll() {
        return repository.findAll();
    }

    public Optional<DemandeAdhesion> findById(Integer id) {
        return repository.findById(id);
    }

    public void deleteById(Integer id) {
        repository.deleteById(id);
    }
}
