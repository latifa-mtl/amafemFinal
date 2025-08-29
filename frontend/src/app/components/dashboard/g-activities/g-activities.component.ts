import { Component, OnInit } from '@angular/core';
import { Activity } from '../../../models/activity.model';
import { ActivityService } from '../../../services/activity.service';
import { FormsModule } from '@angular/forms';
import { NgClass, NgFor, NgIf } from '@angular/common';
import { ConfirmationService } from '../../../services/confirmation.service';
import { ConfirmationDialogComponent } from '../../confirmation-dialog/confirmation-dialog.component';

@Component({
  selector: 'app-g-activities',
  standalone: true,
  imports: [FormsModule, NgFor, NgIf, NgClass, ConfirmationDialogComponent],
  templateUrl: './g-activities.component.html',
  styleUrl: './g-activities.component.css'
})
export class GActivitiesComponent implements OnInit {
  activities: Activity[] = [];
  selectedActivity: Activity | null = null;
  showModal = false;
  showAddModal = false;
  isLoading = false;
  searchTerm = '';
  isEditMode = false;

  newActivity: Activity = {
    title: '',
    description: '',
    date: new Date(),
    topics: []
  };

  filteredActivities: Activity[] = [];
  selectedFile: File | null = null;
  newTopic = '';
  selectedTopics: string[] = [];

  constructor(
    private activityService: ActivityService,
    private confirmationService: ConfirmationService
  ) { }

  ngOnInit(): void {
    this.loadActivities();
  }

  loadActivities(): void {
    this.isLoading = true;
    this.activityService.getAllActivities().subscribe({
      next: (activities) => {
        this.activities = activities;
        this.filteredActivities = activities;
        this.isLoading = false;
      },
      error: (error) => {
        console.error('Erreur lors du chargement des activités:', error);
        this.isLoading = false;
      }
    });
  }

  onSearch(): void {
    if (this.searchTerm.trim() === '') {
      this.filteredActivities = this.activities;
    } else {
      this.filteredActivities = this.activities.filter(activity =>
        activity.title.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
        activity.description.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
        (activity.topics && activity.topics.some(topic => 
          topic.toLowerCase().includes(this.searchTerm.toLowerCase())
        ))
      );
    }
  }

  viewDetails(activity: Activity): void {
    this.selectedActivity = { ...activity };
    this.showModal = true;
  }

  editActivity(activity: Activity): void {
    this.isEditMode = true;
    this.selectedActivity = { ...activity };
    this.newActivity = { ...activity };
    this.selectedTopics = activity.topics ? [...activity.topics] : [];
    this.showAddModal = true;
  }

  deleteActivity(id: number): void {
    this.confirmationService.confirm({
      title: 'Supprimer l\'activité',
      message: 'Êtes-vous sûr de vouloir supprimer cette activité ? Cette action est irréversible.',
      confirmText: 'Supprimer',
      cancelText: 'Annuler'
    }).subscribe(result => {
      if (result) {
        this.activityService.deleteActivity(id).subscribe({
          next: () => {
            this.loadActivities();
          },
          error: (error) => {
            console.error('Erreur lors de la suppression:', error);
          }
        });
      }
    });
  }

  openAddModal(): void {
    this.isEditMode = false;
    this.newActivity = {
      title: '',
      description: '',
      date: new Date(),
      topics: []
    };
    this.selectedTopics = [];
    this.newTopic = '';
    this.selectedActivity = null;
    this.selectedFile = null;
    this.showAddModal = true;
  }

  closeModal(): void {
    this.showModal = false;
    this.selectedActivity = null;
  }

  closeAddModal(): void {
    this.showAddModal = false;
    this.selectedActivity = null;
    this.isEditMode = false;
    this.resetForm();
  }

  // Méthode pour fermer les modales en cliquant à l'extérieur
  onOverlayClick(event: Event, modalType: 'view' | 'add'): void {
    if (event.target === event.currentTarget) {
      if (modalType === 'view') {
        this.closeModal();
      } else if (modalType === 'add') {
        this.closeAddModal();
      }
    }
  }

  onFileSelected(event: any): void {
    const file = event.target.files[0];
    if (file && file.type.startsWith('image/')) {
      this.selectedFile = file;
    } else {
      alert('Veuillez sélectionner un fichier image valide.');
      event.target.value = '';
    }
  }

  addTopic(): void {
    if (this.newTopic.trim() && !this.selectedTopics.includes(this.newTopic.trim())) {
      this.selectedTopics.push(this.newTopic.trim());
      this.newTopic = '';
    }
  }

  removeTopic(index: number): void {
    this.selectedTopics.splice(index, 1);
  }

  submitActivity(): void {
    if (!this.validateForm()) {
      return;
    }

    // Préparer les données
    this.newActivity.topics = this.selectedTopics;

    if (this.isEditMode && this.selectedActivity?.id) {
      this.updateActivity();
    } else {
      this.createActivity();
    }
  }

  private createActivity(): void {
    if (!this.selectedFile) {
      alert('Veuillez sélectionner une image.');
      return;
    }

    const formData = new FormData();
    formData.append('title', this.newActivity.title);
    formData.append('description', this.newActivity.description);
    
    // Formatage de la date pour le backend
    const dateStr = this.formatDateForBackend(this.newActivity.date);
    formData.append('date', dateStr);
    
    formData.append('image', this.selectedFile);
    
    // Ajout des topics
    this.selectedTopics.forEach(topic => {
      formData.append('topics', topic);
    });

    this.activityService.createActivity(formData).subscribe({
      next: () => {
        this.loadActivities();
        this.closeAddModal();
      },
      error: (error) => {
        console.error('Erreur lors de la création de l\'activité:', error);
        alert('Erreur lors de la création de l\'activité');
      }
    });
  }

  private updateActivity(): void {
  if (!this.selectedActivity?.id) return;

  const formData = new FormData();
  formData.append('title', this.newActivity.title);
  formData.append('description', this.newActivity.description);

  const dateStr = this.formatDateForBackend(this.newActivity.date);
  formData.append('date', dateStr);

  if (this.selectedFile) {
    formData.append('image', this.selectedFile);
  }

  this.selectedTopics.forEach(topic => {
    formData.append('topics', topic);
  });

  this.activityService.updateActivity(this.selectedActivity.id, formData).subscribe({
    next: () => {
      this.loadActivities();
      this.closeAddModal();
    },
    error: (error) => {
      console.error('Erreur lors de la modification de l\'activité:', error);
      alert('Erreur lors de la modification de l\'activité');
    }
  });
}


  private validateForm(): boolean {
    if (!this.newActivity.title.trim()) {
      alert('Le titre est obligatoire.');
      return false;
    }
    if (!this.newActivity.description.trim()) {
      alert('La description est obligatoire.');
      return false;
    }
    if (!this.newActivity.date) {
      alert('La date est obligatoire.');
      return false;
    }
    if (this.selectedTopics.length === 0) {
      alert('Au moins un sujet est requis.');
      return false;
    }
    return true;
  }

  private formatDateForBackend(date: Date | string): string {
    const d = typeof date === 'string' ? new Date(date) : date;
    return d.toISOString();
  }

  resetForm(): void {
    this.newActivity = {
      title: '',
      description: '',
      date: new Date(),
      topics: []
    };
    this.selectedTopics = [];
    this.newTopic = '';
    this.selectedFile = null;
  }

  // Méthodes utilitaires pour l'affichage
  getCategoryClass(topics?: string[]): string {
    if (!topics || topics.length === 0) return 'badge-default';
    
    const topic = topics[0].toLowerCase();
    if (topic.includes('sport')) return 'badge-sports';
    if (topic.includes('culture')) return 'badge-culture';
    if (topic.includes('event')) return 'badge-events';
    if (topic.includes('publication')) return 'badge-publications';
    if (topic.includes('science')) return 'badge-science';
    if (topic.includes('technologie')) return 'badge-technology';
    return 'badge-default';
  }

  getCategoryName(topics?: string[]): string {
    if (!topics || topics.length === 0) return 'NON CATÉGORISÉ';
    return topics.join(', ').toUpperCase();
  }

  formatDate(date: Date | string): string {
    const d = new Date(date);
    return d.toLocaleDateString('fr-FR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric'
    });
  }

  // Méthode pour gérer l'affichage de l'image avec base64
  getImageSrc(activity: Activity): string {
    if (activity.image) {
      return `data:image/jpeg;base64,${activity.image}`;
    }
    return '';
  }
}