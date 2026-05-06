# TanStack Suite Guidelines

## TanStack Query (Server State)
- **Rules**:
  - LUÔN dùng Query Key Factory (không hardcode key strings).
  - LUÔN invalidateQueries sau mutation thành công.
  - LUÔN xử lý onError với toast (sonner).
  - LUÔN dùng `enabled: !!id` cho dynamic params.
  - LUÔN dùng `keepPreviousData` cho lists.

## TanStack Form
- Sử dụng `@tanstack/react-form` với `@tanstack/zod-form-adapter`.
- Infer types trực tiếp từ Zod schema.

## TanStack Router
- Type-safe routing.
- Sử dụng `beforeLoad` cho Auth/Permission guards.

## TanStack Table
- Headless data tables.
- Manual pagination và sorting (server-side).
- Reusable `DataTable` component.
