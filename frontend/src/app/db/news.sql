-- Create News table
CREATE TABLE news (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    description TEXT NOT NULL,
    category VARCHAR(100) NOT NULL,
    date DATETIME NOT NULL,
    image_url VARCHAR(255) NOT NULL,
    featured BOOLEAN DEFAULT false,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Insert sample data
INSERT INTO news (title, description, category, date, image_url, featured) VALUES
(
    'Workshop Intelligence Artificielle 2025',
    'Rejoignez-nous pour un atelier exceptionnel sur l''Intelligence Artificielle et son impact dans l''enseignement des mathématiques. Cet événement rassemblera des experts du domaine pour des sessions pratiques et théoriques.',
    'Formations',
    '2025-06-15 09:00:00',
    'assets/images/images/workshop-ia.jpg',
    true
),
(
    'Publication: Mathématiques modernes et société',
    'AMAFEM est fière de présenter sa dernière publication sur l''évolution des mathématiques modernes et leur rôle crucial dans la société contemporaine. Une analyse approfondie des tendances actuelles.',
    'Publications',
    '2025-06-10 14:00:00',
    'assets/images/images/math-society.jpg',
    false
),
(
    'Conférence Nationale des Mathématiques 2025',
    'La Conférence Nationale des Mathématiques réunira les plus grands experts du Maroc pour discuter des avancées récentes dans l''enseignement et la recherche mathématique.',
    'Événements',
    '2025-07-20 10:00:00',
    'assets/images/images/math-conference.jpg',
    true
),
(
    'Nouveau partenariat avec l''Université Mohammed V',
    'AMAFEM est heureuse d''annoncer son nouveau partenariat avec l''Université Mohammed V pour le développement de programmes innovants en mathématiques.',
    'Communiqués',
    '2025-06-05 11:00:00',
    'assets/images/images/partnership.jpg',
    false
),
(
    'Formation: Méthodes pédagogiques innovantes',
    'Une série de formations destinées aux enseignants pour explorer les nouvelles approches pédagogiques dans l''enseignement des mathématiques.',
    'Formations',
    '2025-06-25 09:30:00',
    'assets/images/images/teaching-methods.jpg',
    false
),
(
    'Journée portes ouvertes AMAFEM',
    'Venez découvrir les activités et programmes de l''AMAFEM lors de notre journée portes ouvertes. Une occasion unique de rencontrer notre équipe et nos membres.',
    'Événements',
    '2025-06-30 15:00:00',
    'assets/images/images/open-day.jpg',
    false
);
