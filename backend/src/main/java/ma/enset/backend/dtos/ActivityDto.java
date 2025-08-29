package ma.enset.backend.dtos;

import jakarta.persistence.ElementCollection;
import ma.enset.backend.entities.Activity;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

/**
 * @author admin
 **/
public record ActivityDto(
        Long id,
        String title,
        String description,
        LocalDateTime date,
        byte[] image,
        List<String>topics) {
    public ActivityDto(Activity a){
        this(a.getId(),a.getTitle(),a.getDescription(),a.getDate(),a.getImage(),a.getTopics()!= null ? a.getTopics() : new ArrayList<String>());
    }
}
