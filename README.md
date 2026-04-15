@"
# Música Favorita

Aplicación CRUD para gestionar artistas y canciones favoritas, construida con **Laravel + React + Inertia.js + Vite + Tailwind CSS**.

## Stack tecnológico

| Capa | Tecnología |
|------|-----------|
| Backend | Laravel 13 |
| Frontend | React 18 |
| Bundler | Vite 6 |
| Bridge | Inertia.js |
| Estilos | Tailwind CSS |
| Base de datos | MySQL |
| Auth | Laravel Breeze |

## Entidades

- **Artista** (1) → **Canción** (muchos)
- Cada artista tiene: nombre, género, país de origen, año de inicio, bio
- Cada canción tiene: título, álbum, año, duración, link de YouTube, rating personal

## Funcionalidades

- Registro y login de usuarios (Laravel Breeze)
- CRUD completo para Artistas
- CRUD completo para Canciones
- Relación 1-a-muchos entre artistas y canciones
- Validación en backend
- UI reactiva con React + Tailwind

## Instalación

\`\`\`bash
git clone https://github.com/TU-USUARIO/musica-favorita.git
cd musica-favorita
composer install
npm install
cp .env.example .env
php artisan key:generate
# Configura tu base de datos en .env
php artisan migrate
npm run build
php artisan serve
\`\`\`
