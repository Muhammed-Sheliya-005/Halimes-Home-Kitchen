import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="sticky top-0 z-50 bg-white border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

        {/* Logo */}
        <div className="flex items-center gap-3">
          <img
            src="/src/assets/logo (2).png"
            alt="Halime's Home Kitchen Logo"
            className="w-16 h-16 object-contain"
          />

          <h1 className="text-2xl font-bold">
            Halime's Home Kitchen
          </h1>
        </div>

        {/* Navigation */}
        <div className="hidden md:flex items-center gap-6 text-sm font-medium">

          {/* Home */}
          <Link
            to="/"
            className="hover:text-orange-600"
          >
            Home
          </Link>


          {/* Menu Dropdown */}
          <div className="relative group">

            <button className="flex items-center gap-1 hover:text-orange-600">
              Menu
              <span className="text-xs">▼</span>
            </button>

            <div className="absolute left-0 top-full pt-3 hidden group-hover:block">

              <div className="w-52 bg-white border border-gray-200 rounded-xl shadow-lg overflow-hidden">

                <Link
                  to="/menu"
                  className="block px-5 py-3 hover:bg-orange-50 hover:text-orange-600"
                >
                  View Menu
                </Link>

                <Link
                  to="/todays-special"
                  className="block px-5 py-3 hover:bg-orange-50 hover:text-orange-600"
                >
                  Today's Special
                </Link>

                <Link
                  to="/friday-special"
                  className="block px-5 py-3 hover:bg-orange-50 hover:text-orange-600"
                >
                  Friday Special
                </Link>

              </div>

            </div>
          </div>


          {/* Order Dropdown */}
          <div className="relative group">

            <button className="flex items-center gap-1 hover:text-orange-600">
              Order
              <span className="text-xs">▼</span>
            </button>

            <div className="absolute left-0 top-full pt-3 hidden group-hover:block">

              <div className="w-52 bg-white border border-gray-200 rounded-xl shadow-lg overflow-hidden">

                <Link
                  to="/order"
                  className="block px-5 py-3 hover:bg-orange-50 hover:text-orange-600"
                >
                  Place Order
                </Link>

                <Link
                  to="/bulk-order"
                  className="block px-5 py-3 hover:bg-orange-50 hover:text-orange-600"
                >
                  Bulk Order
                </Link>

                <Link
                  to="/order-status"
                  className="block px-5 py-3 hover:bg-orange-50 hover:text-orange-600"
                >
                  Order Status
                </Link>

              </div>

            </div>
          </div>


          {/* Contact */}
          <Link
            to="/contact"
            className="hover:text-orange-600"
          >
            Contact
          </Link>


          {/* Admin Login */}
          <Link
            to="/admin/login"
            className="border border-orange-600 text-orange-600 px-4 py-2 rounded-lg hover:bg-orange-50"
          >
            Admin Login
          </Link>

        </div>
      </div>
    </nav>
  );
}

export default Navbar;