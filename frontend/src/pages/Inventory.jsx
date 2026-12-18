import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { Plus, Search, CircleCheck } from "lucide-react";

import {
    getVehicles,
    addVehicle,
    updateVehicle,
    deleteVehicle,
} from "../api/vehicleApi";

import VehicleTable from "../components/VehicleTable";
import VehicleForm from "../components/VehicleForm";
import DeleteModal from "../components/DeleteModal";

import {
    statusLabels,
    getErrorMessage,
} from "../utils/formatters";

export default function Inventory() {

    const [vehicles, setVehicles] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    // Search and filters
    const [search, setSearch] = useState("");
    const [statusFilter, setStatusFilter] = useState("ALL");
    const [brandFilter, setBrandFilter] = useState("ALL");

    // Add/Edit modal
    const [showForm, setShowForm] = useState(false);
    const [editingVehicle, setEditingVehicle] = useState(null);
    const [saving, setSaving] = useState(false);
    const [formError, setFormError] = useState("");

    // Delete modal
    const [deletingVehicle, setDeletingVehicle] = useState(null);
    const [deleting, setDeleting] = useState(false);
    const [deleteError, setDeleteError] = useState("");

    const [searchParams, setSearchParams] = useSearchParams();

    const loadVehicles = async () => {
        try {
            setLoading(true);
            setError("");

            const response = await getVehicles();

            setVehicles(response.data);

        } catch (err) {
            setError(getErrorMessage(err));
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadVehicles();
    }, []);

    // Automatically open the form when navigating
    // from the dashboard's Add Vehicle button
    useEffect(() => {
        if (searchParams.get("add") === "true") {
            setEditingVehicle(null);
            setFormError("");
            setShowForm(true);
            setSearchParams({}, { replace: true });
        }
    }, [searchParams, setSearchParams]);

    // Automatically hide success messages
    useEffect(() => {
        if (!success) return;

        const timer = setTimeout(() => {
            setSuccess("");
        }, 3000);

        return () => clearTimeout(timer);
    }, [success]);

    const openAddForm = () => {
        setEditingVehicle(null);
        setFormError("");
        setShowForm(true);
    };

    const openEditForm = (vehicle) => {
        setEditingVehicle(vehicle);
        setFormError("");
        setShowForm(true);
    };

    const openDeleteModal = (vehicle) => {
        setDeleteError("");
        setDeletingVehicle(vehicle);
    };

    const handleSave = async (formData) => {
        try {
            setSaving(true);
            setFormError("");

            if (editingVehicle) {

                await updateVehicle(
                    editingVehicle.vehicleId,
                    formData
                );

                setSuccess("Vehicle updated successfully.");

            } else {

                await addVehicle(formData);

                setSuccess("Vehicle added successfully.");
            }

            setShowForm(false);
            setEditingVehicle(null);

            await loadVehicles();

        } catch (err) {
            setFormError(getErrorMessage(err));
        } finally {
            setSaving(false);
        }
    };

    const handleDelete = async () => {
        try {
            setDeleting(true);
            setDeleteError("");

            await deleteVehicle(deletingVehicle.vehicleId);

            setDeletingVehicle(null);
            setSuccess("Vehicle deleted successfully.");

            await loadVehicles();

        } catch (err) {
            setDeleteError(getErrorMessage(err));
        } finally {
            setDeleting(false);
        }
    };

    const brands = [
        ...new Set(vehicles.map((vehicle) => vehicle.brand)),
    ].sort();

    const filteredVehicles = vehicles.filter((vehicle) => {

        const query = search.trim().toLowerCase();

        const matchesSearch =
            `${vehicle.brand} ${vehicle.model} ${vehicle.registrationNo}`
                .toLowerCase()
                .includes(query);

        const matchesStatus =
            statusFilter === "ALL" ||
            vehicle.status === statusFilter;

        const matchesBrand =
            brandFilter === "ALL" ||
            vehicle.brand === brandFilter;

        return matchesSearch && matchesStatus && matchesBrand;
    });

    return (
        <div className="space-y-6">

            {/* Page Header */}
            <div className="flex flex-wrap items-center
                            justify-between gap-4">

                <div>
                    <h1 className="text-3xl font-bold text-slate-900">
                        Vehicle Inventory
                    </h1>

                    <p className="text-slate-500 mt-1">
                        View and manage all your vehicles
                    </p>
                </div>

                <button
                    onClick={openAddForm}
                    className="flex items-center gap-2 bg-blue-600
                               text-white px-4 py-3 rounded-lg
                               hover:bg-blue-700"
                >
                    <Plus size={20} />
                    Add Vehicle
                </button>

            </div>

            {/* Success Message */}
            {success && (
                <div
                    role="status"
                    className="flex items-center gap-3 bg-green-50
                               border border-green-200 text-green-700
                               rounded-lg p-4"
                >
                    <CircleCheck size={20} />
                    {success}
                </div>
            )}

            {/* Search and Filters */}
            <div className="bg-white border border-slate-200
                            rounded-xl p-4 flex flex-wrap gap-4">

                <div className="relative flex-1 min-w-48">

                    <Search
                        size={19}
                        className="absolute left-3 top-3 text-slate-400"
                    />

                    <input
                        type="text"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        placeholder="Search brand, model, registration..."
                        className="w-full border border-slate-200
                                   rounded-lg pl-10 pr-4 py-2.5 text-sm
                                   outline-none focus:ring-2
                                   focus:ring-blue-500"
                    />

                </div>

                <select
                    value={brandFilter}
                    onChange={(e) => setBrandFilter(e.target.value)}
                    className="border border-slate-200 rounded-lg
                               px-4 py-2.5 text-sm bg-white"
                >
                    <option value="ALL">All Brands</option>

                    {brands.map((brand) => (
                        <option key={brand} value={brand}>
                            {brand}
                        </option>
                    ))}

                </select>

                <select
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value)}
                    className="border border-slate-200 rounded-lg
                               px-4 py-2.5 text-sm bg-white"
                >
                    <option value="ALL">All Statuses</option>

                    {Object.entries(statusLabels)
                        .map(([value, label]) => (
                            <option key={value} value={value}>
                                {label}
                            </option>
                        ))}

                </select>

            </div>

            {/* Vehicle Count */}
            <p className="text-sm text-slate-500">
                Showing {filteredVehicles.length} of
                {" "}{vehicles.length} vehicles
            </p>

            {/* Vehicle Table */}
            {loading ? (
                <p className="text-center py-10 text-slate-500">
                    Loading vehicles...
                </p>
            ) : error ? (
                <div className="bg-red-50 text-red-700
                                p-4 rounded-lg">

                    {error}

                    <button
                        onClick={loadVehicles}
                        className="ml-4 underline font-medium"
                    >
                        Retry
                    </button>

                </div>
            ) : (
                <VehicleTable
                    vehicles={filteredVehicles}
                    onEdit={openEditForm}
                    onDelete={openDeleteModal}
                />
            )}

            {/* Add/Edit Vehicle Modal */}
            {showForm && (
                <VehicleForm
                    vehicle={editingVehicle}
                    onSubmit={handleSave}
                    onClose={() => setShowForm(false)}
                    saving={saving}
                    error={formError}
                />
            )}

            {/* Delete Confirmation Modal */}
            {deletingVehicle && (
                <DeleteModal
                    vehicle={deletingVehicle}
                    onConfirm={handleDelete}
                    onClose={() => setDeletingVehicle(null)}
                    deleting={deleting}
                    error={deleteError}
                />
            )}

        </div>
    );
}