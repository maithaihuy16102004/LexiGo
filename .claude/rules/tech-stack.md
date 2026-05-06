# Tech Stack Standards

## Core Technologies
- **Runtime**: Node.js 20+ (LTS), pnpm 9+
- **Frontend**: React 18, TypeScript 5.4+, Vite 5
- **Backend**: Supabase (PostgreSQL + Auth + Storage + Realtime)
- **UI**: shadcn/ui, Tailwind CSS 3, lucide-react, recharts
- **TanStack Suite**: Query v5, Form v0.x, Router v1, Table v8
- **Validation**: Zod
- **HTTP**: Axios

## Prohibited Technologies (KHÔNG dùng)
- ❌ Redux / Context API cho server state (dùng TanStack Query).
- ❌ React Hook Form / Formik (dùng TanStack Form).
- ❌ React Router DOM (dùng TanStack Router).
- ❌ Ant Design / MUI / Chakra (dùng shadcn/ui + Tailwind).
- ❌ Yup / Joi (dùng Zod).
- ❌ fetch() trực tiếp (dùng Axios instance).
- ❌ useState cho server data (dùng TanStack Query).
