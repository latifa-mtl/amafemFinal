package ma.enset.backend.entities;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import ma.enset.backend.enums.Source;

import java.util.Date;

@Entity
@Data
@AllArgsConstructor
@NoArgsConstructor
@Table(name = "adhesion") //Annotation de JPA qui spécifie le nom de la table correspondante dans la base de données.
@Inheritance(strategy = InheritanceType.JOINED)
public class DemandeAdhesion {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id;

    @Column(nullable = false)
    private String nom;

    @Column(nullable = false)
    private String prenom;

    @Temporal(TemporalType.DATE)
    @Column(name = "date_naissance" , nullable = false)
    private Date dateNaissance;

    @Column(nullable = false, unique = true)
    private String email;

    @Column(nullable = false)
    private String telephone;

    private String profession;

    @Column(nullable = false)
    private String affiliation;

    @Column(name = "deja_membre", nullable = false)
    private Boolean dejaMembre;

    @Column(name = "nom_association_precedente")
    private String nomAssociationPrecedente;

    @Column(name = "autre_source_decouverte")
    private String autreSourceDecouverte;

    @Enumerated(EnumType.STRING)
    @Column(name = "source_decouverte",nullable = false)
    private Source sourceDecouverte;

    @Column(name = "domaines_competence")
    private String domainesCompetence;

    @Column(length = 2000)
    private String message;

    @Temporal(TemporalType.TIMESTAMP)
    @Column(name = "date_creation", nullable = false, updatable = false)
    private Date dateCreation;

    @PrePersist
    protected void onCreate() {
        this.dateCreation = new Date();
    }
}
