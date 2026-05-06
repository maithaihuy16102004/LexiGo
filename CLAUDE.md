# CLAUDE.md — TinyTalk Admin Web

> **Dự án:** Hệ thống quản trị cho nền tảng học tiếng Anh thông minh TinyTalk  
> **Vai trò file này:** Nguồn sự thật duy nhất (single source of truth) cho AI (Claude Code) và dev team.  
> Mọi convention, pattern, quyết định kỹ thuật đều tuân theo tài liệu này — không có ngoại lệ.

---

## 📋 MỤC LỤC

1. [Tổng quan dự án](#1-tổng-quan-dự-án)
2. [Tech Stack](#2-tech-stack)
3. [Cấu trúc thư mục](#3-cấu-trúc-thư-mục)
4. [Quy trình phát triển (7 bước)](#4-quy-trình-phát-triển-7-bước)
5. [Database Schema](#5-database-schema)
6. [Axios — HTTP Client](#6-axios--http-client)
7. [TanStack Query — Server State](#7-tanstack-query--server-state)
8. [TanStack Form + Zod — Forms & Validation](#8-tanstack-form--zod--forms--validation)
9. [TanStack Router — Routing](#9-tanstack-router--routing)
10. [TanStack Table — Data Tables](#10-tanstack-table--data-tables)
11. [shadcn/ui + Tailwind CSS — UI](#11-shadcnui--tailwind-css--ui)
12. [Auth & Permission](#12-auth--permission)
13. [Docker](#13-docker)
14. [ESLint & Code Quality](#14-eslint--code-quality)
15. [Coding Standards](#15-coding-standards)
16. [Testing](#16-testing)
17. [Admin Modules & Roadmap](#17-admin-modules--roadmap)

---

## 1. Tổng quan dự án

**TinyTalk Admin Web** là giao diện quản trị cho hệ thống học tiếng Anh TinyTalk, quản lý toàn bộ: người dùng, nội dung học tập, gamification, subscription, notification và analytics.

### Actors

| Role | Quyền |
|---|---|
| `super_admin` | Toàn quyền hệ thống |
| `content_admin` | Quản lý nội dung học tập |
| `support_admin` | Hỗ trợ người dùng |

### Admin Modules

| Module | Chức năng chính |
|---|---|
| Dashboard | KPIs, biểu đồ hoạt động, alerts |
| User Management | CRUD, phân quyền, soft delete |
| Content | Learning Path, Topic, Unit, Unit Content |
| Vocabulary | CRUD, bulk import, topic/unit mapping |
| Grammar | CRUD, level filter, bookmark stats |
| Games | CRUD game, category, session history |
| Achievements | Achievement, level, category, event mapping |
| Tasks | Daily/Weekly tasks, tiến trình, reward |
| Leaderboard | XP & Coin boards, reset, history |
| Subscription | Plans, feature access, payment history |
| Notifications | Template, broadcast, schedule |
| Feedback | Xem, trả lời, moderation |
| Onboarding | Question/Answer CRUD, response analytics |
| Settings | Cấu hình hệ thống |

---

## 2. Tech Stack

```
Runtime:
  Node.js 20+ (LTS)
  pnpm 9+ (package manager)

Core:
  React 18
  TypeScript 5.4+
  Vite 5 (build tool)

UI:
  shadcn/ui        — component library (headless + Radix UI)
  Tailwind CSS 3   — utility-first styling
  lucide-react     — icons
  recharts         — charts / analytics

TanStack Suite:
  @tanstack/react-query v5      — server state, caching, sync
  @tanstack/react-form v0.x     — form state management
  @tanstack/react-router v1     — type-safe routing
  @tanstack/react-table v8      — headless data tables

Validation:
  zod              — schema validation (forms + API response guard)

HTTP:
  axios            — HTTP client với interceptors

Backend:
  Supabase         — PostgreSQL + Auth + Storage + Edge Functions + Realtime
  @supabase/supabase-js v2

Dev & Infra:
  Docker + Docker Compose
  ESLint 9 (flat config)
  Prettier
  Vitest + React Testing Library
  Husky + lint-staged (pre-commit hooks)
```

### KHÔNG dùng

```
❌ Redux / Context API cho server state  → dùng TanStack Query
❌ React Hook Form / Formik             → dùng TanStack Form
❌ React Router DOM                     → dùng TanStack Router
❌ Ant Design / MUI / Chakra            → dùng shadcn/ui + Tailwind
❌ Yup / Joi                            → dùng Zod
❌ fetch() trực tiếp trong component    → dùng Axios qua api layer
❌ useState để lưu data từ API          → dùng TanStack Query
```

---

## 3. Cấu trúc thư mục

Kiến trúc **Feature-based** — mỗi module là một folder hoàn toàn độc lập.

```
tinytalk-admin/
├── .docker/
│   └── nginx.conf
├── public/
├── src/
│   ├── app/                            # App-level: providers, router, global config
│   │   ├── App.tsx
│   │   ├── providers.tsx               # QueryClientProvider, RouterProvider, ThemeProvider
│   │   └── router.tsx                  # TanStack Router root definition
│   │
│   ├── features/                       # Trung tâm — mỗi module = 1 folder
│   │   │
│   │   ├── auth/
│   │   │   ├── api/
│   │   │   │   └── auth.api.ts
│   │   │   ├── components/
│   │   │   │   └── LoginForm.tsx
│   │   │   ├── hooks/
│   │   │   │   └── useAuth.ts
│   │   │   ├── pages/
│   │   │   │   └── LoginPage.tsx
│   │   │   ├── schemas/
│   │   │   │   └── auth.schema.ts      # Zod schemas
│   │   │   ├── store/
│   │   │   │   └── auth.store.ts       # auth state (session, role)
│   │   │   └── index.ts
│   │   │
│   │   ├── dashboard/
│   │   │   ├── api/
│   │   │   │   └── dashboard.api.ts
│   │   │   ├── components/
│   │   │   │   ├── StatsCard.tsx
│   │   │   │   ├── UserGrowthChart.tsx
│   │   │   │   └── RecentActivityFeed.tsx
│   │   │   ├── hooks/
│   │   │   │   └── useDashboardStats.ts
│   │   │   ├── pages/
│   │   │   │   └── DashboardPage.tsx
│   │   │   └── index.ts
│   │   │
│   │   ├── users/
│   │   │   ├── api/
│   │   │   │   └── users.api.ts
│   │   │   ├── components/
│   │   │   │   ├── UsersTable.tsx      # TanStack Table
│   │   │   │   ├── UserSheet.tsx       # shadcn Sheet (slide-over)
│   │   │   │   ├── UserForm.tsx        # TanStack Form + Zod
│   │   │   │   └── UserStatusBadge.tsx
│   │   │   ├── hooks/
│   │   │   │   ├── userKeys.ts         # Query Key Factory
│   │   │   │   ├── useUsers.ts
│   │   │   │   ├── useUser.ts
│   │   │   │   ├── useCreateUser.ts
│   │   │   │   ├── useUpdateUser.ts
│   │   │   │   └── useDeleteUser.ts
│   │   │   ├── pages/
│   │   │   │   └── UsersPage.tsx
│   │   │   ├── schemas/
│   │   │   │   └── user.schema.ts
│   │   │   ├── types/
│   │   │   │   └── user.types.ts
│   │   │   └── index.ts
│   │   │
│   │   ├── content/                    # Learning Path, Topic, Unit
│   │   ├── vocabulary/
│   │   ├── grammar/
│   │   ├── games/
│   │   ├── achievements/
│   │   ├── tasks/
│   │   ├── leaderboard/
│   │   ├── subscriptions/
│   │   ├── notifications/
│   │   ├── feedback/
│   │   └── onboarding/
│   │
│   ├── shared/                         # Dùng chung toàn app
│   │   ├── components/
│   │   │   ├── layout/
│   │   │   │   ├── AdminLayout.tsx
│   │   │   │   ├── Sidebar.tsx
│   │   │   │   ├── Header.tsx
│   │   │   │   └── Breadcrumb.tsx
│   │   │   └── ui/                     # Re-export + extend shadcn components
│   │   │       ├── data-table/
│   │   │       │   ├── DataTable.tsx
│   │   │       │   ├── DataTableToolbar.tsx
│   │   │       │   ├── DataTablePagination.tsx
│   │   │       │   └── DataTableColumnHeader.tsx
│   │   │       ├── PageHeader.tsx
│   │   │       ├── ConfirmDialog.tsx
│   │   │       ├── StatusBadge.tsx
│   │   │       └── EmptyState.tsx
│   │   ├── hooks/
│   │   │   ├── useDebounce.ts
│   │   │   └── useTableState.ts
│   │   ├── lib/
│   │   │   ├── axios.ts                # Axios instance + interceptors
│   │   │   ├── supabase.ts             # Supabase client
│   │   │   ├── queryClient.ts          # TanStack QueryClient config
│   │   │   └── utils.ts                # cn() và helpers
│   │   ├── types/
│   │   │   ├── common.types.ts         # PaginatedResponse, ApiError, etc.
│   │   │   └── supabase.types.ts       # Auto-generated
│   │   └── utils/
│   │       ├── format.ts               # formatDate, formatCurrency
│   │       └── constants.ts
│   │
│   ├── main.tsx
│   └── vite-env.d.ts
│
├── .env.example
├── .env.local
├── eslint.config.js                    # ESLint flat config
├── .prettierrc
├── components.json                     # shadcn/ui config
├── docker-compose.yml
├── Dockerfile
├── tailwind.config.ts
├── tsconfig.json
├── vite.config.ts
└── CLAUDE.md
```

---

## 4. Quy trình phát triển (7 bước)

### Bước 1 — Phân tích & Thiết kế

**Trước khi viết bất kỳ dòng code nào, phải hoàn thành:**

```
Checklist:
[ ] Xác định đầy đủ user stories của module
[ ] Xác định các Supabase tables / API endpoints liên quan
[ ] Định nghĩa TypeScript types và Zod schemas TRƯỚC (types-first)
[ ] Xác định TanStack Query keys cần thiết
[ ] Xác định UI components cần build (shadcn có sẵn hay custom)
[ ] Xác định route path và layout
```

> Đây là nền móng. Sai bước này là làm lại từ đầu.

---

### Bước 2 — Setup Database (PostgreSQL + Supabase)

```bash
# Option A — Supabase Cloud
# Tạo project tại https://supabase.com → lấy URL + keys

# Option B — Local development (Docker)
npx supabase init
npx supabase start
# PostgreSQL: localhost:54322
# Studio UI:  http://localhost:54323
# API:        http://localhost:54321

# Generate TypeScript types từ schema
pnpm supabase:types
```

`.env.local`:

```env
VITE_SUPABASE_URL=https://xxxxxxxxxxxx.supabase.co
VITE_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
VITE_API_BASE_URL=https://xxxxxxxxxxxx.supabase.co/rest/v1
VITE_APP_ENV=development
```

> Chạy lại `pnpm supabase:types` mỗi khi schema thay đổi.

---

### Bước 3 — Project Setup

```bash
# Khởi tạo
pnpm create vite@latest tinytalk-admin -- --template react-ts
cd tinytalk-admin

# Core dependencies
pnpm add \
  @supabase/supabase-js \
  @tanstack/react-query \
  @tanstack/react-router \
  @tanstack/react-form \
  @tanstack/react-table \
  @tanstack/router-devtools \
  @tanstack/react-query-devtools \
  @tanstack/zod-form-adapter \
  axios \
  zod \
  recharts \
  lucide-react \
  class-variance-authority \
  clsx \
  tailwind-merge \
  zustand \
  sonner

# Dev dependencies
pnpm add -D \
  tailwindcss postcss autoprefixer \
  @types/node \
  eslint @eslint/js typescript-eslint \
  eslint-plugin-react-hooks \
  eslint-plugin-react-refresh \
  @tanstack/eslint-plugin-query \
  prettier prettier-plugin-tailwindcss \
  husky lint-staged \
  vitest @testing-library/react \
  @testing-library/user-event \
  @vitejs/plugin-react

# Init Tailwind
npx tailwindcss init -p

# Init shadcn/ui (chọn: TypeScript, Tailwind, CSS variables, slate base color)
npx shadcn@latest init

# Thêm shadcn components
npx shadcn@latest add button input label badge
npx shadcn@latest add table card dialog sheet alert-dialog
npx shadcn@latest add dropdown-menu select checkbox command
npx shadcn@latest add toast sonner separator skeleton
npx shadcn@latest add avatar breadcrumb scroll-area
npx shadcn@latest add form tabs tooltip popover
```

`vite.config.ts`:

```typescript
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
      '@features': path.resolve(__dirname, './src/features'),
      '@shared': path.resolve(__dirname, './src/shared'),
    },
  },
  server: {
    port: 3000,
    host: true,
  },
})
```

`tsconfig.json`:

```json
{
  "compilerOptions": {
    "target": "ES2020",
    "lib": ["ES2020", "DOM", "DOM.Iterable"],
    "module": "ESNext",
    "moduleResolution": "bundler",
    "strict": true,
    "noUnusedLocals": true,
    "noUnusedParameters": true,
    "noFallthroughCasesInSwitch": true,
    "baseUrl": ".",
    "paths": {
      "@/*": ["./src/*"],
      "@features/*": ["./src/features/*"],
      "@shared/*": ["./src/shared/*"]
    },
    "jsx": "react-jsx"
  },
  "include": ["src"]
}
```

`components.json` (shadcn config):

```json
{
  "$schema": "https://ui.shadcn.com/schema.json",
  "style": "default",
  "rsc": false,
  "tsx": true,
  "tailwind": {
    "config": "tailwind.config.ts",
    "css": "src/index.css",
    "baseColor": "slate",
    "cssVariables": true
  },
  "aliases": {
    "components": "@/shared/components/ui",
    "utils": "@/shared/lib/utils",
    "ui": "@/shared/components/ui",
    "lib": "@/shared/lib",
    "hooks": "@/shared/hooks"
  }
}
```

---

### Bước 4 — Database Migration

```bash
# Tạo migration file
npx supabase migration new init_users_table
# → supabase/migrations/20260101000000_init_users_table.sql
```

```sql
CREATE TABLE IF NOT EXISTS public."user" (
  id          UUID        PRIMARY KEY DEFAULT gen_random_uuid(),
  auth_id     UUID        UNIQUE REFERENCES auth.users(id) ON DELETE CASCADE,
  email       TEXT        UNIQUE NOT NULL,
  role        TEXT        NOT NULL DEFAULT 'learner'
                          CHECK (role IN ('learner','content_admin','support_admin','super_admin')),
  created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at  TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  deleted_at  TIMESTAMPTZ             -- soft delete
);

CREATE TRIGGER set_updated_at
  BEFORE UPDATE ON public."user"
  FOR EACH ROW EXECUTE FUNCTION moddatetime(updated_at);

ALTER TABLE public."user" ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Admins full access"
  ON public."user"
  USING ((auth.jwt() ->> 'role') IN ('super_admin','content_admin','support_admin'));

CREATE INDEX idx_user_role       ON public."user"(role);
CREATE INDEX idx_user_deleted_at ON public."user"(deleted_at);
```

```bash
# Apply
npx supabase db push

# Reset (dev only)
npx supabase db reset
```

> Không bao giờ sửa migration đã commit. Luôn tạo migration mới.

---

### Bước 5 — API Layer

Xem chi tiết tại [Axios — HTTP Client](#6-axios--http-client).

---

### Bước 6 — Frontend

Xem chi tiết tại các section TanStack Query, Form, Router, Table và shadcn/ui.

---

### Bước 7 — Testing

```bash
# API / DB: Supabase Studio → http://localhost:54323
# Unit tests
pnpm test          # watch mode
pnpm test:run      # CI
pnpm test:coverage
```

---

## 5. Database Schema

### Nhóm: User & Profile

| Table | Columns chính |
|---|---|
| `user` | id, auth_id, email, role, created_at, deleted_at |
| `profile` | id, user_id, username, avatar_url, coin, xp, level |
| `profile_status` | profile_id, status (active/banned/suspended), reason |
| `profile_coin_ledger` | id, profile_id, delta, reason, created_at |
| `profile_experience` | profile_id, xp_total, level, updated_at |
| `profile_reward_log` | id, profile_id, reward_type, amount, source |
| `otp` | id, user_id, code, expires_at, used_at |

### Nhóm: Learning Content

| Table | Columns chính |
|---|---|
| `learning_path` | id, title, description, target_level_min/max, thumbnail_url |
| `topic` | id, path_id, title, icon_url, word_count, grammar_count, tags |
| `unit` | id, topic_id, unit_name, display_order |
| `unit_content` | id, unit_id, content_type, content_ref_id, display_order, is_required |
| `vocabulary` | id, word, level, phonetic, meaning, part_of_speech, audio_url, image_url |
| `vocabulary_topic_map` | vocabulary_id, topic_id |
| `vocabulary_unit_map` | vocabulary_id, unit_id |
| `grammar` | id, title, level, formula, explanation, example, usage_tips |
| `profile_learning_progress` | profile_id, unit_id, status, score, attempts |
| `profile_vocabulary_progress` | profile_id, vocabulary_id, learned_at, review_count |
| `profile_grammar_progress` | profile_id, grammar_id, learned_at, review_count |

### Nhóm: Gamification

| Table | Columns chính |
|---|---|
| `game` | id, title, game_url, difficulty, is_premium, rating_average |
| `game_category` | id, title, logo_url, signature_color |
| `game_session` | id, profile_id, game_id, score, status, started_at, ended_at |
| `achievement` | id, title, description, icon_url, is_active |
| `achievement_level` | id, achievement_id, level, xp_reward, coin_reward |
| `task` | id, title, task_type (daily/weekly), condition_type, condition_value, reset_type |
| `profile_task_progress` | profile_id, task_id, period_key, progress, status |
| `leaderboard` | id, title, type (xp/coin), start_at, end_at |
| `leaderboard_entry` | leaderboard_id, profile_id, score, rank |
| `item` | id, title, coin_price, rarity, image_url, item_type |

### Nhóm: Subscription & Payment

| Table | Columns chính |
|---|---|
| `subscription_plan` | id, codename, title, tier, price, billing_cycle, duration_days |
| `app_feature` | id, codename, feature_type, consumable |
| `plan_feature_access` | plan_id, feature_id, access_type |
| `payment_transaction` | id, profile_id, plan_id, amount, status, provider |
| `profile_subscription` | id, profile_id, plan_id, status, current_period_end |

### Nhóm: Notification, Feedback & Onboarding

| Table | Columns chính |
|---|---|
| `notification_template` | id, codename, title_template, content_template, type |
| `notification` | id, template_id, title, content, scheduled_at |
| `profile_notification` | id, profile_id, notification_id, is_read, channel |
| `feedback` | id, profile_id, type, title, content, status, upvote_count |
| `feedback_vote` | feedback_id, profile_id, vote_type |
| `feedback_comment` | id, feedback_id, profile_id, content |
| `onboarding_question` | id, question_text, display_order |
| `onboarding_answer` | id, question_id, answer_text, value |
| `onboarding_response` | id, profile_id, question_id, answer_id |

---

## 6. Axios — HTTP Client

### Instance singleton (`src/shared/lib/axios.ts`)

```typescript
import axios, { type AxiosError, type InternalAxiosRequestConfig } from 'axios'
import { supabase } from './supabase'

export const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
  timeout: 15_000,
  headers: {
    'Content-Type': 'application/json',
    'apikey': import.meta.env.VITE_SUPABASE_ANON_KEY,
  },
})

// Request interceptor: đính kèm JWT token
apiClient.interceptors.request.use(
  async (config: InternalAxiosRequestConfig) => {
    const { data } = await supabase.auth.getSession()
    const token = data.session?.access_token
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  },
  (error) => Promise.reject(error)
)

// Response interceptor: normalize errors
apiClient.interceptors.response.use(
  (response) => response,
  async (error: AxiosError) => {
    const status = error.response?.status

    if (status === 401) {
      await supabase.auth.signOut()
      window.location.href = '/login'
    }

    const message =
      (error.response?.data as any)?.message ??
      error.message ??
      'Đã xảy ra lỗi không mong muốn'

    return Promise.reject(new Error(message))
  }
)
```

### API function pattern (`src/features/users/api/users.api.ts`)

```typescript
import { apiClient } from '@shared/lib/axios'
import type {
  User,
  UserListResponse,
  UserFilters,
  CreateUserDto,
  UpdateUserDto,
} from '../types/user.types'

// API functions thuần — KHÔNG chứa hooks hay state
export const usersApi = {
  getList: async (filters: UserFilters): Promise<UserListResponse> => {
    const params = new URLSearchParams({
      select:     '*,profile(*)',
      deleted_at: 'is.null',
      limit:      String(filters.limit),
      offset:     String(filters.offset),
      order:      'created_at.desc',
    })
    if (filters.search) params.set('email', `ilike.*${filters.search}*`)
    if (filters.role)   params.set('role',  `eq.${filters.role}`)

    const { data, headers } = await apiClient.get<User[]>('/user', {
      params,
      headers: { Prefer: 'count=exact' },
    })
    const total = parseInt(headers['content-range']?.split('/')?.[1] ?? '0', 10)
    return { data, total }
  },

  getById: async (id: string): Promise<User> => {
    const { data } = await apiClient.get<User[]>('/user', {
      params: { id: `eq.${id}`, select: '*,profile(*)' },
    })
    if (!data[0]) throw new Error('Không tìm thấy người dùng')
    return data[0]
  },

  create: async (dto: CreateUserDto): Promise<User> => {
    const { data } = await apiClient.post<User[]>('/user', dto, {
      headers: { Prefer: 'return=representation' },
    })
    return data[0]
  },

  update: async (id: string, dto: UpdateUserDto): Promise<User> => {
    const { data } = await apiClient.patch<User[]>(
      '/user',
      { ...dto, updated_at: new Date().toISOString() },
      {
        params:  { id: `eq.${id}` },
        headers: { Prefer: 'return=representation' },
      }
    )
    return data[0]
  },

  softDelete: async (id: string): Promise<void> => {
    await apiClient.patch(
      '/user',
      { deleted_at: new Date().toISOString() },
      { params: { id: `eq.${id}` } }
    )
  },
}
```

---

## 7. TanStack Query — Server State

### QueryClient config (`src/shared/lib/queryClient.ts`)

```typescript
import { QueryClient } from '@tanstack/react-query'

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime:            1000 * 60 * 5,   // 5 phút
      gcTime:               1000 * 60 * 30,  // 30 phút
      retry: (failureCount, error: any) => {
        if (error?.status >= 400 && error?.status < 500) return false
        return failureCount < 2
      },
      refetchOnWindowFocus: false,
    },
    mutations: {
      onError: (error) => console.error('[Mutation Error]', error),
    },
  },
})
```

### Query Key Factory — BẮT BUỘC

```typescript
// src/features/users/hooks/userKeys.ts
import type { UserFilters } from '../types/user.types'

export const userKeys = {
  all:     ['users']                              as const,
  lists:   () => [...userKeys.all, 'list']        as const,
  list:    (f: UserFilters) =>
             [...userKeys.lists(), f]             as const,
  details: () => [...userKeys.all, 'detail']      as const,
  detail:  (id: string) =>
             [...userKeys.details(), id]          as const,
  stats:   () => [...userKeys.all, 'stats']       as const,
}
```

### useQuery hooks

```typescript
// src/features/users/hooks/useUsers.ts
import { useQuery, keepPreviousData } from '@tanstack/react-query'
import { usersApi } from '../api/users.api'
import { userKeys } from './userKeys'
import type { UserFilters } from '../types/user.types'

export function useUsers(filters: UserFilters) {
  return useQuery({
    queryKey:        userKeys.list(filters),
    queryFn:         () => usersApi.getList(filters),
    placeholderData: keepPreviousData,
  })
}

export function useUser(id: string) {
  return useQuery({
    queryKey: userKeys.detail(id),
    queryFn:  () => usersApi.getById(id),
    enabled:  !!id,
  })
}
```

### useMutation hooks

```typescript
// src/features/users/hooks/useCreateUser.ts
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { toast } from 'sonner'
import { usersApi } from '../api/users.api'
import { userKeys } from './userKeys'
import type { CreateUserDto, UpdateUserDto } from '../types/user.types'

export function useCreateUser() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (dto: CreateUserDto) => usersApi.create(dto),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: userKeys.lists() })
      toast.success('Tạo tài khoản thành công')
    },
    onError: (err: Error) => toast.error(err.message),
  })
}

export function useUpdateUser() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: ({ id, dto }: { id: string; dto: UpdateUserDto }) =>
      usersApi.update(id, dto),
    onSuccess: (_, { id }) => {
      qc.invalidateQueries({ queryKey: userKeys.detail(id) })
      qc.invalidateQueries({ queryKey: userKeys.lists() })
      toast.success('Cập nhật thành công')
    },
    onError: (err: Error) => toast.error(err.message),
  })
}

export function useSoftDeleteUser() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (id: string) => usersApi.softDelete(id),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: userKeys.lists() })
      toast.success('Đã xóa tài khoản')
    },
    onError: (err: Error) => toast.error(err.message),
  })
}
```

### Rules bắt buộc

```
LUÔN dùng Query Key Factory — không hardcode key strings
LUÔN invalidateQueries sau mutation thành công
LUÔN xử lý onError với toast
LUÔN dùng enabled: !!id khi query phụ thuộc vào param dynamic
LUÔN dùng keepPreviousData cho list queries

KHÔNG fetch data trong useEffect
KHÔNG dùng useState để cache server data
KHÔNG gọi API trực tiếp trong JSX
```

---

## 8. TanStack Form + Zod — Forms & Validation

### Zod Schema (`src/features/users/schemas/user.schema.ts`)

```typescript
import { z } from 'zod'

export const createUserSchema = z.object({
  email: z
    .string()
    .min(1, 'Email không được để trống')
    .email('Email không hợp lệ'),
  password: z
    .string()
    .min(8, 'Mật khẩu tối thiểu 8 ký tự')
    .regex(/[A-Z]/, 'Phải có ít nhất 1 chữ hoa')
    .regex(/[0-9]/, 'Phải có ít nhất 1 số'),
  role: z.enum(
    ['learner', 'content_admin', 'support_admin', 'super_admin'],
    { required_error: 'Vui lòng chọn vai trò' }
  ),
})

export const updateUserSchema = createUserSchema
  .omit({ email: true, password: true })
  .partial()

// Infer types từ schema — KHÔNG tự định nghĩa lại
export type CreateUserDto = z.infer<typeof createUserSchema>
export type UpdateUserDto = z.infer<typeof updateUserSchema>
```

### TanStack Form component (`src/features/users/components/UserForm.tsx`)

```typescript
import { useForm } from '@tanstack/react-form'
import { zodValidator } from '@tanstack/zod-form-adapter'
import { Button } from '@shared/components/ui/button'
import { Input } from '@shared/components/ui/input'
import { Label } from '@shared/components/ui/label'
import {
  Select, SelectContent, SelectItem,
  SelectTrigger, SelectValue,
} from '@shared/components/ui/select'
import { createUserSchema, type CreateUserDto } from '../schemas/user.schema'
import { useCreateUser } from '../hooks/useCreateUser'

interface UserFormProps {
  onSuccess: () => void
}

export function UserForm({ onSuccess }: UserFormProps) {
  const createUser = useCreateUser()

  const form = useForm({
    defaultValues: {
      email:    '',
      password: '',
      role:     'learner' as CreateUserDto['role'],
    },
    validatorAdapter: zodValidator(),
    validators: { onChange: createUserSchema },
    onSubmit: async ({ value }) => {
      await createUser.mutateAsync(value)
      onSuccess()
    },
  })

  return (
    <form
      onSubmit={(e) => { e.preventDefault(); form.handleSubmit() }}
      className="space-y-4"
    >
      <form.Field name="email">
        {(field) => (
          <div className="space-y-1.5">
            <Label htmlFor={field.name}>Email</Label>
            <Input
              id={field.name}
              type="email"
              value={field.state.value}
              onChange={(e) => field.handleChange(e.target.value)}
              onBlur={field.handleBlur}
              placeholder="user@tinytalk.vn"
            />
            {field.state.meta.errors.map((err, i) => (
              <p key={i} className="text-sm text-destructive">{err}</p>
            ))}
          </div>
        )}
      </form.Field>

      <form.Field name="password">
        {(field) => (
          <div className="space-y-1.5">
            <Label htmlFor={field.name}>Mật khẩu</Label>
            <Input
              id={field.name}
              type="password"
              value={field.state.value}
              onChange={(e) => field.handleChange(e.target.value)}
              onBlur={field.handleBlur}
            />
            {field.state.meta.errors.map((err, i) => (
              <p key={i} className="text-sm text-destructive">{err}</p>
            ))}
          </div>
        )}
      </form.Field>

      <form.Field name="role">
        {(field) => (
          <div className="space-y-1.5">
            <Label>Vai trò</Label>
            <Select
              value={field.state.value}
              onValueChange={(v) => field.handleChange(v as CreateUserDto['role'])}
            >
              <SelectTrigger>
                <SelectValue placeholder="Chọn vai trò" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="learner">Người học</SelectItem>
                <SelectItem value="content_admin">Quản trị nội dung</SelectItem>
                <SelectItem value="support_admin">Hỗ trợ</SelectItem>
                <SelectItem value="super_admin">Super Admin</SelectItem>
              </SelectContent>
            </Select>
          </div>
        )}
      </form.Field>

      <form.Subscribe selector={(s) => [s.canSubmit, s.isSubmitting]}>
        {([canSubmit, isSubmitting]) => (
          <div className="flex justify-end pt-2">
            <Button
              type="submit"
              disabled={!canSubmit || isSubmitting}
              className="min-w-28"
            >
              {isSubmitting ? 'Đang lưu...' : 'Tạo tài khoản'}
            </Button>
          </div>
        )}
      </form.Subscribe>
    </form>
  )
}
```

---

## 9. TanStack Router — Routing

### Router setup (`src/app/router.tsx`)

```typescript
import {
  createRouter, createRoute, createRootRoute,
  redirect, Outlet,
} from '@tanstack/react-router'
import { TanStackRouterDevtools } from '@tanstack/router-devtools'
import { AdminLayout }   from '@shared/components/layout/AdminLayout'
import { LoginPage }     from '@features/auth/pages/LoginPage'
import { DashboardPage } from '@features/dashboard/pages/DashboardPage'
import { UsersPage }     from '@features/users/pages/UsersPage'
import type { AuthStore } from '@features/auth/store/auth.store'

const rootRoute = createRootRoute({
  component: () => (
    <>
      <Outlet />
      <TanStackRouterDevtools />
    </>
  ),
})

const loginRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/login',
  component: LoginPage,
})

// Guard: redirect nếu chưa đăng nhập
const layoutRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/',
  component: AdminLayout,
  beforeLoad: ({ context }: { context: { auth: AuthStore } }) => {
    if (!context.auth.session) throw redirect({ to: '/login' })
  },
})

const dashboardRoute = createRoute({
  getParentRoute: () => layoutRoute,
  path: '/',
  component: DashboardPage,
})

const usersRoute = createRoute({
  getParentRoute: () => layoutRoute,
  path: '/users',
  component: UsersPage,
})

// Role guard — chỉ content_admin và super_admin
const contentRoute = createRoute({
  getParentRoute: () => layoutRoute,
  path: '/content',
  beforeLoad: ({ context }: { context: { auth: AuthStore } }) => {
    const role = context.auth.role
    if (!['super_admin', 'content_admin'].includes(role ?? '')) {
      throw redirect({ to: '/' })
    }
  },
})

const routeTree = rootRoute.addChildren([
  loginRoute,
  layoutRoute.addChildren([
    dashboardRoute,
    usersRoute,
    contentRoute,
  ]),
])

export const router = createRouter({
  routeTree,
  context: { auth: undefined! },
})

declare module '@tanstack/react-router' {
  interface Register { router: typeof router }
}
```

### Sidebar config

```typescript
// src/shared/components/layout/sidebar-items.ts
import {
  LayoutDashboard, Users, BookOpen, Gamepad2,
  Trophy, CheckSquare, BarChart3, CreditCard,
  Bell, MessageSquare, Settings,
} from 'lucide-react'

export const sidebarItems = [
  { to: '/',              label: 'Dashboard',     icon: LayoutDashboard },
  { to: '/users',         label: 'Người dùng',    icon: Users },
  {
    label: 'Nội dung học', icon: BookOpen,
    roles: ['super_admin', 'content_admin'],
    children: [
      { to: '/content/learning-paths', label: 'Lộ trình học' },
      { to: '/content/topics',         label: 'Chủ đề' },
      { to: '/content/vocabulary',     label: 'Từ vựng' },
      { to: '/content/grammar',        label: 'Ngữ pháp' },
    ],
  },
  { to: '/games',         label: 'Trò chơi',      icon: Gamepad2 },
  { to: '/achievements',  label: 'Thành tích',    icon: Trophy },
  { to: '/tasks',         label: 'Nhiệm vụ',      icon: CheckSquare },
  { to: '/leaderboard',   label: 'Bảng xếp hạng', icon: BarChart3 },
  { to: '/subscriptions', label: 'Gói cước',      icon: CreditCard,
    roles: ['super_admin'] },
  { to: '/notifications', label: 'Thông báo',     icon: Bell },
  { to: '/feedback',      label: 'Phản hồi',      icon: MessageSquare },
  { to: '/settings',      label: 'Cài đặt',       icon: Settings,
    roles: ['super_admin'] },
]
```

---

## 10. TanStack Table — Data Tables

### Reusable DataTable (`src/shared/components/ui/data-table/DataTable.tsx`)

```typescript
import {
  flexRender, getCoreRowModel, useReactTable,
  type ColumnDef, type PaginationState, type SortingState,
} from '@tanstack/react-table'
import {
  Table, TableBody, TableCell,
  TableHead, TableHeader, TableRow,
} from '@shared/components/ui/table'
import { DataTablePagination } from './DataTablePagination'
import { Skeleton } from '@shared/components/ui/skeleton'
import { cn } from '@shared/lib/utils'

interface DataTableProps<TData> {
  columns:            ColumnDef<TData>[]
  data:               TData[]
  total:              number
  pagination:         PaginationState
  onPaginationChange: (p: PaginationState) => void
  sorting?:           SortingState
  onSortingChange?:   (s: SortingState) => void
  isLoading?:         boolean
  className?:         string
}

export function DataTable<TData>({
  columns, data, total, pagination, onPaginationChange,
  sorting, onSortingChange, isLoading, className,
}: DataTableProps<TData>) {
  const table = useReactTable({
    data,
    columns,
    pageCount:   Math.ceil(total / pagination.pageSize),
    state:       { pagination, sorting },
    onPaginationChange: (updater) =>
      onPaginationChange(
        typeof updater === 'function' ? updater(pagination) : updater
      ),
    onSortingChange: (updater) => {
      if (!onSortingChange) return
      onSortingChange(
        typeof updater === 'function' ? updater(sorting ?? []) : updater
      )
    },
    manualPagination: true,
    manualSorting:    true,
    getCoreRowModel:  getCoreRowModel(),
  })

  return (
    <div className={cn('space-y-4', className)}>
      <div className="rounded-md border">
        <Table>
          <TableHeader>
            {table.getHeaderGroups().map((hg) => (
              <TableRow key={hg.id}>
                {hg.headers.map((h) => (
                  <TableHead key={h.id}>
                    {h.isPlaceholder
                      ? null
                      : flexRender(h.column.columnDef.header, h.getContext())}
                  </TableHead>
                ))}
              </TableRow>
            ))}
          </TableHeader>

          <TableBody>
            {isLoading ? (
              Array.from({ length: 5 }).map((_, i) => (
                <TableRow key={i}>
                  {columns.map((_, j) => (
                    <TableCell key={j}>
                      <Skeleton className="h-4 w-full" />
                    </TableCell>
                  ))}
                </TableRow>
              ))
            ) : table.getRowModel().rows.length === 0 ? (
              <TableRow>
                <TableCell
                  colSpan={columns.length}
                  className="h-32 text-center text-muted-foreground"
                >
                  Không có dữ liệu
                </TableCell>
              </TableRow>
            ) : (
              table.getRowModel().rows.map((row) => (
                <TableRow key={row.id}>
                  {row.getVisibleCells().map((cell) => (
                    <TableCell key={cell.id}>
                      {flexRender(cell.column.columnDef.cell, cell.getContext())}
                    </TableCell>
                  ))}
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>

      <DataTablePagination table={table} total={total} />
    </div>
  )
}
```

### Column definitions example (`src/features/users/components/UsersTable.tsx`)

```typescript
import { type ColumnDef, type PaginationState } from '@tanstack/react-table'
import { Badge } from '@shared/components/ui/badge'
import { Button } from '@shared/components/ui/button'
import {
  DropdownMenu, DropdownMenuContent,
  DropdownMenuItem, DropdownMenuTrigger,
} from '@shared/components/ui/dropdown-menu'
import { DataTable } from '@shared/components/ui/data-table/DataTable'
import { ConfirmDialog } from '@shared/components/ui/ConfirmDialog'
import { useUsers } from '../hooks/useUsers'
import { useSoftDeleteUser } from '../hooks/useDeleteUser'
import { formatDate } from '@shared/utils/format'
import { MoreHorizontal, Pencil, Trash2 } from 'lucide-react'
import type { User, UserFilters } from '../types/user.types'

const roleVariant = {
  super_admin:   'destructive',
  content_admin: 'default',
  support_admin: 'secondary',
  learner:       'outline',
} as const

interface UsersTableProps {
  filters:         UserFilters
  onFiltersChange: (f: UserFilters) => void
  onEdit:          (id: string) => void
}

export function UsersTable({ filters, onFiltersChange, onEdit }: UsersTableProps) {
  const { data, isLoading } = useUsers(filters)
  const softDelete = useSoftDeleteUser()

  const pagination: PaginationState = {
    pageIndex: Math.floor(filters.offset / filters.limit),
    pageSize:  filters.limit,
  }

  const columns: ColumnDef<User>[] = [
    {
      accessorKey: 'email',
      header: 'Email',
    },
    {
      accessorKey: 'role',
      header: 'Vai trò',
      cell: ({ row }) => (
        <Badge variant={roleVariant[row.original.role]}>
          {row.original.role}
        </Badge>
      ),
    },
    {
      accessorKey: 'created_at',
      header: 'Ngày tạo',
      cell: ({ row }) => formatDate(row.original.created_at),
    },
    {
      id: 'actions',
      cell: ({ row }) => (
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="icon">
              <MoreHorizontal className="h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem onClick={() => onEdit(row.original.id)}>
              <Pencil className="mr-2 h-4 w-4" /> Chỉnh sửa
            </DropdownMenuItem>
            <ConfirmDialog
              title="Xóa tài khoản?"
              description="Tài khoản sẽ bị xóa mềm. Có thể khôi phục sau."
              onConfirm={() => softDelete.mutate(row.original.id)}
            >
              <DropdownMenuItem
                className="text-destructive focus:text-destructive"
                onSelect={(e) => e.preventDefault()}
              >
                <Trash2 className="mr-2 h-4 w-4" /> Xóa
              </DropdownMenuItem>
            </ConfirmDialog>
          </DropdownMenuContent>
        </DropdownMenu>
      ),
    },
  ]

  return (
    <DataTable
      columns={columns}
      data={data?.data ?? []}
      total={data?.total ?? 0}
      pagination={pagination}
      onPaginationChange={(p) =>
        onFiltersChange({
          ...filters,
          offset: p.pageIndex * p.pageSize,
          limit:  p.pageSize,
        })
      }
      isLoading={isLoading}
    />
  )
}
```

---

## 11. shadcn/ui + Tailwind CSS — UI

### Utility function (`src/shared/lib/utils.ts`)

```typescript
import { type ClassValue, clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

// LUÔN dùng cn() để merge Tailwind classes
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}
```

### PageHeader component

```typescript
// src/shared/components/ui/PageHeader.tsx
import { cn } from '@shared/lib/utils'
import type { ReactNode } from 'react'

interface PageHeaderProps {
  title:      string
  subtitle?:  string
  actions?:   ReactNode
  className?: string
}

export function PageHeader({ title, subtitle, actions, className }: PageHeaderProps) {
  return (
    <div className={cn('flex items-start justify-between mb-6', className)}>
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">{title}</h1>
        {subtitle && (
          <p className="text-sm text-muted-foreground mt-1">{subtitle}</p>
        )}
      </div>
      {actions && (
        <div className="flex items-center gap-2">{actions}</div>
      )}
    </div>
  )
}
```

### ConfirmDialog component

```typescript
// src/shared/components/ui/ConfirmDialog.tsx
import {
  AlertDialog, AlertDialogAction, AlertDialogCancel,
  AlertDialogContent, AlertDialogDescription,
  AlertDialogFooter, AlertDialogHeader,
  AlertDialogTitle, AlertDialogTrigger,
} from '@shared/components/ui/alert-dialog'
import type { ReactNode } from 'react'

interface ConfirmDialogProps {
  title:       string
  description: string
  onConfirm:   () => void
  children:    ReactNode
  loading?:    boolean
}

export function ConfirmDialog({
  title, description, onConfirm, children, loading,
}: ConfirmDialogProps) {
  return (
    <AlertDialog>
      <AlertDialogTrigger asChild>{children}</AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>{title}</AlertDialogTitle>
          <AlertDialogDescription>{description}</AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Hủy</AlertDialogCancel>
          <AlertDialogAction
            onClick={onConfirm}
            disabled={loading}
            className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
          >
            {loading ? 'Đang xử lý...' : 'Xác nhận'}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
}
```

### Tailwind rules

```
LUÔN dùng cn() khi merge nhiều className
LUÔN dùng CSS variables của shadcn: bg-background, text-foreground, border, ...
LUÔN responsive: mobile-first (sm: md: lg: xl:)

KHÔNG dùng inline style trừ giá trị dynamic (width pixel từ JS)
KHÔNG hardcode màu hex/rgb — dùng Tailwind tokens
KHÔNG dùng !important
KHÔNG tạo CSS class tùy ý — chỉ @layer nếu thực sự cần
```

---

## 12. Auth & Permission

### Auth Store (Zustand)

```typescript
// src/features/auth/store/auth.store.ts
import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { Session } from '@supabase/supabase-js'

type Role = 'super_admin' | 'content_admin' | 'support_admin' | null

export interface AuthStore {
  session:    Session | null
  role:       Role
  setSession: (session: Session | null, role: Role) => void
  clear:      () => void
}

export const useAuthStore = create<AuthStore>()(
  persist(
    (set) => ({
      session:    null,
      role:       null,
      setSession: (session, role) => set({ session, role }),
      clear:      () => set({ session: null, role: null }),
    }),
    { name: 'tinytalk-admin-auth' }
  )
)
```

### Permission hook

```typescript
// src/features/auth/hooks/usePermission.ts
import { useAuthStore } from '../store/auth.store'

type Permission =
  | 'manage_users'
  | 'manage_content'
  | 'manage_subscriptions'
  | 'manage_system'

const rolePermissions: Record<string, Permission[]> = {
  super_admin:   ['manage_users', 'manage_content', 'manage_subscriptions', 'manage_system'],
  content_admin: ['manage_content'],
  support_admin: ['manage_users'],
}

export function usePermission(permission: Permission): boolean {
  const role = useAuthStore((s) => s.role)
  if (!role) return false
  return rolePermissions[role]?.includes(permission) ?? false
}

// Dùng trong component:
// const canEdit = usePermission('manage_content')
// {canEdit && <Button>Tạo bài học</Button>}
```

---

## 13. Docker

### `Dockerfile`

```dockerfile
# Stage 1: Build
FROM node:20-alpine AS builder

RUN corepack enable && corepack prepare pnpm@latest --activate

WORKDIR /app
COPY package.json pnpm-lock.yaml ./
RUN pnpm install --frozen-lockfile

COPY . .
RUN pnpm build

# Stage 2: Serve
FROM nginx:alpine AS runner

COPY --from=builder /app/dist /usr/share/nginx/html
COPY .docker/nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
```

### `.docker/nginx.conf`

```nginx
server {
    listen 80;
    server_name _;
    root /usr/share/nginx/html;
    index index.html;

    # SPA fallback — TanStack Router cần điều này
    location / {
        try_files $uri $uri/ /index.html;
    }

    # Cache static assets
    location ~* \.(js|css|png|jpg|jpeg|gif|ico|svg|woff2)$ {
        expires 1y;
        add_header Cache-Control "public, immutable";
    }

    gzip on;
    gzip_types text/plain text/css application/json
               application/javascript text/xml application/xml
               text/javascript;
}
```

### `docker-compose.yml`

```yaml
version: '3.9'

services:
  admin-web:
    build:
      context: .
      dockerfile: Dockerfile
    container_name: tinytalk-admin
    ports:
      - '3000:80'
    env_file:
      - .env.local
    restart: unless-stopped

  # Local Supabase — dev only
  supabase-db:
    image: supabase/postgres:15.1.0.117
    container_name: tinytalk-db
    ports:
      - '54322:5432'
    environment:
      POSTGRES_PASSWORD: ${POSTGRES_PASSWORD:-postgres}
      POSTGRES_DB: postgres
    volumes:
      - supabase-data:/var/lib/postgresql/data
    restart: unless-stopped

volumes:
  supabase-data:
```

```bash
# Dev với Docker
docker compose up -d

# Production build
docker build -t tinytalk-admin:latest .
docker run -p 3000:80 --env-file .env.local tinytalk-admin:latest
```

---

## 14. ESLint & Code Quality

### `eslint.config.js` (flat config — ESLint 9)

```javascript
import js from '@eslint/js'
import tseslint from 'typescript-eslint'
import reactHooks from 'eslint-plugin-react-hooks'
import reactRefresh from 'eslint-plugin-react-refresh'
import queryPlugin from '@tanstack/eslint-plugin-query'

export default tseslint.config(
  { ignores: ['dist', 'node_modules'] },
  js.configs.recommended,
  ...tseslint.configs.recommended,
  {
    plugins: { 'react-hooks': reactHooks },
    rules: { ...reactHooks.configs.recommended.rules },
  },
  {
    plugins: { 'react-refresh': reactRefresh },
    rules: {
      'react-refresh/only-export-components': [
        'warn', { allowConstantExport: true },
      ],
    },
  },
  {
    plugins: { '@tanstack/query': queryPlugin },
    rules: { ...queryPlugin.configs.recommended.rules },
  },
  {
    rules: {
      '@typescript-eslint/no-explicit-any':           'error',
      '@typescript-eslint/no-unused-vars':            ['error', { argsIgnorePattern: '^_' }],
      '@typescript-eslint/consistent-type-imports':   ['error', { prefer: 'type-imports' }],
      'no-console':                                   ['warn', { allow: ['error', 'warn'] }],
    },
  }
)
```

### `.prettierrc`

```json
{
  "semi": false,
  "singleQuote": true,
  "tabWidth": 2,
  "trailingComma": "es5",
  "printWidth": 100,
  "plugins": ["prettier-plugin-tailwindcss"]
}
```

### Husky + lint-staged

```bash
pnpm exec husky init
```

`.husky/pre-commit`:

```bash
pnpm lint-staged
```

`package.json`:

```json
{
  "lint-staged": {
    "*.{ts,tsx}": ["eslint --fix", "prettier --write"],
    "*.{json,md,css}": ["prettier --write"]
  }
}
```

---

## 15. Coding Standards

### Naming conventions

```
Folders / Files:   kebab-case          → users-table.tsx, use-users.ts
Components:        PascalCase          → UsersTable, UserSheet
Hooks:             camelCase + use     → useUsers, useCreateUser
API modules:       camelCase + Api     → usersApi, authApi
Query Key files:   camelCase + Keys    → userKeys, gameKeys
Zod schemas:       camelCase + Schema  → createUserSchema, loginSchema
Types/Interfaces:  PascalCase          → User, CreateUserDto, ApiError
Constants:         UPPER_SNAKE_CASE    → MAX_PAGE_SIZE, DEFAULT_LIMIT
```

### TypeScript

```typescript
// Types-first: định nghĩa type TRƯỚC khi implement
interface User {
  id:         string
  email:      string
  role:       'learner' | 'content_admin' | 'support_admin' | 'super_admin'
  created_at: string
  deleted_at: string | null
}

// Infer từ Zod — KHÔNG định nghĩa lại
export type CreateUserDto = z.infer<typeof createUserSchema>

// Generic cho common patterns
interface PaginatedResponse<T> {
  data:  T[]
  total: number
}

// Import types rõ ràng
import type { User } from '../types/user.types'

// KHÔNG dùng any
// KHÔNG dùng as Type bừa bãi
// KHÔNG ignore TypeScript errors với @ts-ignore
```

### Import order

```typescript
// 1. React
import { useState, useCallback, type ReactNode } from 'react'

// 2. Third-party (alphabetical)
import { useQuery } from '@tanstack/react-query'
import { z } from 'zod'

// 3. Shared (alias @shared)
import { cn } from '@shared/lib/utils'
import { DataTable } from '@shared/components/ui/data-table/DataTable'

// 4. Feature (relative)
import { usersApi } from '../api/users.api'
import { userKeys } from '../hooks/userKeys'

// 5. Types (luôn dùng import type)
import type { User, UserFilters } from '../types/user.types'
```

---

## 16. Testing

### Vitest config

```typescript
/// <reference types="vitest" />
import { defineConfig } from 'vite'

export default defineConfig({
  test: {
    environment: 'jsdom',
    globals:     true,
    setupFiles:  ['./src/test/setup.ts'],
    coverage: {
      provider: 'v8',
      reporter: ['text', 'html'],
      exclude:  ['node_modules/', 'src/test/'],
    },
  },
})
```

### Test hook

```typescript
// src/features/users/hooks/useUsers.test.ts
import { renderHook, waitFor } from '@testing-library/react'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { describe, it, expect, vi, beforeEach } from 'vitest'
import { useUsers } from './useUsers'
import { usersApi } from '../api/users.api'

vi.mock('../api/users.api')

const createWrapper = () => {
  const qc = new QueryClient({ defaultOptions: { queries: { retry: false } } })
  return ({ children }: { children: React.ReactNode }) => (
    <QueryClientProvider client={qc}>{children}</QueryClientProvider>
  )
}

describe('useUsers', () => {
  beforeEach(() => vi.clearAllMocks())

  it('fetches user list', async () => {
    vi.mocked(usersApi.getList).mockResolvedValue({
      data:  [{ id: '1', email: 'test@tinytalk.vn', role: 'learner' } as any],
      total: 1,
    })

    const { result } = renderHook(
      () => useUsers({ limit: 20, offset: 0 }),
      { wrapper: createWrapper() }
    )

    await waitFor(() => expect(result.current.isSuccess).toBe(true))
    expect(result.current.data?.total).toBe(1)
  })
})
```

---

## 17. Admin Modules & Roadmap

### Phase 1 — Core

| Module | Components | Status |
|---|---|---|
| Auth | LoginForm, ForgotPasswordForm | 🔲 |
| Layout | AdminLayout, Sidebar, Header, Breadcrumb | 🔲 |
| Dashboard | StatsCard, UserGrowthChart, ActivityFeed | 🔲 |
| User Management | UsersTable, UserSheet, UserForm | 🔲 |

### Phase 2 — Content

| Module | Components | Status |
|---|---|---|
| Learning Path | PathTable, PathForm, PathTreeView | 🔲 |
| Topic & Unit | TopicTable, UnitForm, UnitContentList | 🔲 |
| Vocabulary | VocabTable, VocabForm, BulkImportDialog | 🔲 |
| Grammar | GrammarTable, GrammarForm, LevelFilter | 🔲 |

### Phase 3 — Gamification

| Module | Components | Status |
|---|---|---|
| Games | GameTable, GameForm, SessionHistory | 🔲 |
| Achievements | AchievementTable, LevelManager, EventMapping | 🔲 |
| Tasks | TaskTable, TaskForm, ProgressStats | 🔲 |
| Leaderboard | LeaderboardView, ResetDialog | 🔲 |

### Phase 4 — Business

| Module | Components | Status |
|---|---|---|
| Subscription | PlanTable, FeatureAccess, TransactionHistory | 🔲 |
| Notifications | TemplateTable, BroadcastForm, ScheduleDialog | 🔲 |
| Feedback | FeedbackTable, ReplySheet, ModerationActions | 🔲 |
| Onboarding | QuestionTable, ResponseAnalytics | 🔲 |

---

## ⚡ Quick Commands

```bash
# Development
pnpm dev                 # Start dev server :3000
pnpm build               # Production build
pnpm preview             # Preview production build

# Code quality
pnpm lint                # ESLint check
pnpm lint:fix            # ESLint auto-fix
pnpm format              # Prettier format all files

# Testing
pnpm test                # Vitest watch mode
pnpm test:run            # CI — run once
pnpm test:coverage       # Coverage report

# Supabase
pnpm supabase:start      # Start local Supabase
pnpm supabase:stop       # Stop local Supabase
pnpm supabase:types      # Generate TS types từ schema
pnpm supabase:migrate    # Apply pending migrations

# Docker
pnpm docker:build        # Build image
pnpm docker:up           # docker compose up -d
pnpm docker:down         # docker compose down
pnpm docker:logs         # Follow logs
```

`package.json` scripts:

```json
{
  "scripts": {
    "dev":              "vite",
    "build":            "tsc && vite build",
    "preview":          "vite preview",
    "lint":             "eslint src",
    "lint:fix":         "eslint src --fix",
    "format":           "prettier --write src",
    "test":             "vitest",
    "test:run":         "vitest run",
    "test:coverage":    "vitest run --coverage",
    "supabase:start":   "supabase start",
    "supabase:stop":    "supabase stop",
    "supabase:types":   "supabase gen types typescript --project-id $SUPABASE_PROJECT_ID > src/shared/types/supabase.types.ts",
    "supabase:migrate": "supabase db push",
    "docker:build":     "docker build -t tinytalk-admin .",
    "docker:up":        "docker compose up -d",
    "docker:down":      "docker compose down",
    "docker:logs":      "docker compose logs -f admin-web"
  }
}
```

---

> **5 nguyên tắc vàng:**
>
> 1. **Types trước** — Zod schema và TypeScript types trước khi code bất cứ thứ gì
> 2. **API layer độc lập** — không bao giờ gọi Axios trực tiếp trong component
> 3. **TanStack Query là nguồn sự thật** — không dùng useState cho server data
> 4. **Feature-based** — mỗi module là thế giới độc lập, không cross-import ngang hàng
> 5. **shadcn first** — dùng component có sẵn trước, custom chỉ khi thực sự cần