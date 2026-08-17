import { Link } from "react-router-dom";

function Contact() {
  return (
    <main className="min-h-screen bg-[#fffaf5]">

      {/* Header */}
      <section className="bg-[#fff1df] py-16">
        <div className="max-w-5xl mx-auto px-6 text-center">

          <p className="text-orange-600 font-semibold uppercase tracking-wider">
            Halime's Home Kitchen
          </p>

          <h1 className="mt-3 text-5xl font-bold text-gray-900">
            Contact Us
          </h1>

          <p className="mt-4 text-lg text-gray-600">
            Have a question about our food or want to place an order?
            Get in touch with us.
          </p>

        </div>
      </section>


      {/* Contact Section */}
      <section className="py-20">
        <div className="max-w-6xl mx-auto px-6">

          <div className="grid md:grid-cols-2 gap-8">

            {/* Contact Information */}
            <div className="bg-gray-900 text-white rounded-3xl p-8 md:p-10">

              <p className="text-orange-400 font-semibold uppercase tracking-wider">
                Get In Touch
              </p>

              <h2 className="mt-3 text-3xl font-bold">
                We'd Love to Hear From You
              </h2>

              <p className="mt-4 text-gray-300 leading-7">
                For food orders, enquiries, catering requirements or
                party orders, feel free to contact Halime's Home Kitchen.
              </p>


              {/* Mobile */}
              <div className="mt-10">
                <p className="text-gray-400 text-sm">
                  Mobile
                </p>

                <p className="mt-1 text-lg font-semibold">
                  +91 XXXXX XXXXX
                </p>
              </div>


              {/* Email */}
              <div className="mt-6">
                <p className="text-gray-400 text-sm">
                  Email
                </p>

                <p className="mt-1 text-lg font-semibold">
                  yourmail@example.com
                </p>
              </div>


              {/* Location */}
              <div className="mt-6">
                <p className="text-gray-400 text-sm">
                  Location
                </p>

                <p className="mt-1 text-lg font-semibold">
                  Mumbai, Maharashtra
                </p>
              </div>

            </div>


            {/* Quick Actions */}
            <div className="bg-white rounded-3xl p-8 md:p-10 border border-gray-200 shadow-sm">

              <h2 className="text-3xl font-bold text-gray-900">
                How Can We Help?
              </h2>

              <p className="mt-3 text-gray-600">
                Choose what you would like to do.
              </p>


              <div className="mt-8 space-y-4">

                {/* Order */}
                <Link
                  to="/order"
                  className="block border border-gray-200 rounded-2xl p-5 hover:border-orange-500 hover:shadow-md transition"
                >
                  <div className="flex items-center gap-4">

                    <div className="w-12 h-12 rounded-xl bg-orange-100 flex items-center justify-center text-2xl">
                      🍽️
                    </div>

                    <div>
                      <h3 className="font-bold text-gray-900">
                        Place an Order
                      </h3>

                      <p className="text-sm text-gray-500 mt-1">
                        Send us your regular food order enquiry.
                      </p>
                    </div>

                  </div>
                </Link>


                {/* Bulk */}
                <Link
                  to="/bulk-order"
                  className="block border border-gray-200 rounded-2xl p-5 hover:border-orange-500 hover:shadow-md transition"
                >
                  <div className="flex items-center gap-4">

                    <div className="w-12 h-12 rounded-xl bg-orange-100 flex items-center justify-center text-2xl">
                      🎉
                    </div>

                    <div>
                      <h3 className="font-bold text-gray-900">
                        Party / Bulk Order
                      </h3>

                      <p className="text-sm text-gray-500 mt-1">
                        Planning a party or large food order?
                      </p>
                    </div>

                  </div>
                </Link>


                {/* Menu */}
                <Link
                  to="/menu"
                  className="block border border-gray-200 rounded-2xl p-5 hover:border-orange-500 hover:shadow-md transition"
                >
                  <div className="flex items-center gap-4">

                    <div className="w-12 h-12 rounded-xl bg-orange-100 flex items-center justify-center text-2xl">
                      📋
                    </div>

                    <div>
                      <h3 className="font-bold text-gray-900">
                        View Menu
                      </h3>

                      <p className="text-sm text-gray-500 mt-1">
                        Explore our homemade food menu.
                      </p>
                    </div>

                  </div>
                </Link>

              </div>

            </div>

          </div>

        </div>
      </section>


      {/* Bottom CTA */}
      <section className="bg-orange-600 py-14">
        <div className="max-w-4xl mx-auto px-6 text-center text-white">

          <h2 className="text-3xl md:text-4xl font-bold">
            Homemade Food, Made With Love ❤️
          </h2>

          <p className="mt-4 text-orange-100 text-lg">
            Fresh food for everyday meals, family gatherings and special occasions.
          </p>

          <Link
            to="/order"
            className="inline-block mt-7 bg-white text-orange-600 px-7 py-3 rounded-xl font-bold hover:bg-orange-50 transition"
          >
            Order Now
          </Link>

        </div>
      </section>

    </main>
  );
}

export default Contact;