# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is an Angular standalone application featuring a "Coming Soon" page and a "Contact Us" page. The project uses Angular 20 with standalone components and modern Angular features.

## Development Commands

- `npm start` or `npm run serve` - Start the development server on localhost:4200
- `npm run build` - Build the project for production
- `npm run watch` - Build and watch for changes in development mode
- `npm test` - Run unit tests (when configured)
- `ng serve` - Alternative way to start the dev server

## Project Structure

```
src/
├── app/
│   ├── coming-soon/           # Coming soon page component
│   ├── contact/              # Contact form page component
│   ├── app.component.ts      # Root component with navigation
│   └── app.routes.ts         # Application routing configuration
├── environments/             # Environment configurations
├── assets/                   # Static assets
├── styles.css               # Global styles
├── main.ts                  # Application bootstrap
└── index.html               # Main HTML template
```

## Architecture

- **Standalone Components**: Uses Angular's new standalone component architecture (no NgModules)
- **Routing**: Configured with Angular Router using the new `provideRouter` approach
- **Forms**: Contact form uses template-driven forms with validation
- **Styling**: Component-scoped CSS with global base styles

## Key Features

1. **Coming Soon Page**: 
   - Animated countdown timer
   - Gradient hero section with call-to-action
   - Responsive design

2. **Contact Page**:
   - Form validation with error messages
   - Simulated form submission
   - Contact information display
   - Mobile-responsive layout

3. **Navigation**:
   - Global navigation bar
   - Router-based navigation between pages

## Development Notes

- The project uses Angular 20 with modern TypeScript configuration
- All components are standalone (no need for NgModules)
- CSS uses modern flexbox and grid layouts
- Form validation uses Angular's built-in validators
- The countdown timer updates in real-time using setInterval

## Running the Application

1. Install dependencies: `npm install`
2. Start development server: `npm start`
3. Open browser to http://localhost:4200
4. Navigate between Home (Coming Soon) and Contact pages using the navigation