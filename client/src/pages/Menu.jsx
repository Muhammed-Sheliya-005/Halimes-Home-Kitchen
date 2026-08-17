import { useEffect, useState } from "react";

function Menu() {
  const [menuItems, setMenuItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch("http://localhost:5001/api/menu")
      .then((response) => {
        if (!response.ok) {
          throw new Error("Failed to fetch menu");
        }

        return response.json();
      })
      .then((data) => {
        setMenuItems(data);
        setLoading(false);
      })
      .catch((error) => {
        console.error(error);
        setError("Unable to load menu.");
        setLoading(false);
      });
  }, []);

  return (
    <main className="min-h-screen bg-[#fffaf5]">

      {/* Header */}
      <section className="bg-[#fff1df] py-16">
        <div className="max-w-5xl mx-auto px-6 text-center">

          <p className="text-orange-600 font-semibold uppercase tracking-wider">
            Halime's Home Kitchen
          </p>

          <h1 className="mt-3 text-5xl font-bold text-gray-900">
            Our Menu
          </h1>

          <p className="mt-4 text-lg text-gray-600">
            Homemade food prepared fresh with love.
          </p>

        </div>
      </section>


      {/* Menu */}
      <section className="py-16">
        <div className="max-w-6xl mx-auto px-6">

          {loading && (
            <div className="text-center py-10">
              <p className="text-gray-500 text-lg">
                Loading menu...
              </p>
            </div>
          )}


          {error && (
            <div className="text-center py-10">
              <p className="text-red-500 text-lg">
                {error}
              </p>
            </div>
          )}


          {!loading && !error && menuItems.length === 0 && (
            <div className="text-center py-10">
              <p className="text-gray-500 text-lg">
                No menu items available.
              </p>
            </div>
          )}


          {!loading && !error && menuItems.length > 0 && (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">

              {menuItems.map((item) => (
                <div
                  key={item._id}
                  className="bg-white rounded-3xl overflow-hidden border border-gray-200 shadow-sm hover:shadow-lg transition"
                >

                  {/* Image */}
                  <div className="h-52 bg-orange-100 flex items-center justify-center">

                    {item.image ? (
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <span className="text-6xl">
                        🍽️
                      </span>
                    )}

                  </div>


                  {/* Details */}
                  <div className="p-6">

                    <div className="flex items-start justify-between gap-4">

                      <h2 className="text-xl font-bold text-gray-900">
                        {item.name}
                      </h2>

                      <span className="text-orange-600 font-bold whitespace-nowrap">
                        ₹{item.price}
                      </span>

                    </div>


                    <p className="mt-3 text-gray-600">
                      {item.description}
                    </p>


                    <div className="mt-5 flex items-center justify-between">

                      <span className="text-sm text-gray-500">
                        {item.category}
                      </span>

                      {item.available ? (
                        <span className="text-sm font-semibold text-green-600">
                          Available
                        </span>
                      ) : (
                        <span className="text-sm font-semibold text-red-500">
                          Currently Unavailable
                        </span>
                      )}

                    </div>

                  </div>

                </div>
              ))}

            </div>
          )}

        </div>
      </section>

    </main>
  );
}

export default Menu;