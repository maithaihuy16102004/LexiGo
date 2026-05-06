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

// Infer types từ schema — KHÔNG định nghĩa lại
export type CreateUserDto = z.infer<typeof createUserSchema>
export type UpdateUserDto = z.infer<typeof updateUserSchema>
