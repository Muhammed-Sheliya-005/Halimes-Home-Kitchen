import { useState } from "react";

function Order() {
  const [formData, setFormData] = useState({
    name: "",
    mobile: "",
    foodItem: "",
    quantity: "",
    date: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    console.log("Order Enquiry:", formData);

    alert("Your enquiry has been submitted successfully!");

    setFormData({
      name: "",
      mobile: "",
      foodItem: "",
      quantity: "",
      date: "",
      message: "",
    });
  };

  return (
    <main className="min-h-screen bg-[#fffaf5]">

      {/* Header */}
      <section className="bg-[#fff1df] py-16">
        <div className="max-w-4xl mx-auto px-6 text-center">

          <p className="text-orange-600 font-semibold uppercase tracking-wider">
            Halime's Home Kitchen
          </p>

          <h1 className="mt-3 text-5xl font-bold text-gray-900">
            Order / Enquiry
          </h1>

          <p className="mt-4 text-lg text-gray-600">
            Fill in your details and send us your food order enquiry.
          </p>

        </div>
      </section>


      {/* Form */}
      <section className="py-16">
        <div className="max-w-3xl mx-auto px-6">

          <div className="bg-white rounded-3xl shadow-lg border border-gray-200 p-8 md:p-10">

            <h2 className="text-2xl font-bold text-gray-900">
              Order Details
            </h2>

            <p className="mt-2 text-gray-500">
              Please provide the details below.
            </p>


            <form onSubmit={handleSubmit} className="mt-8 space-y-6">

              {/* Name */}
              <div>
                <label className="block font-semibold text-gray-700 mb-2">
                  Name
                </label>

                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter your name"
                  required
                  className="w-full border border-gray-300 rounded-xl px-4 py-3 outline-none focus:border-orange-500"
                />
              </div>


              {/* Mobile */}
              <div>
                <label className="block font-semibold text-gray-700 mb-2">
                  Mobile Number
                </label>

                <input
                  type="tel"
                  name="mobile"
                  value={formData.mobile}
                  onChange={handleChange}
                  placeholder="Enter mobile number"
                  required
                  className="w-full border border-gray-300 rounded-xl px-4 py-3 outline-none focus:border-orange-500"
                />
              </div>


              {/* Food Item */}
              <div>
                <label className="block font-semibold text-gray-700 mb-2">
                  Food Item
                </label>

                <input
                  type="text"
                  name="foodItem"
                  value={formData.foodItem}
                  onChange={handleChange}
                  placeholder="Example: Biryani"
                  required
                  className="w-full border border-gray-300 rounded-xl px-4 py-3 outline-none focus:border-orange-500"
                />
              </div>


              {/* Quantity */}
              <div>
                <label className="block font-semibold text-gray-700 mb-2">
                  Quantity
                </label>

                <input
                  type="number"
                  name="quantity"
                  value={formData.quantity}
                  onChange={handleChange}
                  placeholder="Example: 5"
                  min="1"
                  required
                  className="w-full border border-gray-300 rounded-xl px-4 py-3 outline-none focus:border-orange-500"
                />
              </div>


              {/* Date */}
              <div>
                <label className="block font-semibold text-gray-700 mb-2">
                  Required Date
                </label>

                <input
                  type="date"
                  name="date"
                  value={formData.date}
                  onChange={handleChange}
                  required
                  className="w-full border border-gray-300 rounded-xl px-4 py-3 outline-none focus:border-orange-500"
                />
              </div>


              {/* Message */}
              <div>
                <label className="block font-semibold text-gray-700 mb-2">
                  Additional Message
                </label>

                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Any special requirement?"
                  rows="4"
                  className="w-full border border-gray-300 rounded-xl px-4 py-3 outline-none focus:border-orange-500"
                />
              </div>


              <button
                type="submit"
                className="w-full bg-orange-600 text-white py-3.5 rounded-xl font-bold text-lg hover:bg-orange-700 transition"
              >
                Submit Order Enquiry
              </button>

            </form>

          </div>

        </div>
      </section>

    </main>
  );
}

export default Order;