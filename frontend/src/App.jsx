import { Routes, Route, Navigate } from "react-router-dom";

import Sidebar from "./components/Sidebar";
import Dashboard from "./pages/Dashboard";
import Inventory from "./pages/Inventory";

export default function App() {
    return (
        <div className="min-h-screen bg-slate-50
                        flex flex-col md:flex-row">

            <Sidebar />

            <main className="flex-1 min-w-0 p-5 md:p-8">

                <Routes>
                    <Route path="/" element={<Dashboard />} />

                    <Route
                        path="/inventory"
                        element={<Inventory />}
                    />

                    <Route
                        path="*"
                        element={<Navigate to="/" replace />}
                    />
                </Routes>

            </main>

        </div>
    );
}