import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import {
    CarFront,
    Wallet,
    CircleCheck,
    ChartNoAxesCombined,
    Bell,
    Plus,
    RefreshCw,
    ShieldCheck,
} from "lucide-react";

import {
    getDashboardStats,
    getExpiryReminders,
} from "../api/dashboardApi";

import { getVehicles } from "../api/vehicleApi";
import StatCard from "../components/StatCard";
import ReminderCard from "../components/ReminderCard";

import {
    formatCurrency,
    getErrorMessage,
} from "../utils/formatters";

export default function Dashboard() {

    const [stats, setStats] = useState(null);
    const [reminders, setReminders] = useState([]);
    const [vehicles, setVehicles] = useState([]);

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const loadDashboard = async () => {
        try {
            setLoading(true);
            setError("");

            const [statsRes, remindersRes, vehiclesRes] =
                await Promise.all([
                    getDashboardStats(),
                    getExpiryReminders(),
                    getVehicles(),
                ]);

            setStats(statsRes.data);
            setReminders(remindersRes.data);
            setVehicles(vehiclesRes.data);

        } catch (err) {
            setError(getErrorMessage(err));
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadDashboard();
    }, []);

    const distribution = [
        {
            label: "Available",
            status: "AVAILABLE",
            color: "bg-green-500",
        },
        {
            label: "Reserved",
            status: "RESERVED",
            color: "bg-amber-500",
        },
        {
            label: "Maintenance",
            status: "UNDER_MAINTENANCE",
            color: "bg-blue-500",
        },
        {
            label: "Sold",
            status: "SOLD",
            color: "bg-slate-400",
        },
    ].map((item) => ({
        ...item,
        count: vehicles.filter(
            (vehicle) => vehicle.status === item.status
        ).length,
    }));

    return (
        <div className="space-y-7">

            {/* Page Header */}
            <div className="flex flex-wrap justify-between
                            items-center gap-4">

                <div>
                    <h1 className="text-3xl font-bold text-slate-900">
                        Dashboard
                    </h1>

                    <p className="text-slate-500 mt-1">
                        Overview of your vehicle inventory
                    </p>
                </div>

                <div className="flex gap-3">

                    <button
                        onClick={loadDashboard}
                        disabled={loading}
                        className="p-3 bg-white border border-slate-200
                                   rounded-lg hover:bg-slate-100
                                   disabled:opacity-50"
                        title="Refresh dashboard"
                    >
                        <RefreshCw
                            size={20}
                            className={loading ? "animate-spin" : ""}
                        />
                    </button>

                    <Link
                        to="/inventory?add=true"
                        className="flex items-center gap-2 bg-blue-600
                                   text-white px-4 py-3 rounded-lg
                                   hover:bg-blue-700"
                    >
                        <Plus size={20} />
                        Add Vehicle
                    </Link>

                </div>
            </div>

            {loading ? (
                <p className="text-slate-500 py-10 text-center">
                    Loading dashboard...
                </p>
            ) : error ? (
                <div className="bg-red-50 text-red-700 p-4 rounded-lg">
                    {error}
                </div>
            ) : stats && (
                <>
                    {/* Statistics Cards */}
                    <div className="grid grid-cols-1 sm:grid-cols-2
                                    xl:grid-cols-4 gap-5">

                        <StatCard
                            title="Total Vehicles"
                            value={stats.totalVehicles}
                            icon={CarFront}
                            description="Currently owned"
                        />

                        <StatCard
                            title="Inventory Value"
                            value={formatCurrency(
                                stats.totalInventoryValue
                            )}
                            icon={Wallet}
                            description="Excluding sold vehicles"
                            color="bg-violet-50 text-violet-600"
                        />

                        <StatCard
                            title="Available Vehicles"
                            value={stats.availableVehicles}
                            icon={CircleCheck}
                            description="Ready for sale"
                            color="bg-green-50 text-green-600"
                        />

                        <StatCard
                            title="Sold Vehicles"
                            value={stats.soldVehicles}
                            icon={ChartNoAxesCombined}
                            description="Recorded sales"
                            color="bg-amber-50 text-amber-600"
                        />

                    </div>

                    {/* Status Distribution */}
                    <section className="bg-white border border-slate-200
                                        rounded-xl p-6 shadow-sm">

                        <h2 className="text-lg font-semibold mb-6">
                            Vehicle Status Distribution
                        </h2>

                        <div className="flex h-5 rounded-full
                                        overflow-hidden bg-slate-100">

                            {distribution.map((item) => (
                                <div
                                    key={item.status}
                                    className={item.color}
                                    style={{
                                        width: vehicles.length
                                            ? `${item.count /
                                                vehicles.length * 100}%`
                                            : "0%",
                                    }}
                                    title={`${item.label}: ${item.count}`}
                                />
                            ))}

                        </div>

                        <div className="grid grid-cols-2 lg:grid-cols-4
                                        gap-4 mt-6">

                            {distribution.map((item) => (
                                <div
                                    key={item.status}
                                    className="flex items-center gap-2"
                                >
                                    <span className={`w-3 h-3 rounded-full
                                                      ${item.color}`} />

                                    <span className="text-sm text-slate-500">
                                        {item.label}
                                    </span>

                                    <span className="font-semibold">
                                        {item.count}
                                    </span>
                                </div>
                            ))}

                        </div>

                    </section>

                    {/* Expiry Reminders */}
                    <section className="bg-white border border-slate-200
                                        rounded-xl p-6 shadow-sm">

                        <div className="flex items-center justify-between
                                        mb-5">

                            <div className="flex items-center gap-3">
                                <Bell size={22} />

                                <h2 className="text-lg font-semibold">
                                    Expiry Reminders
                                </h2>
                            </div>

                            <span className="text-sm text-slate-500">
                                {reminders.length} alerts
                            </span>

                        </div>

                        {reminders.length === 0 ? (
                            <div className="text-center py-10">

                                <ShieldCheck
                                    size={42}
                                    className="mx-auto text-green-500 mb-3"
                                />

                                <h3 className="font-semibold">
                                    No pending reminders
                                </h3>

                                <p className="text-sm text-slate-500 mt-1">
                                    No insurance or PUC expirations
                                    require attention.
                                </p>

                            </div>
                        ) : (
                            <div className="space-y-3">

                                {reminders.map((reminder) => (
                                    <ReminderCard
                                        key={`${reminder.vehicleId}-
                                              ${reminder.reminderType}`}
                                        reminder={reminder}
                                    />
                                ))}

                            </div>
                        )}

                    </section>
                </>
            )}

        </div>
    );
}