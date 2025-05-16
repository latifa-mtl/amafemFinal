package ma.enset.backend.entities;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.Date;

@Entity
@Data
@AllArgsConstructor
@NoArgsConstructor
public class Candidature {
    @Id

    private Integer id;
    private String nom;
    private String prenom;
    private Date dateNaissance;
    private String email;
    private String telephone;
    private String profession;
    private String affiliation;
//   dejaMembre : member in another one
    private Boolean dejaMembre;
    private String nomAssociationPrecedente;
    private String sourceDecouverte;
    private String domainesCompetence;


}
