# Airline Seat Assignment Application

A web application to randomly assign 3 unique seat numbers based on aircraft type.

## Tech Stack
- **Frontend**: React + Tailwind CSS v4
- **Backend**: PHP Laravel 11.x
- **Database**: SQLite

## Installation

### 1. Backend Setup
1. `cd backend`
2. `composer install`
3. `cp .env.example .env`
4. Create database: `touch database/database.sqlite` (atau `New-Item` di PowerShell)
5. `php artisan migrate`
6. `php artisan serve`

### 2. Frontend Setup
1. `cd frontend`
2. `npm install`
3. `npm run dev`

## Features
- Generates 3 unique seats per flight.
- Validates against duplicate assignments for the same flight & date.
- Implements SeatGeneratorService for clean business logic.

## Running with Docker (Optional)

If you have Docker installed, you can run the entire stack with a single command:

1. Build and start containers:
   ```bash
   docker-compose up -d --build