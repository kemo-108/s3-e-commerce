import "./ReturnTable.css";
import ReturnRow from "../ReturnRow/ReturnRow";

const ReturnTable = ({ returns, refreshReturns }) => {
  return (
    <div className="return-table">
      <div className="return-table-head">
        <span>Order</span>
        <span>Customer</span>
        <span>Items</span>
        <span>Qty</span>
        <span>Total</span>
        <span>Status</span>
        <span>Actions</span>
      </div>

      <div className="return-table-body">
        {returns.length > 0 ? (
          returns.map((ret) => (
            <ReturnRow
              key={ret.id}
              returnItem={ret}
              refreshReturns={refreshReturns}
            />
          ))
        ) : (
          <p className="return-empty">No return requests found.</p>
        )}
      </div>
    </div>
  );
};

export default ReturnTable;
