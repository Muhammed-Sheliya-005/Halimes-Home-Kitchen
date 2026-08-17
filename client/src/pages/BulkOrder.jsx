import { useState } from "react";

function BulkOrder() {
  const [formData, setFormData] = useState({
    name: "",
    mobile: "",
    eventType: "",
    date: "",
    people: "",
    items: "",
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

    console.log("Bulk Order Enquiry:", formData);

    alert("Your bulk order enquiry has been submitted successfully!");

    setFormData({
      name: "",
      mobile: "",
      eventType: "",
      date: "",
      people: "",
      items: "",
      message: "",
    });
  };

  return (
    <main className="min-h-screen bg-[#fffaf5]">

      {/* Header */}
      <section className="bg-[#fff1df] py-16">
        <div className="max-w-4xl mx-auto px-6 text-center">

          <p className="text-orange-600 font-semibold uppercase tracking-wider">
            Catering & Bulk Orders
          </p>

          <h1 className="mt-3 text-5xl font-bold text-gray-900">
            Party / Bulk Order
          </h1>

          <p className="mt-4 text-lg text-gray-600">
            Planning a party, family function or event?
            Tell us your requirements.
          </p>

        </div>
      </section>


      {/* Form */}
      <section className="py-16">
        <div className="max-w-3xl mx-auto px-6">

          <div className="bg-white rounded-3xl shadow-lg border border-gray-200 p-8 md:p-10">

            <h2 className="text-2xl font-bold text-gray-900">
              Bulk Order Details
            </h2>

            <p className="mt-2 text-gray-500">
              Send us your requirements and we will contact you.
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


              {/* Event Type */}
              <div>
                <label className="block font-semibold text-gray-700 mb-2">
                  Event Type
                </label>

                <select
                  name="eventType"
                  value={formData.eventType}
                  onChange={handleChange}
                  required
                  className="w-full border border-gray-300 rounded-xl px-4 py-3 outline-none focus:border-orange-500 bg-white"
                >
                  <option value="">Select event type</option>
                  <option value="Birthday Party">Birthday Party</option>
                  <option value="Family Function">Family Function</option>
                  <option value="Small Event">Small Event</option>
                  <option value="Large Event">Large Event</option>
                  <option value="Other">Other</option>
                </select>
              </div>


              {/* Date */}
              <div>
                <label className="block font-semibold text-gray-700 mb-2">
                  Event Date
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


              {/* People */}
              <div>
                <label className="block font-semibold text-gray-700 mb-2">
                  Number of People / Boxes
                </label>

                <input
                  type="number"
                  name="people"
                  value={formData.people}
                  onChange={handleChange}
                  placeholder="Example: 50"
                  min="1"
                  required
                  className="w-full border border-gray-300 rounded-xl px-4 py-3 outline-none focus:border-orange-500"
                />
              </div>


              {/* Required Items */}
              <div>
                <label className="block font-semibold text-gray-700 mb-2">
                  Required Food Items
                </label>

                <textarea
                  name="items"
                  value={formData.items}
                  onChange={handleChange}
                  placeholder="Example: Biryani, Chicken Angara, Pulao..."
                  rows="4"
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
                  placeholder="Any additional requirement?"
                  rows="4"
                  className="w-full border border-gray-300 rounded-xl px-4 py-3 outline-none focus:border-orange-500"
                />
              </div>


              <button
                type="submit"
                className="w-full bg-orange-600 text-white py-3.5 rounded-xl font-bold text-lg hover:bg-orange-700 transition"
              >
                Submit Bulk Order Enquiry
              </button>

            </form>

          </div>

        </div>
      </section>


      {/* Bottom Info */}
      <section className="bg-gray-900 py-14">
        <div className="max-w-4xl mx-auto px-6 text-center text-white">

          <h2 className="text-3xl font-bold">
            Perfect for Every Occasion
          </h2>

          <p className="mt-4 text-gray-300 text-lg">
            Birthday parties • Family functions • Small events •
            Large orders
          </p>

        </div>
      </section>

    </main>
  );
}

export default BulkOrder;