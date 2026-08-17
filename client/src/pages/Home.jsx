function Home() {
  return (
    <div className="min-h-screen bg-orange-50">

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="grid md:grid-cols-2 gap-12 items-center">

          {/* Left */}
          <div>
            <p className="text-orange-600 font-semibold mb-3">
              Homemade Food • Catering • Bulk Orders
            </p>

            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 leading-tight">
              Delicious Food,
              <br />
              Made With Love ❤️
            </h1>

            <p className="mt-6 text-lg text-gray-600 max-w-xl">
              Enjoy delicious homemade food from Halime's Home Kitchen.
              Perfect for everyday meals, family gatherings, parties and
              special occasions.
            </p>

            <div className="mt-8 flex gap-4">
              <a
                href="/menu"
                className="bg-orange-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-orange-700"
              >
                View Menu
              </a>

              <a
                href="/bulk-order"
                className="border border-orange-600 text-orange-600 px-6 py-3 rounded-lg font-semibold hover:bg-orange-100"
              >
                Party / Bulk Order
              </a>
            </div>
          </div>

          {/* Right */}
          <div className="bg-white rounded-3xl shadow-lg p-8">
            <div className="aspect-square bg-orange-100 rounded-2xl flex items-center justify-center">
              <span className="text-8xl">🍛</span>
            </div>
          </div>

        </div>
      </section>


      {/* Today's Special */}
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

          <div className="grid md:grid-cols-3 gap-6">

            <FoodCard
              name="Chicken Angara"
              description="Spicy and flavorful chicken dish."
            />

            <FoodCard
              name="Biryani"
              description="Aromatic rice cooked with delicious spices."
            />

            <FoodCard
              name="Mutton Korma"
              description="Rich and traditional mutton curry."
            />

          </div>
        </div>
      </section>


      {/* Why Choose Us */}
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


      {/* Bulk Order CTA */}
      <section className="bg-orange-600 py-16 text-white">
        <div className="max-w-5xl mx-auto px-6 text-center">

          <h2 className="text-4xl font-bold">
            Planning a Party or Event?
          </h2>

          <p className="mt-4 text-lg text-orange-100">
            Let us handle the food while you enjoy your event.
          </p>

          <a
            href="/bulk-order"
            className="inline-block mt-8 bg-white text-orange-600 px-7 py-3 rounded-lg font-semibold hover:bg-orange-50"
          >
            Send Bulk Order Enquiry
          </a>

        </div>
      </section>

    </div>
  );
}


function FoodCard({ name, description }) {
  return (
    <div className="bg-orange-50 rounded-2xl p-6">
      <div className="h-48 bg-orange-100 rounded-xl flex items-center justify-center">
        <span className="text-6xl">🍽️</span>
      </div>

      <h3 className="text-xl font-bold mt-5">
        {name}
      </h3>

      <p className="text-gray-600 mt-2">
        {description}
      </p>

      <a
        href="/order"
        className="inline-block mt-4 text-orange-600 font-semibold"
      >
        Order Now →
      </a>
    </div>
  );
}


function Feature({ icon, title, text }) {
  return (
    <div className="bg-white rounded-2xl p-8 text-center shadow-sm">
      <div className="text-5xl">
        {icon}
      </div>

      <h3 className="text-xl font-bold mt-4">
        {title}
      </h3>

      <p className="text-gray-600 mt-2">
        {text}
      </p>
    </div>
  );
}


export default Home;