import { type LucideIcon } from 'lucide-react'
import { cn } from '@shared/lib/utils'

interface StatsCardProps {
    title: string
    value: string
    subValue: string
    change: number
    icon?: LucideIcon
}

export function StatsCard({ title, value, subValue, change, icon: Icon }: StatsCardProps) {
    const isPositive = change >= 0

    return (
        <div className="card flex flex-col justify-between">
            <div className="flex justify-between items-start mb-4">
                <div className={cn('p-3 rounded-xl', Icon ? 'bg-white' : 'bg-blue-50')}>
                    {Icon ? <Icon className="text-blue-600" size={24} /> : null}
                </div>
                <div className={cn(
                    'flex items-center gap-1 text-xs font-bold',
                    isPositive ? 'text-emerald-500' : 'text-rose-500'
                )}>
                    <span>{isPositive ? '↑' : '↓'}</span>
                    {Math.abs(change)}%
                </div>
            </div>

            <div>
                <p className="text-slate-400 text-sm font-medium mb-1">{title}</p>
                <h3 className="text-2xl font-bold text-slate-800">{value}</h3>
                <p className="text-slate-400 text-[11px] mt-2 font-medium">{subValue}</p>
            </div>
        </div>
    )
}
