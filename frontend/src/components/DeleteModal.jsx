import { TriangleAlert } from "lucide-react";

export default function DeleteModal({
    vehicle,
    onConfirm,
    onClose,
    deleting,
    error,
}) {
    return (
        <div className="fixed inset-0 z-50 bg-slate-900/50
                        flex items-center justify-center p-4">

            <div
                role="dialog"
                aria-modal="true"
                aria-labelledby="delete-title"
                className="bg-white rounded-2xl p-6
                           max-w-md w-full shadow-xl"
            >

                <div className="bg-red-100 text-red-600 p-3
                                rounded-full w-fit mb-4">
                    <TriangleAlert size={26} />
                </div>

                <h2 id="delete-title" className="text-xl font-bold">
                    Delete Vehicle?
                </h2>

                <p className="text-slate-500 text-sm mt-3">
                    Are you sure you want to delete the
                    {" "}
                    <strong>
                        {vehicle.brand} {vehicle.model}
                    </strong>
                    {" "}({vehicle.registrationNo})?
                    This action cannot be undone.
                </p>

                {error && (
                    <p className="text-sm text-red-600 mt-3">
                        {error}
                    </p>
                )}

                <div className="flex justify-end gap-3 mt-6">

                    <button
                        onClick={onClose}
                        disabled={deleting}
                        className="px-4 py-2 border border-slate-300
                                   rounded-lg hover:bg-slate-50"
                    >
                        Cancel
                    </button>

                    <button
                        onClick={onConfirm}
                        disabled={deleting}
                        className="px-4 py-2 bg-red-600 text-white
                                   rounded-lg hover:bg-red-700
                                   disabled:opacity-50"
                    >
                        {deleting ? "Deleting..." : "Delete Vehicle"}
                    </button>

                </div>

            </div>

        </div>
    );
}