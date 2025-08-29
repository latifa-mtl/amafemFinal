package ma.enset.backend.dtos;

import lombok.Data;

/**
 * @author admin
 **/
@Data
public class DashboardDto {
    private long totalNews;
    private long totalActivities;
    private long totalAdhesions;
    private long totalCafeMathematiques;

    public DashboardDto(long totalNews, long totalCafeMathematiques, long totalAdhesions, long totalActivities) {
        this.totalNews = totalNews;
        this.totalCafeMathematiques = totalCafeMathematiques;
        this.totalAdhesions = totalAdhesions;
        this.totalActivities = totalActivities;
    }
}
