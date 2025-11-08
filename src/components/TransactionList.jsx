import { useEffect, useState } from "react";
import api from "../api/axios";

export default function TransactionList() {
  const [transactions, setTransactions] = useState([]);

  const fetchData = async () => {
    try {
      const res = await api.get("/transactions/");

      // Normalize transactions to always be an array
      const data = res.data;
      let txs = [];

      if (Array.isArray(data)) {
        // Non-paginated response
        txs = data;
      } else if (Array.isArray(data.results)) {
        // Paginated response
        txs = data.results;
      }

      setTransactions(txs);
    } catch (error) {
      console.error("Failed to fetch transactions:", error);
      setTransactions([]); // fallback to empty array
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <div className="mt-3">
      <h5>Transactions</h5>
      <table className="table table-striped">
        <thead>
          <tr>
            <th>Date</th>
            <th>Type</th>
            <th>Category</th>
            <th>Amount</th>
            <th>Notes</th>
          </tr>
        </thead>
        <tbody>
          {transactions.length > 0 ? (
            transactions.map((t) => (
              <tr key={t.id}>
                <td>{t.date}</td>
                <td>{t.type}</td>
                <td>{t.category_detail?.name || "—"}</td>
                <td>{t.amount}</td>
                <td>{t.notes}</td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="5" className="text-center">
                No transactions found.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
