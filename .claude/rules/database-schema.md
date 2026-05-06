---
description: Kiến trúc Database tối ưu cho LexiGo (PostgreSQL)
globs: backend/src/Infrastructure/Data/**/*
---

# Database Schema Architecture (Optimized)

Hệ thống sử dụng PostgreSQL, quản lý theo các Module chức năng độc lập.

## 🧩 MODULE 1: USER SYSTEM
- **users**: `id (UUID PK)`, `email`, `password_hash`, `role (admin/user)`, `created_at`.
- **user_profiles**: `user_id (PK)`, `full_name`, `avatar_url`, `level (A1-C2)`, `xp`, `coin`, `streak`.

## 📚 MODULE 2: LEARNING CONTENT
- **courses**: `id (PK)`, `title`, `level`.
- **units**: `id (PK)`, `course_id (FK)`, `title`, `order_index`.
- **lessons**: `id (PK)`, `unit_id (FK)`, `type (vocab/grammar/speaking)`, `content (JSONB)`.

## 🧠 MODULE 3: VOCAB & GRAMMAR
- **vocabularies**: `id (PK)`, `word`, `meaning`, `example`, `audio_url`.
- **grammar**: `id (PK)`, `title`, `explanation`, `examples (JSONB)`.

## 📈 MODULE 4: USER PROGRESS (Unified)
- **user_progress**: `user_id (PK)`, `lesson_id (PK)`, `status (completed/learning)`, `score`, `updated_at`.

## 🎮 MODULE 5: GAMIFICATION (Event-based)
- **user_events**: `id (PK)`, `user_id`, `event_type (COMPLETE_LESSON, DAILY_LOGIN)`, `value`, `created_at`.
- **achievements**: `id (PK)`, `name`, `condition (JSONB)`.
- **user_achievements**: `user_id`, `achievement_id`, `unlocked_at`.

## 🧠 MODULE 6: AI CHATBOT
- **chat_sessions**: `id (PK)`, `user_id`, `created_at`.
- **chat_messages**: `id (PK)`, `session_id`, `role (user/ai)`, `content`, `created_at`.

## 💳 MODULE 7: PAYMENT
- **subscriptions**: `id (PK)`, `user_id`, `plan`, `start_date`, `end_date`, `status`.
- **payments**: `id (PK)`, `user_id`, `amount`, `status`, `created_at`.

## 🔔 MODULE 8: NOTIFICATION
- **notifications**: `id (PK)`, `user_id`, `title`, `content`, `is_read`, `created_at`.

---

# Tech Stack Standards (Backend)
- **Framework**: ASP.NET Core Web API 8.0+.
- **ORM**: Entity Framework Core + Npgsql.
- **Architecture**: Clean Architecture (Domain, Application, Infrastructure, WebApi).
- **Cache**: Redis (Leaderboard, Streak).
- **Realtime**: SignalR.
