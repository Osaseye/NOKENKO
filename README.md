# Nokenko - Unified Health Record Platform

A Progressive Web Application for managing digital health records in Nigeria.

## 🎯 Project Overview

Nokenko is a Unified Health Record (UHR) platform with a Portable Digital Health Twin, allowing citizens to view, understand, and securely share their health data using a clean, offline-friendly interface.

## 🚀 Features

- **Unified Health Records (UHR)** - Centralized, immutable health records
- **Digital Health Twin** - Static SVG-based health snapshot
- **AI Record Interpretation** - Plain language explanations (non-diagnostic)
- **Biophysical Validation** - Automatic constraint enforcement
- **Version History** - Complete audit trail
- **QR Code Export** - Shareable health snapshots
- **Offline-First** - PWA with offline support
- **NDPR Compliant** - Nigerian data protection compliance

## 📁 Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── common/         # Shared components (Button, Card, etc.)
│   ├── layout/         # Layout components (Header, Footer, etc.)
│   └── features/       # Feature-specific components
│       ├── auth/       # Authentication components
│       ├── dashboard/  # Dashboard components
│       ├── twin/       # Digital Twin components
│       ├── records/    # Health Records components
│       └── ai/         # AI Assistant components
├── pages/              # Page components
│   ├── public/         # Public pages (Landing, etc.)
│   ├── auth/           # Auth pages (Login, Register)
│   ├── citizen/        # Citizen portal pages
│   └── doctor/         # Doctor portal pages
├── services/           # External service integrations
│   ├── firebase/       # Firebase configuration
│   └── api/            # API services
├── hooks/              # Custom React hooks
├── context/            # React context providers
├── utils/              # Utility functions
├── types/              # TypeScript type definitions
├── assets/             # Static assets
│   ├── icons/
│   ├── images/
│   └── twin-layers/    # SVG layer assets
└── styles/             # Global styles
```

## 🛠️ Tech Stack

- **Frontend**: React + TypeScript + Vite
- **Styling**: Tailwind CSS
- **Backend**: Firebase (Auth, Firestore, Storage, Functions)
- **AI**: External LLM API
- **PWA**: Service Workers

## 🎨 Design System

### Colors
- Primary (Deep Blue): `#1F3A8A`
- Secondary (Teal): `#2DD4BF`
- Accent (Soft Green): `#22C55E`
- Background: `#F8FAFC`
- Text: `#111827`

### Health Status Colors
- Normal: Soft Green (`#22C55E`)
- Attention: Amber (`#F59E0B`)
- Critical: Muted Red (`#DC2626`)
- No Data: Neutral Gray (`#9CA3AF`)

### Typography
- Font Family: Inter (Google Fonts)
- Weights: 400 (Regular), 600 (Semi-Bold), 700 (Bold)

## 📦 Installation

```bash
# Install dependencies
npm install

# Install Firebase packages
npm install firebase

# Start development server
npm run dev
```

## 🔧 Configuration

1. Copy `.env.example` to `.env`:
```bash
cp .env.example .env
```

2. Fill in your Firebase credentials in `.env`

3. Configure Firebase project at [console.firebase.google.com](https://console.firebase.google.com)

## 🏃 Development

```bash
# Start dev server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Lint code
npm run lint
```

## 📱 PWA Features

- Offline-first architecture
- Service worker caching
- Installable on mobile devices
- Push notifications (future)

## 🔐 Security & Compliance

- Role-based access control (RBAC)
- Encrypted data storage
- NDPR compliance
- Explicit user consent tracking
- Comprehensive audit logging

## 📊 Data Models

- `users` - User accounts
- `consents` - Data sharing permissions
- `clinical_records` - Doctor-entered records
- `personal_logs` - Patient self-reports
- `digital_twins` - Health Twin snapshots
- `twin_versions` - Version history
- `ai_explanations` - AI-generated explanations
- `audit_logs` - Complete audit trail

## 🎓 Academic Context

This is a Final Year Project focused on:
- Healthcare data ownership
- Medical data accessibility in Nigeria
- AI-assisted health literacy
- Offline-capable health platforms

## 📄 License

Copyright © 2026 Nokenko. All rights reserved.

## 👥 Contributors

- Segun - Lead Developer


Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend updating the configuration to enable type-aware lint rules:

```js
export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...

      // Remove tseslint.configs.recommended and replace with this
      tseslint.configs.recommendedTypeChecked,
      // Alternatively, use this for stricter rules
      tseslint.configs.strictTypeChecked,
      // Optionally, add this for stylistic rules
      tseslint.configs.stylisticTypeChecked,

      // Other configs...
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```

You can also install [eslint-plugin-react-x](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from 'eslint-plugin-react-x'
import reactDom from 'eslint-plugin-react-dom'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```
