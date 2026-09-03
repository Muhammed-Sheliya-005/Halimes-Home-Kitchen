import { Link } from "react-router-dom";

function Contact() {
  return (
    <main className="min-h-screen bg-[#fffaf5]">

      {/* =====================================================
          PAGE HEADER
      ===================================================== */}

      <section className="bg-[#fff1df] py-16">
        <div className="max-w-5xl mx-auto px-6 text-center">

          <p className="text-orange-600 font-semibold uppercase tracking-wide">
            Halima's Home Kitchen
          </p>

          <h1 className="mt-3 text-4xl md:text-5xl font-bold text-gray-900">
            Contact Us
          </h1>

          <p className="mt-4 text-lg text-gray-600">
            Have a question or want to place an order?
            <br className="hidden md:block" />
            We'd be happy to hear from you.
          </p>

        </div>
      </section>


      {/* =====================================================
          CONTACT INFORMATION + QUICK ACTIONS
      ===================================================== */}

      <section className="py-16">
        <div className="max-w-6xl mx-auto px-6">

          <div className="grid md:grid-cols-2 gap-8">


            {/* =================================================
                CONTACT INFORMATION
            ================================================= */}

            <div className="bg-gray-900 text-white rounded-2xl p-8">

              <h2 className="text-3xl font-bold">
                Get In Touch
              </h2>

              <p className="mt-3 text-gray-300 leading-7">
                For food orders, enquiries, catering requirements
                or party orders, feel free to contact us.
              </p>


              {/* Mobile */}

              <div className="mt-8">

                <p className="text-gray-400 text-sm">
                  Mobile
                </p>

                <p className="mt-1 text-lg font-semibold">
                  +91 9004013660
                </p>

                <a
                  href="tel:+91XXXXXXXXXX"
                  className="inline-block mt-3 bg-orange-600 text-white px-5 py-2 rounded-lg font-semibold hover:bg-orange-700"
                >
                  Call Us
                </a>

              </div>


              {/* Email */}

              <div className="mt-7">

                <p className="text-gray-400 text-sm">
                  Email
                </p>

                <p className="mt-1 text-lg font-semibold">
                  Jagralahamdan@2005gmail۔com
                </p>

                <a
                  href="mailto:yourmail@example.com"
                  className="inline-block mt-3 border border-gray-600 text-white px-5 py-2 rounded-lg font-semibold hover:bg-gray-800"
                >
                  Send Email
                </a>

              </div>


              {/* Location */}

              <div className="mt-7">

                <p className="text-gray-400 text-sm">
                  Location
                </p>

                <p className="mt-1 text-lg font-semibold">
                  Mumbai, Maharashtra
                </p>

              </div>

            </div>


            {/* =================================================
                QUICK ACTIONS
            ================================================= */}

            <div className="bg-white rounded-2xl p-8 border border-gray-200">

              <h2 className="text-3xl font-bold text-gray-900">
                How Can We Help?
              </h2>

              <p className="mt-3 text-gray-600">
                Choose an option below.
              </p>


              <div className="mt-7 space-y-4">


                {/* Regular Order */}

                <Link
                  to="/order"
                  className="block border border-gray-200 rounded-xl p-5 hover:border-orange-500 hover:bg-orange-50 transition"
                >

                  <div className="flex items-center gap-4">

                    <div className="w-12 h-12 rounded-lg bg-orange-100 flex items-center justify-center text-2xl">
                      🍽️
                    </div>

                    <div>

                      <h3 className="font-bold text-gray-900">
                        Place an Order
                      </h3>

                      <p className="text-sm text-gray-500 mt-1">
                        Order food for your regular meals.
                      </p>

                    </div>

                  </div>

                </Link>


                {/* Bulk Order */}

                <Link
                  to="/bulk-order"
                  className="block border border-gray-200 rounded-xl p-5 hover:border-orange-500 hover:bg-orange-50 transition"
                >

                  <div className="flex items-center gap-4">

                    <div className="w-12 h-12 rounded-lg bg-orange-100 flex items-center justify-center text-2xl">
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
                  className="block border border-gray-200 rounded-xl p-5 hover:border-orange-500 hover:bg-orange-50 transition"
                >

                  <div className="flex items-center gap-4">

                    <div className="w-12 h-12 rounded-lg bg-orange-100 flex items-center justify-center text-2xl">
                      📋
                    </div>

                    <div>

                      <h3 className="font-bold text-gray-900">
                        View Menu
                      </h3>

                      <p className="text-sm text-gray-500 mt-1">
                        Check our available homemade food.
                      </p>

                    </div>

                  </div>

                </Link>

              </div>

            </div>

          </div>

        </div>
      </section>


      {/* =====================================================
          SIMPLE CTA
      ===================================================== */}

      <section className="bg-orange-600 py-12">

        <div className="max-w-4xl mx-auto px-6 text-center text-white">

          <h2 className="text-3xl font-bold">
            Homemade Food, Made With Love ❤️
          </h2>

          <p className="mt-3 text-orange-100">
            Fresh food for everyday meals, family gatherings
            and special occasions.
          </p>

          <div className="mt-6 flex flex-col sm:flex-row justify-center gap-3">

            <Link
              to="/order"
              className="bg-white text-orange-600 px-6 py-3 rounded-lg font-bold hover:bg-orange-50"
            >
              Order Food
            </Link>

            <Link
              to="/bulk-order"
              className="border border-white text-white px-6 py-3 rounded-lg font-bold hover:bg-orange-700"
            >
              Bulk / Party Order
            </Link>

          </div>

        </div>

      </section>

    </main>
  );
}

export default Contact;