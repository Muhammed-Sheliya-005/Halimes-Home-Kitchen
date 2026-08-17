import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Menu from "./pages/Menu";
import TodaysSpecial from "./pages/TodaysSpecial";
import FridaySpecial from "./pages/FridaySpecial";
import BulkOrder from "./pages/BulkOrder";
import Order from "./pages/Order";
import Contact from "./pages/Contact";
import Navbar from "./components/Navbar";

function App() {
  return (
    <BrowserRouter>
     <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/menu" element={<Menu />} />
        <Route path="/todays-special" element={<TodaysSpecial />} />
        <Route path="/friday-special" element={<FridaySpecial />} />
        <Route path="/bulk-order" element={<BulkOrder />} />
        <Route path="/order" element={<Order />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;