.PHONY: help dev build lint type-check format test clean learn-components learn-hooks learn-utils learn-forms learn-api

help:
	@echo "Next.js Learning Project - Available Commands"
	@echo ""
	@echo "Development:"
	@echo "  make dev           - Start dev server"
	@echo "  make build         - Build for production"
	@echo "  make start         - Start production server"
	@echo ""
	@echo "Code Quality:"
	@echo "  make lint          - Run ESLint"
	@echo "  make type-check    - Check TypeScript"
	@echo "  make format        - Format with Prettier"
	@echo "  make test          - Run tests"
	@echo ""
	@echo "Learning:"
	@echo "  make learn-components  - Learn React components"
	@echo "  make learn-hooks       - Learn React hooks"
	@echo "  make learn-utils       - Learn utility functions"
	@echo "  make learn-forms       - Learn form handling"
	@echo "  make learn-api         - Learn API routes"
	@echo ""
	@echo "Maintenance:"
	@echo "  make clean         - Clean build artifacts"

dev:
	npm run dev

build:
	npm run build

start:
	npm start

lint:
	npm run lint

type-check:
	npm run type-check

format:
	npm run format

test:
	npm run test

clean:
	rm -rf .next/ out/ node_modules/ dist/

# Learning tasks
learn-components:
	@echo "=== Learning: React Components ==="
	@echo "Run: claude"
	@echo "Then in Claude, try:"
	@echo "  'Review src/app/page.tsx and src/components/UserForm.tsx'"
	@echo "  'What are the React issues in these components?'"
	@echo "  'Fix the infinite useEffect loop'"
	@echo "  'Add proper TypeScript types'"

learn-hooks:
	@echo "=== Learning: React Hooks ==="
	@echo "Run: claude"
	@echo "Then in Claude, try:"
	@echo "  'Review src/hooks/useUserData.ts'"
	@echo "  'What issues do you see?'"
	@echo "  'Add error handling'"
	@echo "  'Add cleanup with AbortController'"

learn-utils:
	@echo "=== Learning: Utility Functions ==="
	@echo "Run: claude"
	@echo "Then in Claude, try:"
	@echo "  'Review src/lib/utils.ts'"
	@echo "  'Add input validation'"
	@echo "  'Add JSDoc documentation'"
	@echo "  'Improve the email validation regex'"

learn-forms:
	@echo "=== Learning: Form Handling ==="
	@echo "Run: claude"
	@echo "Then in Claude, try:"
	@echo "  'Review src/components/UserForm.tsx'"
	@echo "  'Add accessibility attributes'"
	@echo "  'Add form validation feedback'"
	@echo "  'Add loading state to button'"

learn-api:
	@echo "=== Learning: API Routes ==="
	@echo "Run: claude"
	@echo "Then in Claude, try:"
	@echo "  'Review src/app/api/users/route.ts'"
	@echo "  'Add input validation'"
	@echo "  'Add proper error handling'"
	@echo "  'Add CORS and caching headers'"
