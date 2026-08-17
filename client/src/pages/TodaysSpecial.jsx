import { Link } from "react-router-dom";

const todaysSpecial = [
  {
    name: "Chicken Angara",
    description: "Spicy and flavorful homemade chicken dish.",
    emoji: "🍗",
  },
  {
    name: "Biryani",
    description: "Aromatic rice cooked with delicious traditional spices.",
    emoji: "🍚",
  },
  {
    name: "Butter Chicken",
    description: "Creamy and rich chicken prepared with homemade flavors.",
    emoji: "🍛",
  },
];

function TodaysSpecial() {
  return (
    <main className="min-h-screen bg-[#fffaf5]">

      {/* Header */}
      <section className="bg-[#fff1df] py-16">
        <div className="max-w-7xl mx-auto px-6 text-center">

          <span className="inline-block bg-orange-600 text-white px-5 py-2 rounded-full text-sm font-semibold">
            TODAY ONLY
          </span>

          <h1 className="mt-5 text-5xl font-bold text-gray-900">
            Today's Special
          </h1>

          <p className="mt-4 max-w-2xl mx-auto text-lg text-gray-600">
            Discover the dishes specially selected and freshly prepared
            for today's customers.
          </p>

        </div>
      </section>


      {/* Today's Dishes */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6">

          <div className="text-center mb-12">

            <p className="text-orange-600 font-semibold uppercase tracking-wider">
              Freshly Prepared
            </p>

            <h2 className="mt-2 text-4xl font-bold text-gray-900">
              Available Today
            </h2>

          </div>


          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-7">

            {todaysSpecial.map((item) => (
              <div
                key={item.name}
                className="bg-white rounded-2xl overflow-hidden border border-gray-200 shadow-sm hover:shadow-lg hover:-translate-y-1 transition"
              >

                <div className="h-52 bg-orange-100 flex items-center justify-center">
                  <span className="text-7xl">
                    {item.emoji}
                  </span>
                </div>

                <div className="p-6">

                  <h3 className="text-2xl font-bold text-gray-900">
                    {item.name}
                  </h3>

                  <p className="mt-3 text-gray-600 leading-6">
                    {item.description}
                  </p>

                  <Link
                    to="/order"
                    className="inline-block mt-6 bg-orange-600 text-white px-5 py-2.5 rounded-lg font-semibold hover:bg-orange-700 transition"
                  >
                    Order / Enquiry
                  </Link>

                </div>

              </div>
            ))}

          </div>

        </div>
      </section>


      {/* Bulk Order */}
      <section className="py-16 bg-gray-900">
        <div className="max-w-4xl mx-auto px-6 text-center text-white">

          <h2 className="text-4xl font-bold">
            Need Food for a Group?
          </h2>

          <p className="mt-4 text-gray-300 text-lg">
            We also accept party and bulk food orders.
          </p>

          <Link
            to="/bulk-order"
            className="inline-block mt-8 bg-orange-600 px-7 py-3 rounded-xl font-semibold hover:bg-orange-700"
          >
            Send Bulk Order Enquiry
          </Link>

        </div>
      </section>

    </main>
  );
}

export default TodaysSpecial;