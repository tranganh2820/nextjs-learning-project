# Next.js Learning Project - Claude Context

## Project Purpose
Learning Next.js frontend development and best practices using Claude Code.

## Tech Stack
- **Framework:** Next.js 15 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **State Management:** Zustand
- **HTTP Client:** Axios
- **Testing:** Jest + React Testing Library

## Code Standards

### React Components
- Functional components only (no class components)
- Use TypeScript interfaces for props
- Extract complex logic to custom hooks
- Props should be destructured
- Use 'use client' directive for client components
- Proper error boundaries

### TypeScript
- Strict mode enabled
- No `any` types - use proper types
- Define interfaces for all data structures
- Return types required on all functions
- Handle null/undefined explicitly

### Naming Conventions
- Components: PascalCase (e.g., `UserProfile.tsx`)
- Hooks: camelCase with 'use' prefix (e.g., `useUserData.ts`)
- Utilities: camelCase (e.g., `formatDate.ts`)
- Constants: UPPER_SNAKE_CASE (e.g., `API_TIMEOUT`)
- Folders: lowercase, hyphenated (e.g., `user-profile`)

### File Structure
```
src/
├── app/              # Next.js app directory
├── components/       # Reusable React components
├── hooks/           # Custom React hooks
├── lib/             # Utilities and helpers
├── store/           # Zustand stores
├── types/           # TypeScript type definitions
└── styles/          # CSS/Tailwind
```

### Performance
- Code splitting: Use dynamic imports for large components
- Image optimization: Use Next.js Image component
- Data fetching: Use server components when possible
- Caching: Implement proper cache headers
- Bundle size: Monitor with next/bundle-analyzer

### Accessibility (a11y)
- All interactive elements must be keyboard accessible
- Use semantic HTML (`<button>`, `<nav>`, etc.)
- ARIA labels for screen readers
- Color contrast: WCAG AA minimum (4.5:1)
- Alt text for all images

### Testing
- Unit tests for utilities and hooks
- Component tests for UI interactions
- E2E tests for user flows
- Minimum 70% code coverage
- Tests should be colocated with source

## Common Tasks for Claude

### Code Review
- "Review this component for React best practices"
- "Check this component for accessibility issues"
- "Audit this code for performance bottlenecks"

### Generation
- "Generate a reusable component for [feature]"
- "Create a custom hook for [functionality]"
- "Generate type definitions for this API response"

### Improvements
- "Add error handling and loading states"
- "Add TypeScript types to this component"
- "Improve accessibility of this form"

### Documentation
- "Generate Storybook stories for this component"
- "Document the API of this custom hook"
- "Create a usage guide for this component"

## Learning Path

- [ ] Phase 1: React fundamentals & components (2 hours)
- [ ] Phase 2: TypeScript & type safety (1.5 hours)
- [ ] Phase 3: State management & hooks (2 hours)
- [ ] Phase 4: Next.js features & optimization (2 hours)
- [ ] Phase 5: Testing & best practices (2 hours)

## Useful Claude Commands for This Project

```bash
# Code review
/security-review          # Check for security issues
/review                   # General code review

# Model selection
/model opus              # For complex refactoring
/model sonnet            # Balanced approach
/model haiku             # Quick analysis

# Output
/cost                    # Token usage
/context                 # Context window status
/exit                    # Exit session
```

## Quick Start

```bash
cd ~/nextjs-learning-project
claude

# Inside Claude:
# "Review the components in src/components/ for best practices"
# "Add TypeScript types to [file]"
# "Generate a component for [feature]"
# /exit
```

## Notes

- This is a **learning project**, not production
- Safe to experiment and break things
- Each component has intentional issues for learning
- All code follows Next.js 15 App Router patterns
- Uses modern React with hooks and functional components
