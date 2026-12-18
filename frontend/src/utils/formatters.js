export const formatCurrency = (amount) => {
    return new Intl.NumberFormat("en-IN", {
        style: "currency",
        currency: "INR",
        maximumFractionDigits: 2,
    }).format(amount);
};

export const formatDate = (date) => {
    if (!date) return "-";

    return new Date(`${date}T00:00:00`).toLocaleDateString(
        "en-IN",
        {
            day: "numeric",
            month: "short",
            year: "numeric",
        }
    );
};

export const statusLabels = {
    AVAILABLE: "Available",
    RESERVED: "Reserved",
    SOLD: "Sold",
    UNDER_MAINTENANCE: "Under Maintenance",
};

export const statusColors = {
    AVAILABLE: "bg-green-100 text-green-700",
    RESERVED: "bg-amber-100 text-amber-700",
    SOLD: "bg-slate-100 text-slate-600",
    UNDER_MAINTENANCE: "bg-blue-100 text-blue-700",
};

export const getErrorMessage = (error) => {
    const data = error.response?.data;

    if (data?.message) return data.message;

    if (data && typeof data === "object") {
        const messages = Object.values(data)
            .filter((value) => typeof value === "string");

        if (messages.length) return messages.join(", ");
    }

    return "Something went wrong. Please try again.";
};