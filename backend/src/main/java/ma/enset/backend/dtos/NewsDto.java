package ma.enset.backend.dtos;

import jakarta.persistence.Lob;
import lombok.Data;
import ma.enset.backend.entities.News;

import java.time.LocalDateTime;

/**
 * @author admin
 **/
@Data
public class NewsDto {
    private Long id;
    private String title;
    private String description;
    private String category;
    private LocalDateTime date;
    private byte[] imageData;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;


    public static NewsDto fromEntity(News news) {
        NewsDto dto = new NewsDto();
        dto.setId(news.getId());
        dto.setTitle(news.getTitle());
        dto.setDescription(news.getDescription());
        dto.setCategory(news.getCategory());
        dto.setDate(news.getDate());
        dto.setImageData(news.getImageData());
        dto.setCreatedAt(news.getCreatedAt());
        dto.setUpdatedAt(news.getUpdatedAt());
        return dto;
    }
}
