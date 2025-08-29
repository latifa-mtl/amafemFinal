import { NgIf } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { AdhesionService } from '../../services/adhesion.service';
import { DemandeAdhesion } from '../../models/adhesion.model';

@Component({
  selector: 'app-adhesion',
  standalone: true,
  imports: [FormsModule,NgIf],
  templateUrl: './adhesion.component.html',
  styleUrl: './adhesion.component.css'
})
export class AdhesionComponent {
  isSubmitting = false;
  submitMessage = '';

  constructor(private adhesionService: AdhesionService) {}

  onSubmit(form: NgForm) {
    if (form.valid) {
      this.isSubmitting = true;
      this.submitMessage = '';

      // Mapper les données du formulaire vers le DTO
      const demandeDto: DemandeAdhesion = {
        nom: form.value.nom,
        prenom: form.value.prenom,
        email: form.value.email,
        profession: form.value.profession,
        affiliation: form.value.affiliation,
        dejaMembre: form.value.deja === 'oui',
        nomAssociationPrecedente: form.value.deja === 'oui' ? form.value.laquelle : null,
        sourceDecouverte: this.mapSourceDecouverte(form.value.ou),
        autreSourceDecouverte: form.value.ou === 'autre' ? form.value.autreSource : null,
        domainesCompetence: form.value.domaines,
        message: form.value.motivations
      };

      // Envoyer les données au backend
      this.adhesionService.createDemande(demandeDto).subscribe({
        next: (response) => {
          console.log('Demande créée avec succès:', response);
          this.submitMessage = 'Votre demande d\'adhésion a été envoyée avec succès !';
          this.isSubmitting = false;
          form.reset(); // Réinitialiser le formulaire
        },
        error: (error) => {
          console.error('Erreur lors de la création de la demande:', error);
          this.submitMessage = 'Une erreur est survenue lors de l\'envoi de votre demande. Veuillez réessayer.';
          this.isSubmitting = false;
        }
      });
    } else {
      console.log('Formulaire invalide');
      this.submitMessage = 'Veuillez remplir tous les champs obligatoires.';
    }
  }   

  private mapSourceDecouverte(source: string): string {
    switch (source) {
      case 'amis': return 'AMIS';
      case 'réseaux sociaux': return 'RESEAUX_SOCIAUX';
      case 'supports médias': return 'MEDIAS';
      case 'evènements': return 'EVENEMENTS';
      case 'autre': return 'AUTRE';
      default: return 'AUTRE';
    }
  }
}
