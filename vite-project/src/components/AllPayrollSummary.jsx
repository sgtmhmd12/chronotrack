import { useMemo, useState } from "react";
import { exportToCSV } from "../utils/csvExport";
import { jsPDF } from "jspdf";
import autoTable from "jspdf-autotable";
import { FileText } from "lucide-react";
import { motion } from "framer-motion";
import { FaFileCsv, FaFilePdf } from "react-icons/fa";

// Mock payroll records
const MOCK_PAYROLL = [
  {
    name: "Yves Chalhoub",
    email: "yves@company.com",
    base_salary: 2000,
    total_worked_hours: 160,
    total_remaining_hours: 0,
    total_overtime_hours: 8,
    bonus: 150,
    deduction: 50,
    final_salary: 2100,
  },
  {
    name: "Hassan Kaaki",
    email: "hassan@company.com",
    base_salary: 1900,
    total_worked_hours: 150,
    total_remaining_hours: 10,
    total_overtime_hours: 2,
    bonus: 50,
    deduction: 0,
    final_salary: 1950,
  },
  {
    name: "Kamal Hanna",
    email: "kamal@company.com",
    base_salary: 1800,
    total_worked_hours: 155,
    total_remaining_hours: 5,
    total_overtime_hours: 4,
    bonus: 80,
    deduction: 20,
    final_salary: 1860,
  },
  {
    name: "Ali F",
    email: "ali@company.com",
    base_salary: 1750,
    total_worked_hours: 140,
    total_remaining_hours: 20,
    total_overtime_hours: 0,
    bonus: 0,
    deduction: 100,
    final_salary: 1650,
  },
];

export default function AllPayrollSummary({ onSelectEmail }) {
  const [search, setSearch] = useState("");

  const filtered = useMemo(
    () =>
      MOCK_PAYROLL.filter(
        (r) =>
          r.name.toLowerCase().includes(search.toLowerCase()) ||
          r.email.toLowerCase().includes(search.toLowerCase())
      ),
    [search]
  );

  const exportPDF = () => {
    const doc = new jsPDF();
    doc.text("Payroll Summary - All Employees (Offline Demo)", 14, 16);
    autoTable(doc, {
      startY: 22,
      head: [
        [
          "Name",
          "Email",
          "Base",
          "Worked",
          "Remaining",
          "Overtime",
          "Bonus",
          "Deduction",
          "Final",
        ],
      ],
      body: filtered.map((r) => [
        r.name,
        r.email,
        `$${r.base_salary}`,
        r.total_worked_hours,
        r.total_remaining_hours,
        r.total_overtime_hours,
        `$${r.bonus}`,
        `$${r.deduction}`,
        `$${r.final_salary}`,
      ]),
    });
    doc.save("PayrollSummary_OfflineDemo.pdf");
  };

  const exportCSVHandler = () => {
    exportToCSV("PayrollSummary_OfflineDemo.csv", filtered);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 space-y-4"
    >
      <div className="flex flex-col md:flex-row justify-between md:items-center gap-4">
        <h2 className="text-xl font-bold flex items-center gap-2 text-sky-800">
          <FileText className="w-5 h-5 text-sky-500" />
          Payroll Summary ({filtered.length})
        </h2>
        <input
          type="text"
          placeholder="Search by name or email..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="border border-gray-300 rounded px-3 py-1 text-sm w-full md:w-72"
        />
      </div>

      <div className="flex justify-end gap-2">
        <button
          onClick={exportCSVHandler}
          className="flex items-center gap-2 bg-green-500 hover:bg-green-600 text-white text-sm px-4 py-2 rounded-xl shadow transition"
        >
          <FaFileCsv size={14} /> Export CSV
        </button>
        <button
          onClick={exportPDF}
          className="flex items-center gap-2 bg-red-500 hover:bg-red-600 text-white text-sm px-4 py-2 rounded-xl shadow transition"
        >
          <FaFilePdf size={14} /> Export PDF
        </button>
      </div>

      {filtered.length === 0 ? (
        <p className="text-sm text-gray-500">No payroll records found.</p>
      ) : (
        <div className="overflow-auto rounded border border-gray-200 max-h-[600px]">
          <table className="min-w-full text-sm text-left">
            <thead className="bg-gradient-to-r from-blue-100 to-sky-100 text-blue-800 font-semibold">
              <tr>
                <th className="px-4 py-2 border">Name</th>
                <th className="px-4 py-2 border">Email</th>
                <th className="px-4 py-2 border text-right">Base</th>
                <th className="px-4 py-2 border text-right">Worked</th>
                <th className="px-4 py-2 border text-right">Remaining</th>
                <th className="px-4 py-2 border text-right">Overtime</th>
                <th className="px-4 py-2 border text-right">Bonus</th>
                <th className="px-4 py-2 border text-right">Deduction</th>
                <th className="px-4 py-2 border text-right">Final</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((rec, idx) => (
                <tr
                  key={idx}
                  onClick={() => onSelectEmail?.(rec.email)}
                  className="even:bg-gray-50 hover:bg-sky-50 cursor-pointer transition"
                  title="Click to view details"
                >
                  <td className="px-4 py-2 border font-medium text-gray-800">
                    {rec.name}
                  </td>
                  <td className="px-4 py-2 border text-gray-600">
                    {rec.email}
                  </td>
                  <td className="px-4 py-2 border text-right">
                    ${rec.base_salary}
                  </td>
                  <td className="px-4 py-2 border text-right">
                    {rec.total_worked_hours}
                  </td>
                  <td className="px-4 py-2 border text-right">
                    {rec.total_remaining_hours}
                  </td>
                  <td className="px-4 py-2 border text-right text-green-700">
                    {rec.total_overtime_hours}
                  </td>
                  <td className="px-4 py-2 border text-right text-green-600">
                    ${rec.bonus}
                  </td>
                  <td className="px-4 py-2 border text-right text-red-600">
                    ${rec.deduction}
                  </td>
                  <td className="px-4 py-2 border text-right font-semibold text-blue-900">
                    ${rec.final_salary}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <p className="text-[11px] text-gray-400 mt-2">
        Offline demo — payroll data is simulated.
      </p>
    </motion.div>
  );
}
