import "./ReturnToolbar.css";
import { FiDownload } from "react-icons/fi";

const ReturnToolbar = ({ returns = [] }) => {
  const handleExport = () => {
    if (returns.length === 0) return;

    const headers = ["Customer", "Order", "Items", "Qty", "Total", "Reason", "Status"];
    const rows = returns.map((r) => [
      r.customer,
      r.orderId,
      r.items.map((it) => `${it.productName} x${it.quantity}`).join("; "),
      r.qty,
      r.total,
      r.reason,
      r.status,
    ]);

    const csvContent = [headers, ...rows]
      .map((row) =>
        row
          .map((cell) => `"${String(cell ?? "").replace(/"/g, '""')}"`)
          .join(",")
      )
      .join("\n");

    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");
    link.href = url;
    link.download = `returns-${new Date().toISOString().slice(0, 10)}.csv`;
    link.click();

    URL.revokeObjectURL(url);
  };

  return (
    <div className="return-toolbar">
      <div className="return-toolbar-content">
        <h2>Return Requests</h2>

        <p>
          Review customer return requests. Approving a return puts the
          items back into inventory automatically.
        </p>
      </div>

      <button className="export-btn" onClick={handleExport}>
        <FiDownload />
        Export
      </button>
    </div>
  );
};

export default ReturnToolbar;
