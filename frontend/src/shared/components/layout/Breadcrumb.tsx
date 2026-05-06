export function Breadcrumb() {
    return (
        <nav className="flex items-center gap-2 text-sm text-slate-400 mb-4">
            <a href="/" className="hover:text-slate-800">Home</a>
            <span className="text-slate-300">/</span>
            <span className="text-slate-800 font-medium">Dashboard</span>
        </nav>
    )
}
