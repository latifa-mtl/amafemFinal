import { Component , OnInit} from '@angular/core';
import { Activity } from '../../models/activity.model';
import { ActivityService } from '../../services/activity.service';
import { RouterLink } from '@angular/router';
import { NgFor, NgIf } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-activites',
  standalone: true,
  imports: [RouterLink , NgFor, NgIf, FormsModule],
  templateUrl: './activites.component.html',
  styleUrl: './activites.component.css'
})
export class ActivitesComponent implements OnInit {
  activities: Activity[] = [];
  filteredActivities: Activity[] = [];
  allTopics: string[] = ['Tous'];
  loading = true;
  error = '';
  searchTerm = '';
  selectedTopic = 'Tous';
  
  // Pagination
  currentPage = 1;
  itemsPerPage = 6;
  totalPages = 0;

  constructor(private activityService: ActivityService) {}

  ngOnInit(): void {
    this.loadActivities();
    this.loadTopics();
  }

  loadActivities(): void {
    this.loading = true;
    this.error = '';
    
    this.activityService.getAllActivities().subscribe({
      next: (data) => {
        this.activities = data;
        this.filteredActivities = data;
        this.updatePagination();
        this.loading = false;
      },
      error: () => {
        this.error = 'Erreur lors du chargement des activités.';
        this.loading = false;
      }
    });
  }

  loadTopics(): void {
    this.activityService.getAllDistinctTopics().subscribe({
      next: (topics) => {
        this.allTopics = ['Tous', ...topics];
      },
      error: () => {
        console.warn('Erreur lors du chargement des topics');
      }
    });
  }

  filterActivities(): void {
    this.filteredActivities = this.activities.filter(activity =>
      activity.title.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
      activity.description.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
      (activity.topics && activity.topics.some(topic => 
        topic.toLowerCase().includes(this.searchTerm.toLowerCase())
      ))
    );
    
    if (this.selectedTopic !== 'Tous') {
      this.filteredActivities = this.filteredActivities.filter(activity => 
        activity.topics && activity.topics.includes(this.selectedTopic)
      );
    }
    
    this.currentPage = 1;
    this.updatePagination();
  }

  filterByTopic(topic: string): void {
    this.selectedTopic = topic;
    this.filterActivities();
  }

  updatePagination(): void {
    this.totalPages = Math.ceil(this.filteredActivities.length / this.itemsPerPage);
  }

  getCurrentPageActivities(): Activity[] {
    const startIndex = (this.currentPage - 1) * this.itemsPerPage;
    const endIndex = startIndex + this.itemsPerPage;
    return this.filteredActivities.slice(startIndex, endIndex);
  }

  changePage(page: number): void {
    if (page >= 1 && page <= this.totalPages) {
      this.currentPage = page;
    }
  }

  formatDate(date: string | Date): { day: string; month: string } {
    const dateObj = typeof date === 'string' ? new Date(date) : date;
    const day = dateObj.getDate().toString().padStart(2, '0');
    const month = dateObj.toLocaleDateString('fr-FR', { month: 'short' });
    return { day, month };
  }

  shareActivity(activity: Activity, platform: string): void {
    const url = `${window.location.origin}/activity/${activity.id}`;
    const text = `${activity.title} - ${activity.description.substring(0, 100)}...`;
    
    switch (platform) {
      case 'facebook':
        window.open(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`, '_blank');
        break;
      case 'twitter':
        window.open(`https://twitter.com/intent/tweet?url=${encodeURIComponent(url)}&text=${encodeURIComponent(text)}`, '_blank');
        break;
      case 'linkedin':
        window.open(`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`, '_blank');
        break;
    }
  }
}
