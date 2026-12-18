import { NavLink } from "react-router-dom";
import {
    CarFront,
    LayoutDashboard,
    ClipboardList,
} from "lucide-react";

export default function Sidebar() {

    const links = [
        {
            name: "Dashboard",
            path: "/",
            icon: LayoutDashboard,
        },
        {
            name: "Vehicle Inventory",
            path: "/inventory",
            icon: ClipboardList,
        },
    ];

    return (
        <aside className="w-full md:w-64 bg-slate-900 text-white
                          md:min-h-screen flex flex-col p-5">

            <div className="flex items-center gap-3 mb-10">
                <div className="bg-blue-600 p-2.5 rounded-xl">
                    <CarFront size={26} />
                </div>

                <div>
                    <h1 className="text-xl font-bold">
                        AutoSync
                    </h1>
                    <p className="text-xs text-slate-400">
                        Vehicle Management
                    </p>
                </div>
            </div>

            <p className="text-xs text-slate-500 font-semibold
                          tracking-wider mb-4">
                WORKSPACE
            </p>

            <nav className="flex flex-col gap-2">
                {links.map((link) => (
                    <NavLink
                        key={link.path}
                        to={link.path}
                        end={link.path === "/"}
                        className={({ isActive }) =>
                            `flex items-center gap-3 px-4 py-3
                             rounded-lg text-sm transition-colors
                             ${isActive
                                ? "bg-blue-600 text-white"
                                : "text-slate-300 hover:bg-slate-800"
                             }`
                        }
                    >
                        <link.icon size={20} />
                        {link.name}
                    </NavLink>
                ))}
            </nav>

            <div className="mt-auto pt-8">
                <div className="border-t border-slate-700 pt-4">
                    <p className="text-sm text-slate-300">
                        AutoSync v1.0
                    </p>
                    <p className="text-xs text-slate-500 mt-1">
                        Vehicle Inventory System
                    </p>
                </div>
            </div>

        </aside>
    );
}