# Auth & Permission Rules

## Auth Management
- Sử dụng **Zustand** để lưu trữ session và role (`src/features/auth/store/auth.store.ts`).
- Persist auth state vào localStorage.

## Permissions
- Phân quyền theo Role (`super_admin`, `content_admin`, `support_admin`).
- Sử dụng hook `usePermission(permissionName)` để kiểm tra quyền trong component.
- Route guards sử dụng `beforeLoad` trong TanStack Router.

## Roles Mapping
- `super_admin`: Full access (Users, Content, Subs, System).
- `content_admin`: Manage content (Paths, Topics, Units, Vocab, Grammar).
- `support_admin`: Manage users (View, Support).
