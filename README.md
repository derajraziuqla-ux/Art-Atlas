# STELLAR — Discover Beyond Earth

STELLAR is a space exploration web application designed to help users discover astronomical objects, explore celestial imagery, and build their own personal observatory.

The project uses NASA's publicly available APIs to bring space-related information and discoveries into one platform.

## Project Status

Currently in development.

## Technology Stack

- **Backend:** Laravel 13
- **Frontend:** React 19
- **Bridge:** Inertia.js 3
- **Language:** TypeScript
- **Styling:** Tailwind CSS 4
- **Database:** PostgreSQL
- **Build Tool:** Vite
- **External Data:** NASA APIs

## Planned Features

- Explore astronomical discoveries.
- Browse celestial images and information.
- View NASA's Astronomy Picture of the Day.
- Save favorite discoveries.
- Write personal observation journals.
- Create personal collections.
- Register and manage user accounts.

## Installation

Clone the repository:

```bash
git clone https://github.com/derajraziuqla-ux/Art-Atlas.git
cd Art-Atlas
```

Install backend dependencies:

```bash
composer install
```

Install frontend dependencies:

```bash
npm install
```

Create the environment file:

```bash
cp .env.example .env
```

Generate the application key:

```bash
php artisan key:generate
```

Configure your PostgreSQL database and other environment variables in `.env`.

Run database migrations:

```bash
php artisan migrate
```

Build frontend assets:

```bash
npm run build
```

Start the Laravel development server:

```bash
php artisan serve
```

## Development

STELLAR is a student development project. Features and documentation will be updated as development progresses.

## License

This project is developed for educational purposes.