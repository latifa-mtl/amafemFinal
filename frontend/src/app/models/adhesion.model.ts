export interface DemandeAdhesion {
  id?: number;
  nom: string;
  prenom: string;
  dateNaissance?: string; 
  email: string;
  telephone?: string;
  profession: string;
  affiliation: string;
  dejaMembre: boolean;
  nomAssociationPrecedente?: string;
  autreSourceDecouverte?: string;
  sourceDecouverte: string;
  domainesCompetence?: string;
  message?: string;
  dateCreation?: string; 
}
