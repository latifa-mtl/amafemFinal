package ma.enset.backend.dtos;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import ma.enset.backend.entities.DemandeAdhesion;
import ma.enset.backend.enums.Source;

import java.time.LocalDateTime;
import java.util.Date;


public record DemandeAdhesionDto(
        @NotBlank String nom,
        @NotBlank String prenom,
        @NotBlank @Email String email,
        @NotBlank String affiliation,
        @NotNull Boolean dejaMembreAssociation,
        String nomAssociationPrecedente,
        @NotNull Source sourceDecouverte,
        String autreSourceDecouverte,
        String domainesCompetence,
        @NotBlank String message,
        @NotBlank Date dateCreation
) {
    public DemandeAdhesionDto(DemandeAdhesion demandeAdhesion){
        this(demandeAdhesion.getNom(), demandeAdhesion.getPrenom(),
                demandeAdhesion.getEmail(), demandeAdhesion.getAffiliation(),
                demandeAdhesion.getDejaMembre(),
                demandeAdhesion.getNomAssociationPrecedente(),
                demandeAdhesion.getSourceDecouverte(),
                demandeAdhesion.getAutreSourceDecouverte(),
                demandeAdhesion.getDomainesCompetence(),
                demandeAdhesion.getMessage(), demandeAdhesion.getDateCreation());
    }

}