import { Link } from "react-router-dom";

const fridayMenu = [
  {
    name: "Dal Gosht",
    description: "Traditional dal cooked with tender mutton and homemade spices.",
    emoji: "🥘",
  },
  {
    name: "Nihari",
    description: "Slow-cooked mutton preparation with rich traditional flavors.",
    emoji: "🍲",
  },
  {
    name: "Mutton Korma",
    description: "Rich and flavorful mutton curry prepared with aromatic spices.",
    emoji: "🍛",
  },
  {
    name: "Kabab",
    description: "Delicious homemade kababs prepared with flavorful spices.",
    emoji: "🍢",
  },
  {
    name: "Khichda",
    description: "Traditional and comforting homemade khichda.",
    emoji: "🥣",
  },
];

function FridaySpecial() {
  return (
    <main className="min-h-screen bg-[#fffaf5]">

      {/* Header */}
      <section className="bg-[#fff1df] py-16">
        <div className="max-w-7xl mx-auto px-6 text-center">

          <span className="inline-block bg-orange-600 text-white px-5 py-2 rounded-full text-sm font-semibold">
            EVERY FRIDAY
          </span>

          <h1 className="mt-5 text-5xl font-bold text-gray-900">
            Friday Special
          </h1>

          <p className="mt-4 max-w-2xl mx-auto text-lg text-gray-600">
            Enjoy our special Friday menu, freshly prepared with
            traditional homemade flavors.
          </p>

        </div>
      </section>


      {/* Friday Menu */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6">

          <div className="text-center mb-12">
            <p className="text-orange-600 font-semibold uppercase tracking-wider">
              Special Menu
            </p>

            <h2 className="mt-2 text-4xl font-bold text-gray-900">
              Friday's Delicious Selection
            </h2>
          </div>


          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-7">

            {fridayMenu.map((item) => (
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


      {/* CTA */}
      <section className="bg-gray-900 py-16">
        <div className="max-w-4xl mx-auto px-6 text-center text-white">

          <h2 className="text-4xl font-bold">
            Want to Order for Friday?
          </h2>

          <p className="mt-4 text-gray-300 text-lg">
            Place your order or send us an enquiry.
          </p>

          <div className="mt-8 flex justify-center gap-4 flex-wrap">

            <Link
              to="/order"
              className="bg-orange-600 px-7 py-3 rounded-xl font-semibold hover:bg-orange-700"
            >
              Order Now
            </Link>

            <Link
              to="/bulk-order"
              className="border border-white px-7 py-3 rounded-xl font-semibold hover:bg-white hover:text-gray-900"
            >
              Party / Bulk Order
            </Link>

          </div>

        </div>
      </section>

    </main>
  );
}

export default FridaySpecial;