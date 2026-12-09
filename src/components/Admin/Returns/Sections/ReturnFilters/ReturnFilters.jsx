import "./ReturnFilters.css";
import { FiSearch, FiRotateCcw } from "react-icons/fi";

const ReturnFilters = ({
  searchTerm,
  setSearchTerm,
  selectedStatus,
  setSelectedStatus,
  onReset,
}) => {
  return (
    <div className="return-filters">
      <div className="return-search">
        <FiSearch />

        <input
          type="text"
          placeholder="Search by customer or order..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      <select
        value={selectedStatus}
        onChange={(e) => setSelectedStatus(e.target.value)}
      >
        <option>All Status</option>
        <option>Pending</option>
        <option>Approved</option>
        <option>Rejected</option>
      </select>

      <button className="reset-btn" onClick={onReset} type="button">
        <FiRotateCcw />
        Reset
      </button>
    </div>
  );
};

export default ReturnFilters;
