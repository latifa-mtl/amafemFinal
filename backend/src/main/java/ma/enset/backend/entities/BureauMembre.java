package ma.enset.backend.entities;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Entity
@Data
@AllArgsConstructor
@NoArgsConstructor
@Table(name = "membre")
public class BureauMembre {
    @Id
    private Integer id;
    private String nom;
    private String prenom;
    @Lob
    @Column(columnDefinition = "LONGBLOB")
    private byte[] image;
    private String poste;


}
