import { useEffect, useState } from "react";
import { Bar, Pie } from "react-chartjs-2";
import { Chart as ChartJS, ArcElement, Tooltip, Legend, CategoryScale, LinearScale, BarElement } from "chart.js";
import api from "../api/axios";

ChartJS.register(ArcElement, Tooltip, Legend, CategoryScale, LinearScale, BarElement);

export default function Dashboard() {
  const [summary, setSummary] = useState({ total_income: 0, total_expense: 0, balance: 0 });
  const [categoryData, setCategoryData] = useState([]);
  const [trendData, setTrendData] = useState([]);
  const [range, setRange] = useState({
    start_date: "",
    end_date: "",
  });
  const [loading, setLoading] = useState(false);

  // Fetch analytics data with optional date range
  const fetchAnalytics = async () => {
    setLoading(true);
    const params = {};
    if (range.start_date) params.start_date = range.start_date;
    if (range.end_date) params.end_date = range.end_date;

    try {
      const [summaryRes, categoryRes, trendRes] = await Promise.all([
        api.get("/analytics/monthly-summary/", { params }),
        api.get("/analytics/category-summary/", { params }),
        api.get("/analytics/monthly-trend/", { params }),
      ]);
      setSummary(summaryRes.data);
      setCategoryData(categoryRes.data);
      setTrendData(trendRes.data);
    } catch (err) {
      console.error("Error fetching analytics:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAnalytics();
  }, []); // load initially

  const handleRangeChange = (e) => {
    setRange({ ...range, [e.target.name]: e.target.value });
  };

  const handleApply = () => {
    fetchAnalytics();
  };

  return (
    <div className="container mt-4">
      <h3>Dashboard</h3>

      {/* 📅 Date Range Filter */}
      <div className="border rounded p-3 my-3 bg-light">
        <div className="row align-items-end">
          <div className="col-md-4">
            <label className="form-label">Start Date</label>
            <input
              type="date"
              name="start_date"
              value={range.start_date}
              onChange={handleRangeChange}
              className="form-control"
            />
          </div>
          <div className="col-md-4">
            <label className="form-label">End Date</label>
            <input
              type="date"
              name="end_date"
              value={range.end_date}
              onChange={handleRangeChange}
              className="form-control"
            />
          </div>
          <div className="col-md-4">
            <button onClick={handleApply} className="btn btn-primary w-100 mt-3">
              Apply Filters
            </button>
          </div>
        </div>
      </div>

      {/* Summary Cards */}
      {loading ? (
        <div className="text-center my-5">
          <div className="spinner-border text-primary" role="status"></div>
        </div>
      ) : (
        <>
          <div className="row text-center my-4">
            <div className="col-md-4">
              <div className="card bg-success text-white p-3 shadow-sm">
                <h5>Income</h5>
                <h3>{summary.total_income}</h3>
              </div>
            </div>
            <div className="col-md-4">
              <div className="card bg-danger text-white p-3 shadow-sm">
                <h5>Expense</h5>
                <h3>{summary.total_expense}</h3>
              </div>
            </div>
            <div className="col-md-4">
              <div className="card bg-primary text-white p-3 shadow-sm">
                <h5>Balance</h5>
                <h3>{summary.balance}</h3>
              </div>
            </div>
          </div>

          {/* Charts */}
          <div className="row">
            <div className="col-md-6 mb-4">
              <h5>Expenses by Category</h5>
              {/*<Pie
                data={{
                  labels: categoryData
                    .filter((c) => c.type === "expense")
                    .map((c) => c.category),
                  datasets: [
                    {
                      label: "Expenses",
                      data: categoryData
                        .filter((c) => c.type === "expense")
                        .map((c) => c.total),
                      backgroundColor: [
                        "#dc3545",
                        "#fd7e14",
                        "#ffc107",
                        "#20c997",
                        "#0d6efd",
                      ],
                    },
                  ],
                }}
                options={{ responsive: true, plugins: { legend: { position: "bottom" } } }}
              />*/}
            </div>

           <div className="col-md-6 mb-4">
              <h5>Monthly Trend</h5>
              {/*<Bar
                data={{
                  labels: trendData.map((m) => m.month),
                  datasets: [
                    {
                      label: "Income",
                      data: trendData.map((m) => m.income),
                      backgroundColor: "#28a745",
                    },
                    {
                      label: "Expense",
                      data: trendData.map((m) => m.expense),
                      backgroundColor: "#dc3545",
                    },
                  ],
                }}
                options={{
                  responsive: true,
                  plugins: { legend: { position: "bottom" } },
                }}
              />*/}
            </div>
          </div>
        </>
      )}
    </div>
  );
}
