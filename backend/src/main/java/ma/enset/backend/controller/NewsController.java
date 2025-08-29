package ma.enset.backend.controller;

import ma.enset.backend.dtos.NewsDto;
import ma.enset.backend.entities.News;
import ma.enset.backend.repository.NewsRepository;
import ma.enset.backend.service.NewsService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.List;
import java.util.NoSuchElementException;
import java.util.stream.Collectors;

/**
 * @author admin
 **/
@RestController
@RequestMapping("/news")
@CrossOrigin(origins = "http://localhost:4200")
public class NewsController {

    private final NewsService newsService;
    private final NewsRepository newsRepository;

    public NewsController(NewsService newsService, NewsRepository newsRepository) {
        this.newsService = newsService;
        this.newsRepository = newsRepository;
    }

    @GetMapping
    public List<NewsDto> getAllNews() {
        return newsService.getAllNews();
    }


    @PostMapping
    public ResponseEntity<NewsDto> createNews(
            @RequestParam("title") String title,
                              @RequestParam("description") String description,
                              @RequestParam("image") MultipartFile image,
                              @RequestParam("category") String category,
                              @RequestParam("date") String date) throws IOException {
        try {
            DateTimeFormatter formatter = DateTimeFormatter.ISO_DATE_TIME;
            NewsDto news = new NewsDto();
            news.setTitle(title);
            news.setDescription(description);
            news.setImageData(image.getBytes());
            news.setCategory(category);
            news.setDate(LocalDateTime.parse(date, formatter));
            news.setCreatedAt(LocalDateTime.now());
            NewsDto newsDto = newsService.createNews(news);
            return ResponseEntity.ok(newsDto);
        } catch (IOException e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).build();
        } catch (Exception e) {
            return ResponseEntity.badRequest().build();
        }
    }



    @PutMapping("/{id}")
    public ResponseEntity<NewsDto> updateNews(
            @PathVariable Long id,
            @RequestParam("title") String title,
            @RequestParam("description") String description,
            @RequestParam(value = "image", required = false) MultipartFile image,
            @RequestParam("category") String category,
            @RequestParam("date") String date
    ) {
        try {
            News existingNews = newsRepository.findById(id)
                    .orElseThrow(() -> new NoSuchElementException("News not found with id " + id));
            DateTimeFormatter formatter = DateTimeFormatter.ISO_DATE_TIME;

            NewsDto news = new NewsDto();
            news.setId(id);
            news.setTitle(title);
            news.setDescription(description);
            news.setCategory(category);
            news.setDate(LocalDateTime.parse(date, formatter));
            news.setUpdatedAt(LocalDateTime.now());

            if (image != null && !image.isEmpty()) {
                // Nouvelle image fournie, mettre à jour l'image
                news.setImageData(image.getBytes());
            } else {
                // Pas de nouvelle image : conserver l'ancienne image
                news.setImageData(existingNews.getImageData());
            }

            NewsDto updated = newsService.updateNews(id, news);
            return ResponseEntity.ok(updated);
        } catch (IOException e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).build();
        } catch (Exception e) {
            return ResponseEntity.badRequest().build();
        }
    }


    @GetMapping("/{id}")
    public NewsDto getNewsById(@PathVariable Long id) {
        return newsService.getNewsById(id);
    }



    @GetMapping("/recent")
    public List<NewsDto> getRecentNews(@RequestParam(defaultValue = "3") int limit) {
        return newsService.getRecentNews(limit)
                .stream()
                .map(NewsDto::fromEntity)
                .collect(Collectors.toList());
    }

    @GetMapping("/categories")
    public ResponseEntity<List<String>> getAllDistinctCategories() {
        List<String> categories = newsService.getAllDistinctCategories();
        return ResponseEntity.ok(categories);
    }

    @DeleteMapping("/{id}")
    public void deleteNews(@PathVariable Long id) {
        newsService.deleteNews(id);
    }





}
