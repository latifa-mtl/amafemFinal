-- Créer la table "demande_adhesion"
CREATE TABLE adhesion (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nom VARCHAR(255) NOT NULL,
    prenom VARCHAR(255),
    date_naissance DATE,
    email VARCHAR(255),
    telephone VARCHAR(20),
    profession VARCHAR(255),
    affiliation VARCHAR(255),
    deja_membre BOOLEAN,
    nom_association_precedente VARCHAR(255),
    source_decouverte VARCHAR(255),
    source ENUM('AMIS','RESEAUX_SOCIAUX','SITE_WEB','EVENEMENT','AUTRE'),
    domaines_competence TEXT,
    message TEXT,
    date_creation TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

INSERT INTO adhesion (
    nom, prenom, date_naissance, email, telephone, profession,
    affiliation, deja_membre, nom_association_precedente,
    source_decouverte, source, domaines_competence, message
) VALUES 
(
    'Dupont', 'Marie', '1995-04-12', 'marie.dupont@example.com', '0612345678', 'Ingénieure',
    'Université de Paris', true, 'Association Jeunes Actifs',
    'Par un ami', 'AMIS', 'Développement web, gestion de projet', 'Très motivée à contribuer aux projets de l’association.'
),
 (
    'Martin', 'Jean', '1992-09-05', 'jean.martin@example.com', '0623456789', 'Développeur',
    'INSA Lyon', false, NULL,
    'Vu sur Instagram', 'RESEAUX_SOCIAUX', 'Programmation Python, base de données', 'Je souhaite apporter mes compétences techniques.'
),
 (
    'Lemoine', 'Sophie', '1988-01-20', 'sophie.lemoine@example.com', '0634567890', 'Chargée de communication',
    'Université de Nantes', true, 'Com’munication Jeunes',
    'Lors d’un événement local', 'EVENEMENT', 'Communication digitale, gestion événementielle', 'Intéressée par vos projets culturels.'
),
 (
    'Nguyen', 'Luc', '2000-11-15', 'luc.nguyen@example.com', '0645678901', 'Étudiant',
    'Université Grenoble Alpes', false, NULL,
    'Trouvé sur votre site', 'SITE_WEB', 'UI/UX design, montage vidéo', 'Je veux aider à moderniser vos outils numériques.'
);
