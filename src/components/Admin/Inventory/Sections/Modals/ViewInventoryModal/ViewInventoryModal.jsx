import { useEffect, useState } from "react";
import "./ViewInventoryModal.css";

import {
  FiX,
  FiPackage,
  FiTag,
  FiHome,
  FiTruck,
  FiHash,
  FiCalendar,
  FiClock,
  FiArrowUp,
  FiArrowDown,
  FiRotateCcw,
  FiSliders,
} from "react-icons/fi";

import { getInventoryStatus } from "../../../utils/inventoryStatus";
import { GetStockMovements } from "../../../../../../services/InventoryService";

// restock/return add stock (up), sale/adjustment can go either way visually
// we just care about restock vs return vs sale vs adjustment for the icon.
const MOVEMENT_META = {
  restock: { icon: <FiArrowUp />, label: "Restock", className: "restock" },
  sale: { icon: <FiArrowDown />, label: "Sale", className: "sale" },
  return: { icon: <FiRotateCcw />, label: "Return", className: "return" },
  adjustment: { icon: <FiSliders />, label: "Adjustment", className: "adjustment" },
};

const ViewInventoryModal = ({ product, onClose }) => {
  const [movements, setMovements] = useState([]);
  const [loadingMovements, setLoadingMovements] = useState(true);

  useEffect(() => {
    if (!product?.id) return;

    setLoadingMovements(true);
    GetStockMovements(product.id)
      .then((data) => setMovements(data || []))
      .catch(() => setMovements([]))
      .finally(() => setLoadingMovements(false));
  }, [product?.id]);

  if (!product) return null;

  const status = getInventoryStatus(product.stock, product.minStock);

  return (
    <div className="modal-overlay">
      <div className="view-inventory-modal">
        {/* Header */}

        <div className="modal-header">
          <h2>Product Details</h2>

          <button className="close-btn" onClick={onClose}>
            <FiX />
          </button>
        </div>

        {/* Body */}

        <div className="modal-body">
          <div className="product-preview">
            <img src={product.imageUrl} alt={product.name} />
          </div>

          <div className="product-details">
            <h3>{product.name}</h3>

            <span
              className={`status ${status.toLowerCase().replace(/\s/g, "-")}`}
            >
              {status}
            </span>

            <div className="details-grid">
              <div className="detail-item">
                <FiHash />

                <div>
                  <label>SKU</label>

                  <p>{product.sku}</p>
                </div>
              </div>

              <div className="detail-item">
                <FiPackage />

                <div>
                  <label>Category</label>

                  <p>{product.category}</p>
                </div>
              </div>

              <div className="detail-item">
                <FiHome />

                <div>
                  <label>Warehouse</label>

                  <p>{product.warehouse}</p>
                </div>
              </div>

              <div className="detail-item">
                <FiTruck />

                <div>
                  <label>Supplier</label>

                  <p>{product.supplier}</p>
                </div>
              </div>

              <div className="detail-item">
                <FiTag />

                <div>
                  <label>Price</label>

                  <p> ${product.price}</p>
                </div>
              </div>

              <div className="detail-item">
                <FiCalendar />

                <div>
                  <label>Last Updated</label>

                  <p>{product.lastUpdated}</p>
                </div>
              </div>
            </div>

            <div className="stock-summary">
              <div>
                <h4>Current Stock</h4>

                <span>{product.stock}</span>
              </div>

              <div>
                <h4>Minimum Stock</h4>

                <span>{product.minStock}</span>
              </div>
            </div>

            <div className="description">
              <h4>Description</h4>

              <p>{product.description}</p>
            </div>

            <div className="stock-history">
              <h4>
                <FiClock /> Stock History
              </h4>

              {loadingMovements ? (
                <p className="stock-history-empty">Loading history...</p>
              ) : movements.length === 0 ? (
                <p className="stock-history-empty">
                  No stock movements recorded yet.
                </p>
              ) : (
                <div className="stock-history-list">
                  {movements.map((m) => {
                    const meta =
                      MOVEMENT_META[m.type] || MOVEMENT_META.adjustment;
                    const isPositive = m.quantity > 0 || m.type === "restock" || m.type === "return";

                    return (
                      <div className="stock-history-item" key={m.id}>
                        <span className={`stock-history-icon ${meta.className}`}>
                          {meta.icon}
                        </span>

                        <div className="stock-history-info">
                          <p>
                            {meta.label}
                            {m.reason ? ` — ${m.reason}` : ""}
                          </p>
                          <span>
                            {new Date(m.createdAt).toLocaleString()} ·{" "}
                            {m.createdByName || "System"}
                          </span>
                        </div>

                        <strong
                          className={isPositive ? "qty-positive" : "qty-negative"}
                        >
                          {isPositive ? "+" : ""}
                          {m.quantity}
                        </strong>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ViewInventoryModal;
