import { useState } from "react";
import "./ReturnRow.css";
import { toast } from "react-toastify";

import { FiCheck, FiX } from "react-icons/fi";
import { UpdateReturnStatus } from "../../../../../services/ReturnsService";

const ReturnRow = ({ returnItem, refreshReturns }) => {
  const [busy, setBusy] = useState(false);

  const handleUpdateStatus = async (status) => {
    if (
      status === "rejected" &&
      !window.confirm("Reject this return request?")
    ) {
      return;
    }

    setBusy(true);
    try {
      await UpdateReturnStatus(returnItem.id, status);
      toast.success(
        status === "approved"
          ? "Return approved — stock has been restored."
          : "Return rejected."
      );
      await refreshReturns();
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Failed to update return status."
      );
    } finally {
      setBusy(false);
    }
  };

  const isPending = returnItem.status?.toLowerCase() === "pending";

  return (
    <div className="return-row">
      <span className="return-order">{returnItem.orderId}</span>

      <div className="return-customer">
        <h4>{returnItem.customer || "Customer"}</h4>
        <span>{new Date(returnItem.date).toLocaleDateString()}</span>
      </div>

      <div className="return-items">
        {returnItem.items.length > 0 ? (
          returnItem.items.map((it, idx) => (
            <span className="return-item-chip" key={idx}>
              {it.productName} × {it.quantity}
            </span>
          ))
        ) : (
          <span className="return-item-chip empty">No items</span>
        )}
        {returnItem.reason && (
          <span className="return-reason" title={returnItem.reason}>
            {returnItem.reason}
          </span>
        )}
      </div>

      <span>{returnItem.qty}</span>

      <strong>${Number(returnItem.total).toFixed(2)}</strong>

      <span className={`return-status ${returnItem.status.toLowerCase()}`}>
        {returnItem.status}
      </span>

      <div className="return-actions">
        {isPending ? (
          <>
            <button
              className="approve-btn"
              onClick={() => handleUpdateStatus("approved")}
              disabled={busy}
              title="Approve — restores stock"
            >
              <FiCheck />
            </button>

            <button
              className="reject-btn"
              onClick={() => handleUpdateStatus("rejected")}
              disabled={busy}
              title="Reject"
            >
              <FiX />
            </button>
          </>
        ) : (
          <span className="return-decided">Decided</span>
        )}
      </div>
    </div>
  );
};

export default ReturnRow;
