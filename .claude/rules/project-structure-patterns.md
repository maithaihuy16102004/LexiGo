---
description: Tài liệu tham khảo về các mô hình cấu trúc thư mục cho dự án React
globs: src/**/*
---

# Project Structure Patterns

Tài liệu này tóm tắt 3 cấp độ cấu trúc thư mục phổ biến cho các dự án React, giúp lựa chọn mô hình phù hợp với quy mô dự án.

## 1. Cấu trúc 1: Nhóm theo loại file (File Type)
Phù hợp cho dự án **nhỏ**. Đơn giản, dễ tìm kiếm khi số lượng file ít.

```text
src/
├── assets/
├── api/
├── configs/
├── components/
│   ├── SignUpForm.tsx
│   ├── Employees.tsx
│   ├── PaymentForm.tsx
│   └── Button.tsx
├── hooks/
│   ├── usePayment.ts
│   ├── useUpdateEmployee.ts
│   ├── useEmployees.ts
│   └── useAuth.tsx
├── lib/
├── services/
├── states/
└── utils/
```

## 2. Cấu trúc 2: Nhóm theo loại file và tính năng (Type & Feature)
Phù hợp cho dự án **vừa**. Tăng thêm một cấp độ thư mục theo tính năng bên trong các folder loại file.

```text
src/
├── components/
│   ├── auth/
│   │   └── SignUpForm.tsx
│   ├── payment/
│   │   └── PaymentForm.tsx
│   ├── common/
│   │   └── Button.tsx
│   └── employees/
│       ├── EmployeeList.tsx
│       └── EmployeeSummary.tsx
├── hooks/
│   ├── auth/
│   │   └── useAuth.ts
│   ├── payment/
│   │   └── usePayment.ts
│   └── employees/
│       ├── useEmployees.ts
│       └── useUpdateEmployee.ts
└── ...
```

## 3. Cấu trúc 3: Nhóm theo tính năng/Modules (Feature-based)
Phù hợp cho dự án **lớn**, logic phức tạp. Mỗi folder là một module nghiệp vụ độc lập, chứa đầy đủ các thành phần cần thiết. **Đây là cấu trúc được ưu tiên cho dự án LexiGo.**

```text
src/
├── assets/
└── modules/ (hoặc features/)
    ├── core/
    │   ├── components/
    │   ├── design-system/
    │   │   └── Button.tsx
    │   ├── hooks/
    │   └── utils/
    ├── auth/
    │   ├── components/
    │   │   └── SignUpForm.tsx
    │   ├── hooks/
    │   │   └── useAuth.ts
    │   └── services/
    ├── payment/
    │   ├── components/
    │   │   └── PaymentForm.tsx
    │   ├── hooks/
    │   │   └── usePayment.ts
    │   └── services/
    └── employees/
        ├── components/
        │   ├── EmployeeList.tsx
        │   └── EmployeeSummary.tsx
        └── hooks/
            ├── useEmployees.ts
            └── useUpdateEmployee.ts
```

## Lời khuyên lựa chọn:
- **Dự án nhỏ**: Cấu trúc 1 là nhanh nhất.
- **Dự án phát triển**: Chuyển dần sang Cấu trúc 2 để tránh folder quá dày.
- **Dự án Enterprise/Hệ thống**: Cấu trúc 3 là bắt buộc để quản lý sự phức tạp và cho phép nhiều người làm việc song song mà không xung đột.
