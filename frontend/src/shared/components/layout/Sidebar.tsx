import {
    LayoutDashboard, BarChart3, ShoppingCart, Music,
    Settings2, Calendar, Kanban, MessageSquare,
    Mail, FileText, Users, Ticket, FileSpreadsheet,
    User, ChevronRight
} from 'lucide-react'

const menuItems = [
    { icon: LayoutDashboard, label: 'Dashboard', path: '/', active: true },
    { icon: BarChart3, label: 'Analytics', path: '/analytics' },
    { icon: ShoppingCart, label: 'eCommerce', path: '/ecommerce' },
    { icon: Music, label: 'Music', path: '/music' },
    { icon: Settings2, label: 'General', path: '/general' },
]

const appItems = [
    { icon: Calendar, label: 'Calendar', path: '/calendar' },
    { icon: Kanban, label: 'Kanban', path: '/kanban' },
    { icon: MessageSquare, label: 'Chat', path: '/chat' },
    { icon: Mail, label: 'Email', path: '/email' },
    { icon: FileText, label: 'Notes', path: '/notes' },
    { icon: Users, label: 'Contacts', path: '/contacts' },
    { icon: Ticket, label: 'Tickets', path: '/tickets' },
    { icon: FileSpreadsheet, label: 'Invoice', path: '/invoice' },
    { icon: User, label: 'User Profile', path: '/profile' },
]

export function Sidebar() {
    return (
        <div className="w-64 h-screen bg-white border-r border-slate-100 flex flex-col overflow-y-auto sticky top-0">
            <div className="p-6 flex items-center gap-3">
                <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                    <span className="text-white font-bold text-xl">L</span>
                </div>
                <div>
                    <h1 className="font-bold text-slate-800 leading-tight">LexiGo</h1>
                    <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Admin</p>
                </div>
            </div>

            <div className="px-4 py-2">
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest px-4 mb-2">Dashboards</p>
                <nav className="space-y-1">
                    {menuItems.map((item) => (
                        <a
                            key={item.label}
                            href={item.path}
                            className={`w-full flex items-center gap-3 px-4 py-2 rounded-lg transition-all ${item.active
                                    ? 'bg-blue-50 text-blue-600 font-medium shadow-sm'
                                    : 'text-slate-500 hover:bg-slate-50'
                                }`}
                        >
                            <item.icon size={18} />
                            <span className="text-sm">{item.label}</span>
                        </a>
                    ))}
                </nav>
            </div>

            <div className="px-4 py-4">
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest px-4 mb-2">Apps</p>
                <nav className="space-y-1">
                    {appItems.map((item) => (
                        <a
                            key={item.label}
                            href={item.path}
                            className="w-full flex items-center justify-between px-4 py-2 rounded-lg text-slate-500 hover:bg-slate-50 transition-all"
                        >
                            <div className="flex items-center gap-3">
                                <item.icon size={18} />
                                <span className="text-sm">{item.label}</span>
                            </div>
                            {(item.label === 'Blog' || item.label === 'eCommerce') && <ChevronRight size={14} />}
                        </a>
                    ))}
                </nav>
            </div>

            <div className="mt-auto p-4 border-t border-slate-50">
                <div className="flex items-center gap-3 p-2 rounded-lg hover:bg-slate-50 cursor-pointer">
                    <div className="w-10 h-10 bg-slate-800 rounded-full flex items-center justify-center text-white font-bold text-xs">
                        JD
                    </div>
                    <div className="overflow-hidden">
                        <h4 className="text-sm font-bold text-slate-800 truncate">John Doe</h4>
                        <p className="text-[11px] text-slate-400 truncate">john@lexigo.com</p>
                    </div>
                </div>
            </div>
        </div>
    )
}
