import { LoginForm } from '../components/LoginForm'

export function LoginPage() {
    return (
        <div className="flex items-center justify-center min-h-screen bg-background">
            <div className="w-full max-w-md p-6">
                <div className="text-center mb-8">
                    <h1 className="text-3xl font-bold text-slate-800">LexiGo Admin</h1>
                    <p className="text-slate-400 mt-2">Đăng nhập để tiếp tục</p>
                </div>
                <LoginForm />
            </div>
        </div>
    )
}
