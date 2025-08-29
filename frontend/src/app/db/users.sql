-- Create users table
CREATE TABLE users (
    id INT PRIMARY KEY AUTO_INCREMENT,
    first_name VARCHAR(100) NOT NULL,
    last_name VARCHAR(100) NOT NULL,
    username VARCHAR(50) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,  -- Storing hashed passwords
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    role ENUM('ADMIN', 'USER') NOT NULL DEFAULT 'USER'
);

-- Create index for username lookups (used in authentication)
CREATE INDEX idx_username ON users(username);

-- Insert sample admin user (password should be hashed in real implementation)
INSERT INTO users (first_name, last_name, username, password, role) VALUES
('Admin', 'AMAFEM', 'admin', '$2a$10$dXJ3SW6G7P50lGmMkkmwe.20cQQubK3.HZWzG3YB1tlRy.fqvM/BG', 'ADMIN');

-- Insert sample regular users
INSERT INTO users (first_name, last_name, username, password, role) VALUES
('Mohammed', 'El Amrani', 'mohammed.elamrani', '$2a$10$dXJ3SW6G7P50lGmMkkmwe.20cQQubK3.HZWzG3YB1tlRy.fqvM/BG', 'USER'),
('Fatima', 'Benali', 'fatima.benali', '$2a$10$dXJ3SW6G7P50lGmMkkmwe.20cQQubK3.HZWzG3YB1tlRy.fqvM/BG', 'USER'),
('Karim', 'Idrissi', 'karim.idrissi', '$2a$10$dXJ3SW6G7P50lGmMkkmwe.20cQQubK3.HZWzG3YB1tlRy.fqvM/BG', 'USER');

-- Create refresh tokens table for JWT implementation
CREATE TABLE refresh_tokens (
    id INT PRIMARY KEY AUTO_INCREMENT,
    user_id INT NOT NULL,
    token VARCHAR(255) NOT NULL,
    expiry_date TIMESTAMP NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- Create index for token lookups
CREATE INDEX idx_token ON refresh_tokens(token);

-- Add some security measures
ALTER TABLE users
ADD CONSTRAINT chk_username_length CHECK (LENGTH(username) >= 3),
ADD CONSTRAINT chk_password_length CHECK (LENGTH(password) >= 60);  -- For bcrypt hashed passwords
