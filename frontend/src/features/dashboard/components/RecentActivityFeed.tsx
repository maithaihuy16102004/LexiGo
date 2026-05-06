import { useRecentActivity } from '../hooks/useDashboard'
import { formatDistanceToNow } from 'date-fns'
import { vi } from 'date-fns/locale'

export function RecentActivityFeed() {
    const { data: activities, isLoading } = useRecentActivity()

    return (
        <div className="card">
            <h4 className="font-bold text-slate-800 mb-4">Hoạt động gần đây</h4>
            <div className="space-y-4">
                {isLoading ? (
                    <p className="text-sm text-muted-foreground">Đang tải...</p>
                ) : activities?.length === 0 ? (
                    <p className="text-sm text-muted-foreground">Chưa có hoạt động nào</p>
                ) : (
                    activities?.map((activity) => (
                        <div key={activity.id} className="flex items-start gap-3 pb-4 border-b border-slate-50 last:border-0">
                            <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 font-bold text-xs shrink-0">
                                {activity.email[0].toUpperCase()}
                            </div>
                            <div className="flex-1 min-w-0">
                                <p className="text-sm font-medium text-slate-800 break-words">
                                    <span className="font-bold">{activity.email}</span> {activity.eventType.toLowerCase().replace('_', ' ')}
                                </p>
                                <p className="text-[10px] text-slate-400 mt-1">
                                    {formatDistanceToNow(new Date(activity.createdAt), { addSuffix: true, locale: vi })}
                                </p>
                            </div>
                        </div>
                    ))
                )}
            </div>
        </div>
    )
}
