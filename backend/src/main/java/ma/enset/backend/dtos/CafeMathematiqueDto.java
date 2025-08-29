package ma.enset.backend.dtos;

import ma.enset.backend.entities.CafeMathematique;

import java.time.LocalDate;

/**
 * @author admin
 **/
public record CafeMathematiqueDto(
        Long id,
        String title,
        LocalDate date,
        String category,
        String description,
        byte[] image
) {
    public CafeMathematiqueDto(CafeMathematique cafeMathematique) {
        this(cafeMathematique.getId(), cafeMathematique.getTitle(), cafeMathematique.getDate(), cafeMathematique.getCategory(), cafeMathematique.getDescription(), cafeMathematique.getImage());
    }
}
