import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="sticky top-0 z-50 bg-white border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

        {/* Logo */}
        <Link to="/" className="text-2xl font-bold text-gray-900">
          Halime's Home Kitchen
        </Link>

        {/* Navigation */}
        <div className="hidden md:flex items-center gap-6 text-sm font-medium">

          <Link to="/" className="hover:text-orange-600">
            Home
          </Link>

          <Link to="/menu" className="hover:text-orange-600">
            Menu
          </Link>

          <Link to="/todays-special" className="hover:text-orange-600">
            Today's Special
          </Link>

          <Link to="/friday-special" className="hover:text-orange-600">
            Friday Special
          </Link>

          <Link to="/order-status" className="hover:text-orange-600">
            Order Status
          </Link>

          <Link to="/bulk-order" className="hover:text-orange-600">
            Bulk Order
          </Link>

          <Link to="/contact" className="hover:text-orange-600">
            Contact
          </Link>

          {/* Admin Login */}
          <Link
            to="/admin/login"
            className="border border-orange-600 text-orange-600 px-4 py-2 rounded-lg hover:bg-orange-50"
          >
            Admin Login
          </Link>

          {/* Order */}
          <Link
            to="/order"
            className="bg-orange-600 text-white px-5 py-2.5 rounded-lg hover:bg-orange-700"
          >
            Order Now
          </Link>

        </div>
      </div>
    </nav>
  );
}

export default Navbar;