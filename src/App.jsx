import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/Login";
import Register from "./pages/Register";              // ✅ Register import
import Dashboard from "./components/Dashboard";
import TransactionList from "./components/TransactionList";
import TransactionForm from "./components/TransactionForm";
import Navbar from "./components/Navbar";
import CategoryManager from "./components/CategoryManager"; // ✅ Added import

function PrivateRoute({ children }) {
  const token = localStorage.getItem("access");
  return token ? children : <Navigate to="/login" />;
}

export default function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        {/* ✅ Public Routes */}
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/transactions" element={<TransactionForm />} />  {/* ✅ Register route */}
        <Route path="/transactions" element={<TransactionList/>} /> 
        <Route path="/categories" element={<CategoryManager />} /> 
        


        
      </Routes>
    </BrowserRouter>
  );
}
