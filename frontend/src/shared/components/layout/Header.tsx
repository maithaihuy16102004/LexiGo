import { Search, Bell, Moon, Settings } from 'lucide-react'

export function Header() {
    return (
        <header className="flex justify-between items-center mb-8">
            <div className="flex items-center gap-4 text-sm text-slate-400 font-medium">
                <span>Home</span>
                <span className="text-slate-300">/</span>
                <span>Dashboard</span>
            </div>

            <div className="flex items-center gap-6">
                <div className="relative group hidden md:block">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                    <input
                        type="text"
                        placeholder="Search..."
                        className="bg-white border border-slate-100 rounded-full py-2 pl-10 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-blue-100 w-64"
                    />
                </div>

                <div className="flex items-center gap-4 text-slate-500">
                    <Moon size={20} className="cursor-pointer hover:text-slate-800" />
                    <div className="relative">
                        <Bell size={20} className="cursor-pointer hover:text-slate-800" />
                        <span className="absolute -top-1 -right-1 w-4 h-4 bg-rose-500 text-white text-[10px] flex items-center justify-center rounded-full border-2 border-white">2</span>
                    </div>
                    <Settings size={20} className="cursor-pointer hover:text-slate-800" />
                </div>

                <div className="flex items-center gap-3 pl-4 border-l border-slate-100">
                    <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 font-bold text-xs">
                        JD
                    </div>
                    <div className="hidden sm:block">
                        <h4 className="text-xs font-bold text-slate-800">John Doe</h4>
                        <p className="text-[10px] text-slate-400">Admin</p>
                    </div>
                </div>
            </div>
        </header>
    )
}
