import { StatsCard } from '../components/StatsCard'
import { AudienceMetrics } from '../components/AudienceMetrics'
import { RecentActivityFeed } from '../components/RecentActivityFeed'
import { useDashboardStats } from '../hooks/useDashboard'
import { formatCurrency } from '@shared/utils/format'

export function DashboardPage() {
    const { data: stats, isLoading } = useDashboardStats()

    return (
        <div>
            <div className="mb-6">
                <h1 className="text-2xl font-semibold tracking-tight">Dashboard</h1>
                <p className="text-sm text-muted-foreground mt-1">Tổng quan hệ thống LexiGo</p>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                <StatsCard
                    title="Tổng người dùng"
                    value={isLoading ? '...' : stats?.totalUsers.toString()}
                    subValue="Người dùng thực tế"
                    change={stats?.growth}
                />
                <StatsCard
                    title="Doanh thu"
                    value={isLoading ? '...' : formatCurrency(stats?.totalRevenue ?? 0)}
                    subValue="Từ gói cước"
                    change={12.4}
                />
                <StatsCard
                    title="Subscription"
                    value={isLoading ? '...' : stats?.activeSubscriptions.toString()}
                    subValue="Gói đang hoạt động"
                    change={8.7}
                />
                <StatsCard
                    title="Bài học hoàn thành"
                    value={isLoading ? '...' : stats?.completedLessons.toString()}
                    subValue="Chỉ số tương tác"
                    change={stats?.growth}
                />
            </div>

            {/* Main Content */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
                <div className="lg:col-span-2">
                    <AudienceMetrics />
                </div>
                <div className="space-y-6">
                    <RecentActivityFeed />
                </div>
            </div>
        </div>
    )
}
