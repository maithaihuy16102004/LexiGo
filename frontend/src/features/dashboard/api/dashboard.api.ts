import apiClient from '@shared/lib/axios'

export interface DashboardStats {
    totalUsers: number
    totalRevenue: number
    activeSubscriptions: number
    completedLessons: number
    growth: number
}

export interface RecentActivity {
    id: string
    email: string
    eventType: string
    value: number
    createdAt: string
}

export const dashboardApi = {
    getStats: async (): Promise<DashboardStats> => {
        const { data } = await apiClient.get<DashboardStats>('/dashboard/stats')
        return data
    },
    getRecentActivity: async (): Promise<RecentActivity[]> => {
        const { data } = await apiClient.get<RecentActivity[]>('/dashboard/recent-activity')
        return data
    }
}
