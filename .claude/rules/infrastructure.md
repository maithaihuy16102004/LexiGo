# Infrastructure & Deployment

## Docker
- **Dockerfile**: Multi-stage build (Builder + Runner).
- **Nginx**: Cấu hình SPA fallback cho TanStack Router và Gzip.
- **Docker Compose**: Quản lý admin-web và local database (dev only).

## Environment Variables
- `VITE_SUPABASE_URL`
- `VITE_SUPABASE_ANON_KEY`
- `VITE_API_BASE_URL`
- `VITE_APP_ENV`

## Quick Commands
- `pnpm dev`: Start dev server.
- `pnpm build`: Build production.
- `pnpm lint`: Check code quality.
- `pnpm test`: Run tests.
- `pnpm supabase:types`: Sync types từ DB.
- `pnpm docker:up`: Chạy ứng dụng bằng Docker.
