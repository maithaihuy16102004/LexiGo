# API & Axios Standards

## Axios Client
- Singleton instance tại `src/shared/lib/axios.ts`.
- Timeout: 15s.
- Request Interceptor: Đính kèm JWT từ Supabase session.
- Response Interceptor: Normalize lỗi, xử lý 401 (sign out).

## Implementation Pattern
- Định nghĩa API functions trong folder `api/` của mỗi feature.
- API functions phải thuần túy (không chứa hooks/state).
- Sử dụng `URLSearchParams` cho filters.
- Trả về data đã được định nghĩa type rõ ràng.

## Rules
- KHÔNG gọi Axios trực tiếp trong components.
- LUÔN xử lý lỗi tập trung qua interceptor.
- LUÔN dùng type-safe requests.
