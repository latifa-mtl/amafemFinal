import { Component, OnInit } from '@angular/core';
import { DemandeAdhesion } from '../../../models/adhesion.model';
import { AdhesionService } from '../../../services/adhesion.service';
import { NgClass, NgFor, NgIf } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-g-adhesion',
  standalone: true,
  imports: [NgFor, NgIf, NgClass, FormsModule],
  templateUrl: './g-adhesion.component.html',
  styleUrl: './g-adhesion.component.css'
})
export class GAdhesionComponent implements OnInit{
  demandes: DemandeAdhesion[] = [];
  errorMessage = '';
  filteredDemandes: DemandeAdhesion[] = [];
  selectedDemande: DemandeAdhesion | null = null;
  loading = false;
  showDetails = false;
  searchTerm = '';


  constructor(private adhesionService: AdhesionService) { }

  ngOnInit(): void {
    this.loadDemandes();
    this.onSearchChange();
  }

  loadDemandes(): void {
    this.loading = true;
    this.errorMessage = '';
    
    this.adhesionService.getAllDemandes().subscribe({
      next: (demandes) => {
        this.demandes = demandes;
        this.filteredDemandes = [...demandes];
        this.loading = false;
      },
      error: (err) => {
        this.errorMessage = 'Erreur lors du chargement des demandes.';
        this.loading = false;
        console.error('Erreur:', err);
      }
    });
  }


  onSearchChange(): void {
    if (!this.searchTerm.trim()) {
      this.filteredDemandes = [...this.demandes];
      return;
    }

    const term = this.searchTerm.toLowerCase();
    this.filteredDemandes = this.demandes.filter(demande =>
      demande.nom.toLowerCase().includes(term) ||
      demande.prenom.toLowerCase().includes(term) ||
      demande.email.toLowerCase().includes(term) ||
      (demande.profession && demande.profession.toLowerCase().includes(term)) ||
      demande.affiliation.toLowerCase().includes(term)
    );
  }

  // ngOnChanges(): void {
  //   this.onSearchChange();
  // }


  // Alternative : utiliser un getter pour la recherche en temps réel
  get filteredDemandesComputed(): DemandeAdhesion[] {
    if (!this.searchTerm.trim()) {
      return this.demandes;
    }

    const term = this.searchTerm.toLowerCase();
    return this.demandes.filter(demande =>
      demande.nom.toLowerCase().includes(term) ||
      demande.prenom.toLowerCase().includes(term) ||
      demande.email.toLowerCase().includes(term) ||
      (demande.profession && demande.profession.toLowerCase().includes(term)) ||
      demande.affiliation.toLowerCase().includes(term)
    );
  }

  

  viewDetails(demande: DemandeAdhesion): void {
    this.selectedDemande = demande;
    this.showDetails = true;
  }

  closeDetails(): void {
    this.showDetails = false;
    this.selectedDemande = null;
  }

  closeDetailsOverlay(event: Event): void {
    if (event.target === event.currentTarget) {
      this.closeDetails();
    }
  }

  supprimerDemande(id: number): void {
    if (confirm('Voulez-vous vraiment supprimer cette demande d\'adhésion ?')) {
      this.adhesionService.deleteDemande(id).subscribe({
        next: () => {
          this.loadDemandes();
          // Fermer les détails si la demande supprimée était sélectionnée
          if (this.selectedDemande && this.selectedDemande.id === id) {
            this.closeDetails();
          }
        },
        error: () => {
          this.errorMessage = 'Erreur lors de la suppression.';
        }
      });
    }
  }

  // Fonction de tracking pour ngFor
  trackByDemandeId(index: number, demande: DemandeAdhesion): number {
    return demande.id ?? index;
  }

  // Fonction pour formater les dates
  formatDate(dateString?: string): string {
    if (!dateString) return 'Non renseignée';
    
    try {
      const date = new Date(dateString);
      return date.toLocaleDateString('fr-FR');
    } catch (error) {
      return 'Date invalide';
    }
  }

  // Fonction pour formater les dates avec l'heure
  formatDateTime(dateString?: string): string {
    if (!dateString) return 'Non renseignée';
    
    try {
      const date = new Date(dateString);
      return date.toLocaleDateString('fr-FR') + ' à ' + 
             date.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' });
    } catch (error) {
      return 'Date invalide';
    }
  }

  // supprimerDemande(id: number): void {
  //   if (confirm('Voulez-vous vraiment supprimer cette demande ?')) {
  //     this.adhesionService.deleteDemande(id).subscribe({
  //       next: () => this.loadDemandes(),
  //       error: () => this.errorMessage = 'Erreur lors de la suppression.'
  //     });
  //   }
  // }

}
