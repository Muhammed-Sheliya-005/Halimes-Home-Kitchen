import { useEffect, useState } from "react";

function Menu() {
  const [menuItems, setMenuItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchMenu = async () => {
      try {
        const response = await fetch(
          "http://localhost:5001/api/menu"
        );

        const data = await response.json();

        // Sirf currently available regular menu items
        const regularMenu = data.filter(
          (item) =>
            item.available === true &&
            item.isFridaySpecial !== true
        );

        setMenuItems(regularMenu);
      } catch (error) {
        console.error("Failed to fetch menu:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchMenu();
  }, []);

  return (
    <main className="min-h-screen bg-[#fffaf5] px-6 py-12">

      <div className="max-w-7xl mx-auto">

        {/* Heading */}
        <div className="text-center mb-10">

          <p className="text-orange-600 font-semibold">
            Our Menu
          </p>

          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mt-2">
            Homemade Food Menu 🍽️
          </h1>

          <p className="text-gray-600 mt-3">
            Fresh and delicious homemade food from Halima's Home Kitchen.
          </p>

        </div>

        {/* Loading */}
        {loading && (
          <p className="text-center text-gray-500">
            Loading menu...
          </p>
        )}

        {/* Empty */}
        {!loading && menuItems.length === 0 && (
          <div className="text-center bg-white border border-gray-200 rounded-2xl p-10">

            <h2 className="text-xl font-bold text-gray-900">
              No menu items available
            </h2>

            <p className="text-gray-500 mt-2">
              Please check again later.
            </p>

          </div>
        )}

        {/* Menu Cards */}
        {!loading && menuItems.length > 0 && (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">

            {menuItems.map((item) => (
              <div
                key={item._id}
                className="bg-white rounded-2xl border border-gray-200 overflow-hidden shadow-sm"
              >

                {/* Image */}
                {item.image ? (
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-52 object-cover"
                  />
                ) : (
                  <div className="w-full h-52 bg-orange-100 flex items-center justify-center text-5xl">
                    🍽️
                  </div>
                )}

                {/* Content */}
                <div className="p-5">

                  <div className="flex items-start justify-between gap-3">

                    <h2 className="text-xl font-bold text-gray-900">
                      {item.name}
                    </h2>

                    <span className="text-orange-600 font-bold whitespace-nowrap">
                      ₹{item.price}
                    </span>

                  </div>

                  <p className="text-sm text-gray-500 mt-2">
                    {item.category}
                  </p>

                  {item.description && (
                    <p className="text-gray-600 mt-3">
                      {item.description}
                    </p>
                  )}

                  <button
                    className="w-full mt-5 bg-orange-600 text-white py-3 rounded-lg font-semibold hover:bg-orange-700"
                  >
                    Order Now
                  </button>

                </div>

              </div>
            ))}

          </div>
        )}

      </div>

    </main>
  );
}

export default Menu;