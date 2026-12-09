import { useEffect, useState } from "react";
import "./AdminReturns.css";
import { toast } from "react-toastify";

import ReturnStats from "./Sections/ReturnStats/ReturnStats";
import ReturnToolbar from "./Sections/ReturnToolbar/ReturnToolbar";
import ReturnFilters from "./Sections/ReturnFilters/ReturnFilters";
import ReturnTable from "./Sections/ReturnTable/ReturnTable";
import ReturnPagination from "./Sections/ReturnPagination/ReturnPagination";
import { GetAllReturns } from "../../../services/ReturnsService";

const capitalize = (s) => (s ? s.charAt(0).toUpperCase() + s.slice(1) : s);

const RETURNS_PER_PAGE = 8;

const AdminReturns = () => {
  const [returns, setReturns] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedStatus, setSelectedStatus] = useState("All Status");
  const [currentPage, setCurrentPage] = useState(1);

  const loadReturns = async () => {
    setLoading(true);
    try {
      const data = await GetAllReturns();
      setReturns(
        data.map((r) => ({
          id: r.returnId,
          orderId: `#ORD-${r.orderId}`,
          customer: r.customerName,
          qty: r.qty,
          total: r.total,
          reason: r.reason,
          date: r.date,
          status: capitalize(r.status),
          items: r.items || [],
        }))
      );
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to load returns.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadReturns();
  }, []);

  const filteredReturns = returns.filter((ret) => {
    const term = searchTerm.toLowerCase().trim();
    const matchesSearch =
      !term ||
      ret.customer?.toLowerCase().includes(term) ||
      ret.orderId.toLowerCase().includes(term);

    const matchesStatus =
      selectedStatus === "All Status" || ret.status === selectedStatus;

    return matchesSearch && matchesStatus;
  });

  // Whenever the filters (or the underlying data) change, jump back to
  // page 1 so we never end up "stuck" on an empty page.
  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm, selectedStatus]);

  const paginatedReturns = filteredReturns.slice(
    (currentPage - 1) * RETURNS_PER_PAGE,
    currentPage * RETURNS_PER_PAGE
  );

  const handleReset = () => {
    setSearchTerm("");
    setSelectedStatus("All Status");
    setCurrentPage(1);
  };

  return (
    <div className="admin-returns">
      <ReturnStats returns={returns} />

      <ReturnToolbar returns={filteredReturns} />

      <ReturnFilters
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        selectedStatus={selectedStatus}
        setSelectedStatus={setSelectedStatus}
        onReset={handleReset}
      />

      {loading ? (
        <p>Loading returns...</p>
      ) : (
        <ReturnTable returns={paginatedReturns} refreshReturns={loadReturns} />
      )}

      <ReturnPagination
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
        totalReturns={filteredReturns.length}
        returnsPerPage={RETURNS_PER_PAGE}
      />
    </div>
  );
};

export default AdminReturns;
