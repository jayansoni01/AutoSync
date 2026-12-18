import { ShieldAlert, FileWarning } from "lucide-react";
import { formatDate } from "../utils/formatters";

export default function ReminderCard({ reminder }) {

    const isUrgent = reminder.daysRemaining <= 0;

    const Icon = reminder.reminderType === "INSURANCE"
        ? ShieldAlert
        : FileWarning;

    let message;

    if (reminder.daysRemaining < 0) {
        message = `Expired ${Math.abs(
            reminder.daysRemaining
        )} day(s) ago`;
    } else if (reminder.daysRemaining === 0) {
        message = "Expires today";
    } else {
        message = `Expires in ${reminder.daysRemaining} day(s)`;
    }

    return (
        <div className={`flex flex-wrap items-center justify-between
                         gap-4 p-4 rounded-lg border
                         ${isUrgent
                            ? "bg-red-50 border-red-200"
                            : "bg-amber-50 border-amber-200"
                         }`}>

            <div className="flex items-center gap-4">

                <div className={`p-3 rounded-lg
                    ${isUrgent
                        ? "bg-red-100 text-red-600"
                        : "bg-amber-100 text-amber-600"
                    }`}>
                    <Icon size={24} />
                </div>

                <div>
                    <h3 className="font-semibold text-slate-800">
                        {reminder.brand} {reminder.model}
                    </h3>

                    <p className="text-sm text-slate-500">
                        {reminder.registrationNo}
                        {" · "}
                        {reminder.reminderType === "INSURANCE"
                            ? "Insurance"
                            : "PUC"}
                    </p>

                    <p className="text-xs text-slate-500 mt-1">
                        Expiry: {formatDate(reminder.expiryDate)}
                    </p>
                </div>

            </div>

            <span className={`text-sm font-semibold
                ${isUrgent ? "text-red-600" : "text-amber-700"}`}>
                {message}
            </span>

        </div>
    );
}