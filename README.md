# CompanyScope – Intelligent Company Search

## About the Project

CompanyScope is an intelligent company search application designed to help users find companies using registered names, previous company names, and company registration numbers.

It supports approximate spelling through fuzzy search and provides filters to narrow down company results.

## Features

- Search companies by current registered name.
- Search using previous company names.
- Search using company registration numbers.
- Fuzzy search for spelling mistakes.
- Filter companies by state.
- Filter companies by company status.
- Display company registration details.
- Responsive user interface.
- Pagination for search results.

## Technology Stack

- React.js
- Vite
- JavaScript
- Tailwind CSS
- Fuse.js
- PapaParse
- Lucide React

## Dataset

The application uses a CSV dataset containing 600 fictional company records.

The dataset includes:
- Company number
- Company name
- Previous company name
- State
- Incorporation date
- Company status
- Paid-up capital

## Installation

Clone the repository:

```bash
git clone https://github.com/bagadepranit812-dev/company-search
```

Navigate to the project:

```bash
cd company-search
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Build for production:

```bash
npm run build
```

## Live Application

company-search-peach.vercel.app

## AI-Assisted Development

Complete AI conversation exports are available in the `ai-chats` directory.

## Author

Pranit Jitendra Bagade

# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some Oxlint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the Oxlint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and Oxlint's TypeScript related rules in your project.
