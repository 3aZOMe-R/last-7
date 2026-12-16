CREATE DATABASE IF NOT EXISTS artclass_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE artclass_db;

CREATE TABLE IF NOT EXISTS users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(120) NOT NULL,
    email VARCHAR(150) NOT NULL UNIQUE,
    password_hash VARCHAR(255) NOT NULL,
    role ENUM('student', 'teacher', 'admin') NOT NULL DEFAULT 'student',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS courses (
    id INT AUTO_INCREMENT PRIMARY KEY,
    slug VARCHAR(80) NOT NULL UNIQUE,
    name VARCHAR(120) NOT NULL,
    ar VARCHAR(120) NOT NULL,
    price INT NOT NULL DEFAULT 0,
    icon VARCHAR(20) NOT NULL DEFAULT '🎨'
);

CREATE TABLE IF NOT EXISTS bookings (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(120) NOT NULL,
    email VARCHAR(150) NOT NULL,
    phone VARCHAR(40) DEFAULT '',
    course VARCHAR(120) NOT NULL,
    price INT NOT NULL DEFAULT 0,
    teacher VARCHAR(120) NOT NULL DEFAULT 'Not assigned',
    payment_method VARCHAR(80) NOT NULL DEFAULT 'Not specified',
    payment_date VARCHAR(30) NOT NULL,
    status ENUM('pending', 'confirmed', 'cancelled') NOT NULL DEFAULT 'pending',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS messages (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(120) NOT NULL,
    email VARCHAR(150) NOT NULL,
    subject VARCHAR(120) NOT NULL DEFAULT 'General',
    message TEXT NOT NULL,
    msg_date VARCHAR(30) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

INSERT IGNORE INTO users (name, email, password_hash, role) VALUES
('ArtClass Admin', 'admin@artclass.com', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'admin');

INSERT IGNORE INTO courses (slug, name, ar, price, icon) VALUES
('pencil-drawing', 'Pencil Drawing', 'الرسم بالقلم الرصاص', 900, '✏️'),
('watercolor', 'Watercolor', 'الرسم بالألوان المائية', 1000, '🎨'),
('oil-painting', 'Oil Painting', 'الرسم بالألوان الزيتية', 1400, '🖼️'),
('acrylic-painting', 'Acrylic Painting', 'الرسم بألوان الأكريليك', 1100, '🖌️'),
('anime-drawing', 'Anime Drawing', 'رسم الأنمي', 1000, '✍️'),
('digital-art', 'Digital Art', 'الفن الرقمي', 1200, '💻');