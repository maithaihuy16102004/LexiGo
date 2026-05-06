# Code Quality & Standards

## Naming Conventions
- **Folders / Files**: kebab-case (ví dụ: `users-table.tsx`).
- **Components**: PascalCase (ví dụ: `UsersTable`).
- **Hooks**: camelCase + prefix `use` (ví dụ: `useUsers`).
- **API/QueryKeys**: camelCase + suffix `Api`/`Keys`.
- **Schemas**: camelCase + suffix `Schema`.
- **Types/Interfaces**: PascalCase.
- **Constants**: UPPER_SNAKE_CASE.

## TypeScript
- LUÔN định nghĩa type trước khi implement (Types-first).
- Infer từ Zod schema khi có thể (KHÔNG định nghĩa lại).
- KHÔNG dùng `any`.
- KHÔNG ignore lỗi TS bằng `@ts-ignore`.

## Code Quality Tools
- **ESLint 9**: Flat config.
- **Prettier**: Code formatting.
- **Husky + lint-staged**: Pre-commit hooks.

## Import Order
1. React
2. Third-party libraries
3. Shared components/lib (alias `@shared`)
4. Feature components/logic (relative paths)
5. Types (luôn dùng `import type`)
