# Overview

Web-based Platform-as-a-Service (PaaS) management dashboard built with Laravel and React. It provides users with an intuitive interface to manage and deploy containerized applications with ease.

## Key Features

- **Instance Management**: Create, start, stop, restart, and delete containerized instances
- **Real-time Monitoring**: View instance statistics and resource usage
- **User Authentication**: Secure login with Laravel Fortify (email/password, 2FA support)
- **Balance System**: Credit-based billing system for resource usage
- **Admin Panel**: User management, balance top-up, and system administration
- **Profile Management**: Update profile information, password, and security settings
- **Responsive Design**: Modern UI built with React and shadcn/ui components

### Tech Stack

**Backend:**
- Laravel 11.x (PHP 8.2)
- Laravel Fortify (Authentication)
- Inertia.js (Server-side rendering)
- PostgreSQL (Database)

**Frontend:**
- React 18
- TypeScript
- Vite (Build tool)
- Tailwind CSS
- shadcn/ui (UI components)

**Infrastructure:**
- Docker & Docker Compose
- Nginx (Web server)
- Traefik (Reverse proxy)

# Project Structure

```
cc-dashboard/
├── .github/              # GitHub configuration
│   └── workflows/        # CI/CD workflow definitions
│
├── app/                  # Application core (Laravel)
│   ├── Actions/          # Fortify actions (CreateNewUser, ResetUserPassword, etc.)
│   ├── Http/
│   │   ├── Controllers/  # HTTP controllers (InstanceController, UserController, Settings)
│   │   ├── Middleware/   # Custom middleware (AdminMiddleware, HandleInertiaRequests)
│   │   └── Requests/     # Form requests (ProfileUpdateRequest, etc.)
│   ├── Models/           # Eloquent models (User, Instance)
│   └── Providers/        # Service providers (AppServiceProvider, FortifyServiceProvider)
│
├── bootstrap/            # Laravel bootstrap files
│
├── config/               # Configuration files
│   ├── app.php           # Application configuration
│   ├── auth.php          # Authentication configuration
│   ├── database.php      # Database configuration
│   ├── fortify.php       # Laravel Fortify configuration
│   ├── inertia.php       # Inertia.js configuration
│   └── services.php      # Third-party services configuration
│
├── database/             # Database layer
│   ├── factories/        # Model factories (UserFactory)
│   ├── migrations/       # Database migration files
│   └── seeders/          # Database seeders (DatabaseSeeder)
│
├── public/               # Publicly accessible files
│
├── resources/            # Frontend resources
│   ├── css/              # Stylesheets
│   ├── js/
│   │   ├── components/   # React components (app-shell, app-sidebar, instance-stats, etc.)
│   │   ├── pages/        # Inertia pages (dashboard, auth, settings, admin)
│   │   └── app.tsx       # Frontend entry point
│   └── views/            # Blade templates
│
├── routes/               # Route definitions
│   ├── web.php           # Web routes
│   ├── settings.php      # Settings routes
│   └── console.php       # Console routes
│
├── storage/              # Storage directory (logs, cache, uploads)
│
├── tests/                # Test files
│   ├── Feature/          # Feature tests
│   ├── Unit/             # Unit tests
│   └── Pest.php          # Pest PHP configuration
│
├── Dockerfile            # Docker image definition
├── entrypoint.sh         # Container entrypoint script
├── nginx.conf            # Nginx web server configuration
├── composer.json         # PHP dependencies
├── package.json          # Node.js dependencies
├── vite.config.ts        # Vite build configuration
└── tsconfig.json         # TypeScript configuration
```
