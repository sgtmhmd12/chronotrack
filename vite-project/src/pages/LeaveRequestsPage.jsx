import { useState } from "react";
import { format } from "date-fns";
import toast from "react-hot-toast";

const MOCK_REQUESTS = [
  {
    id: 1,
    employee: "Yves Chalhoub",
    start_date: "2025-11-20",
    end_date: "2025-11-22",
    reason: "Medical appointment",
    submitted_at: "2025-11-15T09:30:00",
  },
  {
    id: 2,
    employee: "Hassan Kaaki",
    start_date: "2025-11-25",
    end_date: "2025-11-26",
    reason: "Family event",
    submitted_at: "2025-11-16T10:10:00",
  },
];

export default function LeaveRequestsPage({ compact = false }) {
  const [requests, setRequests] = useState(MOCK_REQUESTS);

  const handleDecision = (id, action) => {
    setRequests((prev) => prev.filter((req) => req.id !== id));
    toast.success(
      `Request ${action === "approve" ? "approved" : "denied"} (offline demo)`
    );
  };

  return (
    <div className={compact ? "" : "p-6 max-w-6xl mx-auto"}>
      <div className="bg-white rounded-2xl shadow p-4 sm:p-6">
        {!compact && (
          <h2 className="text-2xl font-bold text-blue-700 mb-4">
            All Pending Leave Requests (Offline Demo)
          </h2>
        )}

        {requests.length === 0 ? (
          <p className="text-gray-500 text-sm">No pending leave requests.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full text-sm border border-gray-200">
              <thead className="bg-gray-100 text-gray-700">
                <tr>
                  <th className="px-4 py-2 border">Employee</th>
                  <th className="px-4 py-2 border">Start Date</th>
                  <th className="px-4 py-2 border">End Date</th>
                  <th className="px-4 py-2 border">Reason</th>
                  <th className="px-4 py-2 border">Submitted</th>
                  <th className="px-4 py-2 border text-center">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {requests.map((req) => (
                  <tr key={req.id} className="hover:bg-gray-50">
                    <td className="px-4 py-2 border font-medium text-blue-800">
                      {req.employee}
                    </td>
                    <td className="px-4 py-2 border">
                      {format(new Date(req.start_date), "MMM dd, yyyy")}
                    </td>
                    <td className="px-4 py-2 border">
                      {format(new Date(req.end_date), "MMM dd, yyyy")}
                    </td>
                    <td className="px-4 py-2 border text-gray-700 italic">
                      {req.reason}
                    </td>
                    <td className="px-4 py-2 border text-gray-500">
                      {format(new Date(req.submitted_at), "MMM dd, HH:mm")}
                    </td>
                    <td className="px-4 py-2 border text-center space-x-2">
                      <button
                        onClick={() => handleDecision(req.id, "approve")}
                        className="bg-green-500 hover:bg-green-600 text-white px-3 py-1 rounded text-xs"
                      >
                        Approve
                      </button>
                      <button
                        onClick={() => handleDecision(req.id, "deny")}
                        className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded text-xs"
                      >
                        Deny
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {!compact && (
          <p className="text-xs text-gray-400 mt-3">
            Offline demo — no changes are sent to a real server.
          </p>
        )}
      </div>
    </div>
  );
}
