# Development Workflow

## 7-Step Process
1. **Phân tích & Thiết kế**: Xác định user stories, DB tables, Types/Schemas, Query keys.
2. **Setup Database**: Supabase migrations, generate TS types.
3. **Project Setup**: Dependencies, config files (Vite, TS, shadcn).
4. **Database Migration**: Tạo và apply migration mới (không sửa migration đã commit).
5. **API Layer**: Implement API functions độc lập.
6. **Frontend**: Xây dựng UI, Hooks, Router, Table.
7. **Testing**: Unit tests (Vitest), Manual tests (Supabase Studio).

## Testing Standards
- Unit tests cho hooks và logic phức tạp.
- Sử dụng Vitest + React Testing Library.
- Mock API calls bằng Vitest.
- Đảm bảo coverage cho các core functions.
