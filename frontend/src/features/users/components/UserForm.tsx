import { useForm } from '@tanstack/react-form'
import { zodValidator } from '@tanstack/zod-form-adapter'
import { Button } from '@shared/components/ui/button'
import { Input } from '@shared/components/ui/input'
import { Label } from '@shared/components/ui/label'
import {
    Select, SelectContent, SelectItem,
    SelectTrigger, SelectValue,
} from '@shared/components/ui/select'
import { createUserSchema, updateUserSchema } from '../schemas/user.schema'
import { useCreateUser } from '../hooks/useCreateUser'
import { useUpdateUser } from '../hooks/useUpdateUser'
import type { User, CreateUserDto, UpdateUserDto } from '../types/user.types'

interface UserFormProps {
    user: User | null | Record<string, never>
    onSuccess: () => void
}

export function UserForm({ user, onSuccess }: UserFormProps) {
    const isEditing = user && 'id' in user
    const createUser = useCreateUser()
    const updateUser = useUpdateUser()

    const schema = isEditing ? updateUserSchema : createUserSchema

    const form = useForm({
        defaultValues: {
            email: user?.email ?? '',
            password: '',
            role: (user?.role ?? 'learner') as CreateUserDto['role'],
        },
        validatorAdapter: zodValidator(),
        validators: { onChange: schema },
        onSubmit: async ({ value }) => {
            if (isEditing && 'id' in user!) {
                await updateUser.mutateAsync({ id: user.id, dto: value as UpdateUserDto })
            } else {
                await createUser.mutateAsync(value as CreateUserDto)
            }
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
                            placeholder="user@lexigo.vn"
                            disabled={!!isEditing}
                        />
                        {field.state.meta.errors.map((err, i) => (
                            <p key={i} className="text-sm text-destructive">{err}</p>
                        ))}
                    </div>
                )}
            </form.Field>

            {!isEditing && (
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
            )}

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
                            {isSubmitting ? 'Đang lưu...' : 'Lưu'}
                        </Button>
                    </div>
                )}
            </form.Subscribe>
        </form>
    )
}
