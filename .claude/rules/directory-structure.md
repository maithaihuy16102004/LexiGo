# Directory Structure Rules

Architecture: **Feature-based** — mỗi module là một folder hoàn toàn độc lập.

## Layout
- `src/app/`: Providers, router, global config.
- `src/features/`: Các module độc lập (auth, users, content, etc.).
  - `api/`: API functions.
  - `components/`: UI components.
  - `hooks/`: Custom hooks & Query Key Factory.
  - `pages/`: Page components.
  - `schemas/`: Zod schemas.
  - `types/`: TS interfaces.
  - `index.ts`: Public API cho feature.
- `src/shared/`: Shared components (ui, layout), hooks, lib, types, utils.

## Guidelines
- Không cross-import ngang hàng giữa các features.
- Mọi logic liên quan đến một feature phải nằm trong folder của feature đó.
- Re-export các thành phần cần thiết qua `index.ts`.
