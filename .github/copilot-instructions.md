# AI Coding Instructions for React App Front

## Project Overview
This is a React application built with TypeScript and Vite. The project focuses on managing person data with a simple table interface.

## Core Technologies
- React 19.x with TypeScript
- Vite 7.x as the build tool
- ESLint with TypeScript-aware configuration

## Key Architecture Patterns

### Component Structure
- Components are located in `src/components/`
- Each component uses TypeScript interfaces for prop and state types
- Example pattern from `PersonaApp.tsx`:
```typescript
interface Persona {
    rut: string;
    nombre: string;
    apellido: string;
}
```

### State Management
- Using React's built-in hooks (useState, useEffect)
- Local component state for data management
- No global state management library in use

## Development Workflow

### Available Scripts
- `npm run dev` - Start development server with HMR
- `npm run build` - Type check and build for production
- `npm run lint` - Run ESLint checks
- `npm run preview` - Preview production build locally

### TypeScript Configuration
- Two separate TSConfig files:
  - `tsconfig.app.json` for application code
  - `tsconfig.node.json` for build configuration

## Conventions and Patterns

### Component File Structure
- Files use `.tsx` extension for React components
- Components use named exports
- Interface definitions are colocated with components

### Naming Conventions
- Component files use PascalCase (e.g., `PersonaApp.tsx`)
- Interfaces are PascalCase (e.g., `Persona`)
- State variables use camelCase with explicit types

### Data Models
- RUT (Chilean ID) is used as unique identifier
- Spanish naming conventions for data fields (nombre, apellido)

## ESLint Configuration
- Type-aware linting is available but needs manual configuration
- See `eslint.config.js` for current rules
- React-specific rules can be added via `eslint-plugin-react-x` and `eslint-plugin-react-dom`

## Important Notes
- React Compiler is intentionally disabled for performance reasons
- Project uses Vite's Fast Refresh for development
- Default TypeScript strict mode is enabled

## Key Files Reference
- `src/components/PersonaApp.tsx` - Main component example
- `vite.config.ts` - Build configuration
- `tsconfig.json` - Base TypeScript configuration