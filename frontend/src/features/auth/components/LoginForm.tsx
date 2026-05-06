import { useForm } from '@tanstack/react-form'
import { zodValidator } from '@tanstack/zod-form-adapter'
import { Button } from '@shared/components/ui/button'
import { Input } from '@shared/components/ui/input'
import { Label } from '@shared/components/ui/label'
import { loginSchema, type LoginDto } from '../schemas/auth.schema'
import { useLogin } from '../hooks/useLogin'

export function LoginForm() {
    const login = useLogin()

    const form = useForm({
        defaultValues: {
            email: '',
            password: '',
        },
        validatorAdapter: zodValidator(),
        validators: { onChange: loginSchema },
        onSubmit: async ({ value }) => {
            await login.mutateAsync(value as LoginDto)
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
                            placeholder="admin@lexigo.vn"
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

            <form.Subscribe selector={(s) => [s.canSubmit, s.isSubmitting]}>
                {([canSubmit, isSubmitting]) => (
                    <Button
                        type="submit"
                        disabled={!canSubmit || isSubmitting}
                        className="w-full"
                    >
                        {isSubmitting ? 'Đang đăng nhập...' : 'Đăng nhập'}
                    </Button>
                )}
            </form.Subscribe>
        </form>
    )
}
