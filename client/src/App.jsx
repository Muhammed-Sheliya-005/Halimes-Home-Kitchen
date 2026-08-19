import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Menu from "./pages/Menu";
import TodaysSpecial from "./pages/TodaysSpecial";
import FridaySpecial from "./pages/FridaySpecial";
import BulkOrder from "./pages/BulkOrder";
import Order from "./pages/Order";
import Contact from "./pages/Contact";
import OrderStatus from "./pages/OrderStatus";

import AdminLogin from "./pages/AdminLogin";
import AdminDashboard from "./pages/AdminDashboard";

import Navbar from "./components/Navbar";

function App() {
  return (
    <BrowserRouter>

      <Routes>

        {/* Customer Pages */}
        <Route
          path="/"
          element={
            <>
              <Navbar />
              <Home />
            </>
          }
        />

        <Route
          path="/menu"
          element={
            <>
              <Navbar />
              <Menu />
            </>
          }
        />

        <Route
          path="/todays-special"
          element={
            <>
              <Navbar />
              <TodaysSpecial />
            </>
          }
        />

        <Route
          path="/friday-special"
          element={
            <>
              <Navbar />
              <FridaySpecial />
            </>
          }
        />

        <Route
          path="/bulk-order"
          element={
            <>
              <Navbar />
              <BulkOrder />
            </>
          }
        />

        <Route
          path="/order"
          element={
            <>
              <Navbar />
              <Order />
            </>
          }
        />

        <Route
          path="/order-status"
          element={
            <>
              <Navbar />
              <OrderStatus />
            </>
          }
        />

        <Route
          path="/contact"
          element={
            <>
              <Navbar />
              <Contact />
            </>
          }
        />

        {/* Admin Pages */}
        <Route
          path="/admin/login"
          element={<AdminLogin />}
        />

        <Route
          path="/admin/dashboard"
          element={<AdminDashboard />}
        />

      </Routes>

    </BrowserRouter>
  );
}

export default App;