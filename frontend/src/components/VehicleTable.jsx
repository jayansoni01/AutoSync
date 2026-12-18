import { Pencil, Trash2, CarFront } from "lucide-react";

import {
    formatCurrency,
    formatDate,
    statusLabels,
    statusColors,
} from "../utils/formatters";

export default function VehicleTable({
    vehicles,
    onEdit,
    onDelete,
}) {

    if (vehicles.length === 0) {
        return (
            <div className="bg-white rounded-xl border
                            border-slate-200 text-center py-16">

                <CarFront
                    size={48}
                    className="mx-auto text-slate-300 mb-4"
                />

                <h3 className="font-semibold text-slate-700">
                    No vehicles found
                </h3>

                <p className="text-sm text-slate-400 mt-1">
                    Add a vehicle or change your search filters.
                </p>

            </div>
        );
    }

    return (
        <div className="bg-white rounded-xl border
                        border-slate-200 overflow-x-auto shadow-sm">

            <table className="w-full text-sm text-left">

                <thead className="bg-slate-50 text-slate-500
                                  border-b border-slate-200">

                    <tr>
                        {[
                            "Vehicle",
                            "Registration No.",
                            "Year",
                            "Price",
                            "Status",
                            "Insurance Expiry",
                            "PUC Expiry",
                            "Actions",
                        ].map((heading) => (
                            <th
                                key={heading}
                                className="px-5 py-4 font-medium
                                           whitespace-nowrap"
                            >
                                {heading}
                            </th>
                        ))}
                    </tr>

                </thead>

                <tbody className="divide-y divide-slate-100">

                    {vehicles.map((vehicle) => (
                        <tr
                            key={vehicle.vehicleId}
                            className="hover:bg-slate-50"
                        >

                            <td className="px-5 py-4 whitespace-nowrap">
                                <div className="flex items-center gap-3">

                                    <div className="bg-slate-100 p-2
                                                    rounded-lg">
                                        <CarFront
                                            size={22}
                                            className="text-slate-500"
                                        />
                                    </div>

                                    <div>
                                        <p className="font-semibold">
                                            {vehicle.brand}
                                        </p>
                                        <p className="text-slate-500">
                                            {vehicle.model}
                                        </p>
                                    </div>

                                </div>
                            </td>

                            <td className="px-5 py-4 whitespace-nowrap">
                                {vehicle.registrationNo}
                            </td>

                            <td className="px-5 py-4">
                                {vehicle.year}
                            </td>

                            <td className="px-5 py-4 font-medium
                                           whitespace-nowrap">
                                {formatCurrency(vehicle.price)}
                            </td>

                            <td className="px-5 py-4">
                                <span className={`px-3 py-1 rounded-full
                                    text-xs font-medium whitespace-nowrap
                                    ${statusColors[vehicle.status]}`}>

                                    {statusLabels[vehicle.status]}
                                </span>
                            </td>

                            <td className="px-5 py-4 whitespace-nowrap">
                                {formatDate(vehicle.insuranceExpiry)}
                            </td>

                            <td className="px-5 py-4 whitespace-nowrap">
                                {formatDate(vehicle.pucExpiry)}
                            </td>

                            <td className="px-5 py-4">
                                <div className="flex items-center gap-2">

                                    <button
                                        onClick={() => onEdit(vehicle)}
                                        className="p-2 text-blue-600
                                                   hover:bg-blue-50 rounded-lg"
                                        title="Edit vehicle"
                                    >
                                        <Pencil size={17} />
                                    </button>

                                    <button
                                        onClick={() => onDelete(vehicle)}
                                        className="p-2 text-red-600
                                                   hover:bg-red-50 rounded-lg"
                                        title="Delete vehicle"
                                    >
                                        <Trash2 size={17} />
                                    </button>

                                </div>
                            </td>

                        </tr>
                    ))}

                </tbody>

            </table>

        </div>
    );
}