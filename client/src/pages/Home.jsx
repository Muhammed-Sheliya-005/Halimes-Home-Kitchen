import { useEffect, useState } from "react";

function Home() {

  const [specialItems, setSpecialItems] = useState([]);
const [specialLoading, setSpecialLoading] = useState(true);

useEffect(() => {
  const fetchTodaysSpecial = async () => {
    try {
      const response = await fetch(
        "http://localhost:5001/api/menu"
      );

      const data = await response.json();

      const todaysSpecial = data.filter(
        (item) =>
          item.isTodaysSpecial === true &&
          item.available === true
      );

      setSpecialItems(todaysSpecial);
    } catch (error) {
      console.error(
        "Failed to fetch today's special:",
        error
      );
    } finally {
      setSpecialLoading(false);
    }
  };

  fetchTodaysSpecial();
}, []);

  return (
    <div className="min-h-screen bg-orange-50">

      {/* ================= HERO SECTION ================= */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="grid md:grid-cols-2 gap-12 items-center">

          {/* Left */}
          <div>

            <p className="text-orange-600 font-semibold mb-3">
              Homemade Food • Catering • Bulk Orders
            </p>

            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 leading-tight">
              Homemade Taste,
              <br />
              Made With Love ❤️
            </h1>

            <p className="mt-6 text-lg text-gray-600 max-w-xl leading-8">
              Freshly prepared homemade food for everyday meals,
              family gatherings, parties and special occasions.
              Taste the warmth of food made with care and love.
            </p>

            <div className="mt-8 flex gap-4">

              <a
                href="/menu"
                className="bg-orange-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-orange-700 transition"
              >
                View Menu
              </a>

              <a
                href="/bulk-order"
                className="border border-orange-600 text-orange-600 px-6 py-3 rounded-lg font-semibold hover:bg-orange-100 transition"
              >
                Party / Bulk Order
              </a>

            </div>

          </div>


          {/* Right - Food Image */}
          <div className="bg-white rounded-3xl shadow-lg p-5">
  <img
    src="/src/assets/halimes-home-kitchen.png"
    alt="Halime's Home Kitchen"
    className="w-full h-[500px] object-cover rounded-2xl"
  />
</div>

        </div>
      </section>


      {/* ================= TODAY'S SPECIAL ================= */}
      <section className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-6">

          <div className="text-center mb-10">

            <p className="text-orange-600 font-semibold">
              TODAY'S SPECIAL
            </p>

            <h2 className="text-4xl font-bold text-gray-900 mt-2">
              Today's Special
            </h2>

            <p className="text-gray-600 mt-3">
              Freshly prepared dishes available today.
            </p>

          </div>

          {specialLoading ? (
  <p className="text-center text-gray-500">
    Loading today's special...
  </p>
) : specialItems.length > 0 ? (
  <div className="grid md:grid-cols-3 gap-6">

    {specialItems.map((item) => (
      <FoodCard
        key={item._id}
        name={item.name}
        description={item.description}
        image={item.image}
        price={item.price}
      />
    ))}

  </div>
) : (
  <p className="text-center text-gray-500">
    No Today's Special available.
  </p>
)}

        </div>
      </section>


      {/* ================= WHY CHOOSE US ================= */}
      <section className="py-16 bg-orange-50">
        <div className="max-w-7xl mx-auto px-6">

          <div className="text-center mb-10">

            <h2 className="text-4xl font-bold text-gray-900">
              Why Choose Halime's?
            </h2>

          </div>

          <div className="grid md:grid-cols-3 gap-6">

            <Feature
              icon="🏠"
              title="Homemade Food"
              text="Freshly prepared food with a homemade taste."
            />

            <Feature
              icon="🍽️"
              title="Freshly Prepared"
              text="Food is prepared fresh for customers."
            />

            <Feature
              icon="🎉"
              title="Party & Bulk Orders"
              text="We accept orders for parties, events and gatherings."
            />

          </div>

        </div>
      </section>


      {/* ================= FOOTER ================= */}
      <footer className="bg-slate-950 text-white">

        <div className="max-w-7xl mx-auto px-6 py-16">

          <div className="grid md:grid-cols-3 gap-12 lg:gap-20">

            {/* ================= ABOUT ================= */}
            <div>

              <div className="flex items-center gap-3 mb-6">

                <div className="w-14 h-14 rounded-xl bg-orange-600 flex items-center justify-center text-2xl shadow-lg">
                  🍽️
                </div>

                <h2 className="text-2xl font-black">
                  Halime's Home Kitchen
                </h2>

              </div>

              <p className="text-gray-300 leading-8 max-w-md">
                Halime's Home Kitchen brings delicious homemade food
                prepared with care and love. We serve fresh meals for
                everyday dining, family gatherings, parties and special
                occasions.
              </p>

              <p className="text-gray-500 mt-6">
                Homemade food, made with love ❤️
              </p>

            </div>


            {/* ================= QUICK LINKS ================= */}
            <div>

              <h3 className="text-2xl font-bold">
                QUICK LINKS
              </h3>

              <div className="w-16 h-1 bg-orange-600 rounded-full mt-4 mb-7" />

              <div className="space-y-4">

                <a
                  href="/"
                  className="block text-gray-300 hover:text-orange-500 transition"
                >
                  › Home
                </a>

                <a
                  href="/menu"
                  className="block text-gray-300 hover:text-orange-500 transition"
                >
                  › Menu
                </a>

                <a
                  href="/todays-special"
                  className="block text-gray-300 hover:text-orange-500 transition"
                >
                  › Today's Special
                </a>

                <a
                  href="/friday-special"
                  className="block text-gray-300 hover:text-orange-500 transition"
                >
                  › Friday Special
                </a>

                <a
                  href="/bulk-order"
                  className="block text-gray-300 hover:text-orange-500 transition"
                >
                  › Bulk / Party Orders
                </a>

                <a
                  href="/contact"
                  className="block text-gray-300 hover:text-orange-500 transition"
                >
                  › Contact Us
                </a>

              </div>

            </div>


            {/* ================= CONTACT INFO ================= */}
            <div>

              <h3 className="text-2xl font-bold">
                CONTACT INFO
              </h3>

              <div className="w-16 h-1 bg-orange-600 rounded-full mt-4 mb-7" />


              {/* Location */}
              <div className="flex gap-4 mb-7">

                <div className="text-2xl">
                  📍
                </div>

                <div>

                  <h4 className="font-bold text-lg">
                    Location
                  </h4>

                  <p className="text-gray-300 mt-1 leading-7">
                    Mumbai, Maharashtra
                  </p>

                </div>

              </div>


              {/* Phone */}
              <div className="flex gap-4 mb-7">

                <div className="text-2xl">
                  📞
                </div>

                <div>

                  <h4 className="font-bold text-lg">
                    Phone
                  </h4>

                  <p className="text-gray-300 mt-1">
                    Contact us for orders & enquiries
                  </p>

                </div>

              </div>


              {/* Email */}
              <div className="flex gap-4">

                <div className="text-2xl">
                  ✉️
                </div>

                <div>

                  <h4 className="font-bold text-lg">
                    Email
                  </h4>

                  <p className="text-gray-300 mt-1">
                    Available through our Contact page
                  </p>

                </div>

              </div>

            </div>

          </div>

        </div>


        {/* ================= COPYRIGHT ================= */}
        <div className="border-t border-white/10">

          <div className="max-w-7xl mx-auto px-6 py-6">

            <div className="flex flex-col md:flex-row items-center justify-between gap-3">

              <p className="text-gray-500 text-sm text-center md:text-left">
                © 2026 Halime's Home Kitchen. All rights reserved.
              </p>

              <a
                href="/order"
                className="bg-orange-600 hover:bg-orange-500 px-5 py-2.5 rounded-lg font-semibold transition"
              >
                Order Now →
              </a>

            </div>

          </div>

        </div>

      </footer>

    </div>
  );
}


/* ================= FOOD CARD ================= */

function FoodCard({ name, description, image, price }) {
  return (
    <div className="bg-orange-50 rounded-2xl p-6 border border-orange-100 hover:shadow-lg hover:-translate-y-1 transition">

     {image ? (
  <img
    src={image}
    alt={name}
    className="w-full h-48 object-cover rounded-xl"
  />
) : (
  <div className="h-48 bg-orange-100 rounded-xl flex items-center justify-center">
    <span className="text-6xl">🍽️</span>
  </div>
)}

<h3 className="text-xl font-bold mt-5 text-gray-900">
  {name}
</h3>

{price !== undefined && (
  <p className="text-orange-600 font-bold mt-2">
    ₹{price}
  </p>
)}

      <h3 className="text-xl font-bold mt-5 text-gray-900">
        {name}
      </h3>

      <p className="text-gray-600 mt-2">
        {description}
      </p>

      <a
        href="/order"
        className="inline-block mt-4 text-orange-600 font-semibold hover:text-orange-700"
      >
        Order Now →
      </a>

    </div>
  );
}


/* ================= FEATURE CARD ================= */

function Feature({ icon, title, text }) {
  return (
    <div className="bg-white rounded-2xl p-8 text-center shadow-sm border border-orange-100 hover:shadow-lg hover:-translate-y-1 transition">

      <div className="text-5xl">
        {icon}
      </div>

      <h3 className="text-xl font-bold mt-4 text-gray-900">
        {title}
      </h3>

      <p className="text-gray-600 mt-2">
        {text}
      </p>

    </div>
  );
}


export default Home;