import { useState } from "react";
import { X, Save } from "lucide-react";
import { statusLabels } from "../utils/formatters";

const emptyForm = {
    brand: "",
    model: "",
    year: "",
    registrationNo: "",
    price: "",
    status: "AVAILABLE",
    insuranceExpiry: "",
    pucExpiry: "",
};

const fields = [
    {
        name: "brand",
        label: "Brand",
        type: "text",
        placeholder: "Hyundai",
        maxLength: 50,
    },
    {
        name: "model",
        label: "Model",
        type: "text",
        placeholder: "Verna",
        maxLength: 100,
    },
    {
        name: "year",
        label: "Manufacturing Year",
        type: "number",
        placeholder: "2024",
        min: 1886,
        max: new Date().getFullYear() + 1,
        step: 1,
    },
    {
        name: "registrationNo",
        label: "Registration Number",
        type: "text",
        placeholder: "GJ06AB1234",
        maxLength: 20,
    },
    {
        name: "price",
        label: "Price (₹)",
        type: "number",
        placeholder: "950000",
        min: 0.01,
        max: 9999999999.99,
        step: 0.01,
    },
    {
        name: "status",
        label: "Vehicle Status",
        type: "select",
    },
    {
        name: "insuranceExpiry",
        label: "Insurance Expiry",
        type: "date",
    },
    {
        name: "pucExpiry",
        label: "PUC Expiry",
        type: "date",
    },
];

export default function VehicleForm({
    vehicle,
    onSubmit,
    onClose,
    saving,
    error,
}) {

    const [form, setForm] = useState(
        vehicle ? { ...vehicle } : { ...emptyForm }
    );

    const handleChange = (e) => {

        const { name, value } = e.target;

        setForm((prev) => ({
            ...prev,
            [name]: name === "registrationNo"
                ? value.toUpperCase()
                : value,
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        onSubmit({
            ...form,
            brand: form.brand.trim(),
            model: form.model.trim(),
            registrationNo: form.registrationNo.trim(),
            year: Number(form.year),
            price: Number(form.price),
        });
    };

    const inputClass =
        "w-full border border-slate-300 rounded-lg px-3 py-2.5 " +
        "outline-none focus:ring-2 focus:ring-blue-500 " +
        "focus:border-blue-500 text-sm bg-white";

    return (
        <div className="fixed inset-0 z-50 bg-slate-900/50
                        flex items-center justify-center p-4">

            <div
                role="dialog"
                aria-modal="true"
                aria-labelledby="vehicle-form-title"
                className="bg-white rounded-2xl w-full max-w-2xl
                           max-h-[90vh] overflow-y-auto shadow-xl"
            >

                <div className="flex items-center justify-between
                                p-6 border-b border-slate-200">

                    <div>
                        <h2
                            id="vehicle-form-title"
                            className="text-xl font-bold"
                        >
                            {vehicle ? "Edit Vehicle" : "Add Vehicle"}
                        </h2>

                        <p className="text-sm text-slate-500 mt-1">
                            Enter the vehicle details below.
                        </p>
                    </div>

                    <button
                        onClick={onClose}
                        disabled={saving}
                        className="p-2 hover:bg-slate-100 rounded-lg"
                        aria-label="Close form"
                    >
                        <X size={22} />
                    </button>

                </div>

                <form onSubmit={handleSubmit} className="p-6">

                    {error && (
                        <div className="bg-red-50 text-red-700
                                        p-3 rounded-lg mb-5 text-sm">
                            {error}
                        </div>
                    )}

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">

                        {fields.map((field) => (
                            <div key={field.name}>

                                <label
                                    htmlFor={field.name}
                                    className="block text-sm font-medium
                                               text-slate-700 mb-2"
                                >
                                    {field.label}
                                </label>

                                {field.type === "select" ? (
                                    <select
                                        id={field.name}
                                        name={field.name}
                                        value={form[field.name]}
                                        onChange={handleChange}
                                        className={inputClass}
                                        required
                                    >
                                        {Object.entries(statusLabels)
                                            .map(([value, label]) => (
                                                <option
                                                    key={value}
                                                    value={value}
                                                >
                                                    {label}
                                                </option>
                                            ))}
                                    </select>
                                ) : (
                                    <input
                                        id={field.name}
                                        name={field.name}
                                        type={field.type}
                                        placeholder={field.placeholder}
                                        value={form[field.name]}
                                        onChange={handleChange}
                                        min={field.min}
                                        max={field.max}
                                        step={field.step}
                                        maxLength={field.maxLength}
                                        className={inputClass}
                                        required
                                    />
                                )}

                            </div>
                        ))}

                    </div>

                    <div className="flex justify-end gap-3 mt-8">

                        <button
                            type="button"
                            onClick={onClose}
                            disabled={saving}
                            className="px-5 py-2.5 border border-slate-300
                                       rounded-lg hover:bg-slate-50"
                        >
                            Cancel
                        </button>

                        <button
                            type="submit"
                            disabled={saving}
                            className="flex items-center gap-2 bg-blue-600
                                       text-white px-5 py-2.5 rounded-lg
                                       hover:bg-blue-700 disabled:opacity-50"
                        >
                            <Save size={18} />

                            {saving
                                ? "Saving..."
                                : vehicle
                                    ? "Save Changes"
                                    : "Add Vehicle"}
                        </button>

                    </div>

                </form>

            </div>

        </div>
    );
}