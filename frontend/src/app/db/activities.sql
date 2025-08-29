-- Create Activities table
CREATE TABLE activities (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    description TEXT NOT NULL,
    date DATETIME NOT NULL,
    image_url VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Create a separate table for activity topics (many-to-many relationship)
CREATE TABLE activity_topics (
    activity_id BIGINT NOT NULL,
    topics VARCHAR(255) NOT NULL,
    FOREIGN KEY (activity_id) REFERENCES activities(id) ON DELETE CASCADE
);


-- Add some sample data
INSERT INTO activities (title, description, date, image_url) VALUES
(
    'Hommage à l''esprit libre qui illumine les chemins « Yamna Ghabbar »',
    'La journée Scientifique des Mathématiques s''est clôturée par un hommage vibrant à Mme Ghabbar Yamna, une femme exceptionnelle dont le parcours dans l''enseignement et l''action associative est une véritable source d''inspiration. Par son dévouement, sa bienveillance et son engagement, elle a marqué des générations et laissé une empreinte indélébile dans nos cœurs.',
    '2025-04-29 14:00:00',
    'assets/images/images/amafem1.jpg'
),
(
    'La Journée Scientifique des Mathématiques',
    'La Journée Scientifique des Mathématiques, organisée le 29/04/2025 par l''association Amafem en collaboration avec l''équipe Mon Num, a été un véritable succès. Nous avons eu l''honneur d''accueillir des invités de haut niveau tels que : Fouad laroui, El Habib Benlhmer, Cherfaoui Aziz, ifzarne lahcen maniar. Des thématiques captivantes autour de l''intelligence artificielle et des mathématiques ont animé la journée dans un climat d''échange, de réflexion et de partage de savoir.',
    '2025-04-29 09:00:00',
    'assets/images/images/amafem2.jpg'
),
(
    'Conférence internationale de la statistique et de l''intelligence artificielle',
    'La Conférence Internationale de la Statistique et de l''Intelligence Artificielle (CISIA''25), organisée par l''association AMAFEM en partenariat avec l''EST Fqih Ben Salah, a réuni ce vendredi 11 avril 2025 un public passionné et des experts de haut niveau autour de sujets à la croisée des mathématiques et de l''intelligence artificielle.',
    '2025-04-11 10:00:00',
    'assets/images/images/amafem3.jpg'
);

-- Insert topics for the CISIA conference
INSERT INTO activity_topics (activity_id, topic) VALUES
(3, 'Probabilité appliquée et statistiques'),
(3, 'Intelligence artificielle (IA)'),
(3, 'Sciences des données et Big Data'),
(3, 'Modélisation stochastique');
