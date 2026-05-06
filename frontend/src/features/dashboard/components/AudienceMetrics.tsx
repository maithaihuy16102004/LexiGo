export function AudienceMetrics() {
    return (
        <div className="card">
            <div className="flex justify-between items-start mb-6">
                <div>
                    <h3 className="font-bold text-slate-800 text-lg">Website Audience Metrics</h3>
                    <p className="text-slate-400 text-xs">Audience to which the users belonged while on the current date range.</p>
                </div>
                <div className="flex bg-slate-50 p-1 rounded-lg">
                    <button className="px-3 py-1 text-xs font-bold bg-white shadow-sm rounded-md text-slate-800">Day</button>
                    <button className="px-3 py-1 text-xs font-bold text-slate-400">Week</button>
                    <button className="px-3 py-1 text-xs font-bold text-slate-400">Month</button>
                </div>
            </div>

            <div className="flex gap-8 mb-8 border-b border-slate-50 pb-6">
                {[
                    { label: 'Users', value: '13,956' },
                    { label: 'Bounce Rate', value: '33.50%' },
                    { label: 'Page Views', value: '83,123' },
                    { label: 'Sessions', value: '16,869' },
                ].map((item) => (
                    <div key={item.label}>
                        <p className="text-[10px] uppercase font-bold text-slate-400 tracking-wider mb-1">{item.label}</p>
                        <p className="text-xl font-bold text-slate-800">{item.value}</p>
                    </div>
                ))}
            </div>

            <div className="relative h-48 w-full">
                <div className="absolute inset-0 flex items-end gap-1">
                    {Array.from({ length: 30 }).map((_, i) => (
                        <div
                            key={i}
                            className="flex-1 bg-blue-100 rounded-t-sm"
                            style={{ height: `${Math.random() * 60 + 20}%` }}
                        >
                            <div className="w-full bg-blue-600 rounded-t-sm" style={{ height: `${Math.random() * 40}%` }}></div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}
