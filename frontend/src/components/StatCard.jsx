export default function StatCard({
    title,
    value,
    icon: Icon,
    description,
    color = "bg-blue-50 text-blue-600",
}) {
    return (
        <div className="bg-white border border-slate-200
                        rounded-xl p-5 shadow-sm">

            <div className="flex items-center justify-between mb-4">
                <p className="text-sm font-medium text-slate-500">
                    {title}
                </p>

                <div className={`p-3 rounded-xl ${color}`}>
                    <Icon size={22} />
                </div>
            </div>

            <h2 className="text-2xl font-bold text-slate-900
                           break-words">
                {value}
            </h2>

            <p className="text-xs text-slate-400 mt-2">
                {description}
            </p>

        </div>
    );
}