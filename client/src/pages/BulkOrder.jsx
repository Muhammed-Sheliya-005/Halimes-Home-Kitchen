import { useState } from "react";

function BulkOrder() {
  const [formData, setFormData] = useState({
    name: "",
    mobile: "",
    eventType: "",
    date: "",
    people: "",
    message: "",
  });

  const [foodName, setFoodName] = useState("");
  const [quantityKg, setQuantityKg] = useState(1);
  const [items, setItems] = useState([]);

  const [loading, setLoading] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  // =========================================================
  // HANDLE FORM INPUT
  // =========================================================

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // =========================================================
  // ADD FOOD ITEM
  // =========================================================

  const handleAddItem = () => {
    const name = foodName.trim();
    const kg = Number(quantityKg);

    if (!name) {
      setErrorMessage("Please enter a food item.");
      return;
    }

    if (!kg || kg <= 0) {
      setErrorMessage("Please enter a valid quantity in Kg.");
      return;
    }

    setErrorMessage("");

    // Check if same food item already exists
    const existingItem = items.find(
      (item) =>
        item.name.toLowerCase() === name.toLowerCase()
    );

    if (existingItem) {
      // Increase existing quantity
      setItems((previousItems) =>
        previousItems.map((item) =>
          item.name.toLowerCase() === name.toLowerCase()
            ? {
                ...item,
                quantityKg:
                  item.quantityKg + kg,
              }
            : item
        )
      );
    } else {
      // Add new item
      setItems((previousItems) => [
        ...previousItems,
        {
          name,
          quantityKg: kg,
        },
      ]);
    }

    setFoodName("");
    setQuantityKg(1);
  };

  // =========================================================
  // REMOVE FOOD ITEM
  // =========================================================

  const handleRemoveItem = (index) => {
    setItems((previousItems) =>
      previousItems.filter(
        (_, itemIndex) => itemIndex !== index
      )
    );
  };

  // =========================================================
  // UPDATE KG
  // =========================================================

  const handleQuantityChange = (index, newQuantity) => {
    const kg = Number(newQuantity);

    if (!kg || kg <= 0) {
      return;
    }

    setItems((previousItems) =>
      previousItems.map((item, itemIndex) =>
        itemIndex === index
          ? {
              ...item,
              quantityKg: kg,
            }
          : item
      )
    );
  };

  // =========================================================
  // SUBMIT BULK ORDER
  // =========================================================

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (items.length === 0) {
      setErrorMessage(
        "Please add at least one required food item."
      );
      return;
    }

    try {
      setLoading(true);
      setSuccessMessage("");
      setErrorMessage("");

      const bulkOrderData = {
        ...formData,
        people: Number(formData.people),
        items,
      };

      const response = await fetch(
        "http://localhost:5001/api/bulk-orders",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(bulkOrderData),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message ||
            "Failed to submit bulk order enquiry"
        );
      }

      setSuccessMessage(
        "Your bulk order enquiry has been submitted successfully! We will contact you soon."
      );

      // Reset form
      setFormData({
        name: "",
        mobile: "",
        eventType: "",
        date: "",
        people: "",
        message: "",
      });

      setFoodName("");
      setQuantityKg(1);
      setItems([]);
    } catch (error) {
      console.error(error);

      setErrorMessage(
        error.message ||
          "Something went wrong. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-[#fffaf5]">

      {/* =====================================================
          HEADER
      ===================================================== */}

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

      {/* =====================================================
          FORM
      ===================================================== */}

      <section className="py-16">

        <div className="max-w-3xl mx-auto px-6">

          <div className="bg-white rounded-3xl shadow-lg border border-gray-200 p-8 md:p-10">

            <h2 className="text-2xl font-bold text-gray-900">
              Bulk Order Details
            </h2>

            <p className="mt-2 text-gray-500">
              Send us your requirements and we will contact you.
            </p>

            {/* =================================================
                SUCCESS MESSAGE
            ================================================= */}

            {successMessage && (
              <div className="mt-6 bg-green-50 border border-green-200 text-green-700 rounded-xl p-4">

                <p className="font-semibold">
                  ✅ Enquiry Submitted Successfully!
                </p>

                <p className="text-sm mt-1">
                  {successMessage}
                </p>

              </div>
            )}

            {/* =================================================
                ERROR MESSAGE
            ================================================= */}

            {errorMessage && (
              <div className="mt-6 bg-red-50 border border-red-200 text-red-600 rounded-xl p-4">
                {errorMessage}
              </div>
            )}

            <form
              onSubmit={handleSubmit}
              className="mt-8 space-y-6"
            >

              {/* =================================================
                  NAME
              ================================================= */}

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

              {/* =================================================
                  MOBILE
              ================================================= */}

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

              {/* =================================================
                  EVENT TYPE
              ================================================= */}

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

                  <option value="">
                    Select event type
                  </option>

                  <option value="Birthday Party">
                    Birthday Party
                  </option>

                  <option value="Family Function">
                    Family Function
                  </option>

                  <option value="Small Event">
                    Small Event
                  </option>

                  <option value="Large Event">
                    Large Event
                  </option>

                  <option value="Other">
                    Other
                  </option>

                </select>

              </div>

              {/* =================================================
                  EVENT DATE
              ================================================= */}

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

              {/* =================================================
                  PEOPLE
              ================================================= */}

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

              {/* =================================================
                  REQUIRED FOOD ITEMS
              ================================================= */}

              <div>

                <label className="block font-semibold text-gray-700 mb-2">
                  Required Food Items
                </label>

                <div className="flex flex-col sm:flex-row gap-3">

                  <input
                    type="text"
                    value={foodName}
                    onChange={(e) =>
                      setFoodName(e.target.value)
                    }
                    placeholder="Example: Biryani"
                    className="flex-1 border border-gray-300 rounded-xl px-4 py-3 outline-none focus:border-orange-500"
                  />

                  <div className="flex gap-3">

                    <input
                      type="number"
                      min="0.1"
                      step="0.1"
                      value={quantityKg}
                      onChange={(e) =>
                        setQuantityKg(e.target.value)
                      }
                      placeholder="Kg"
                      className="w-28 border border-gray-300 rounded-xl px-4 py-3 outline-none focus:border-orange-500"
                    />

                    <button
                      type="button"
                      onClick={handleAddItem}
                      className="bg-orange-600 text-white px-5 py-3 rounded-xl font-semibold hover:bg-orange-700 whitespace-nowrap"
                    >
                      + Add Item
                    </button>

                  </div>

                </div>

                <p className="text-sm text-gray-500 mt-2">
                  Add each required food item with its quantity in Kg.
                </p>

              </div>

              {/* =================================================
                  ADDED ITEMS
              ================================================= */}

              {items.length > 0 && (
                <div className="border border-gray-200 rounded-xl p-5 bg-gray-50">

                  <h3 className="font-bold text-gray-900 text-lg mb-4">
                    Selected Food Items
                  </h3>

                  <div className="space-y-3">

                    {items.map((item, index) => (

                      <div
                        key={index}
                        className="bg-white border border-gray-200 rounded-lg p-4"
                      >

                        <div className="flex flex-col sm:flex-row sm:items-center gap-4">

                          {/* Food Name */}

                          <div className="flex-1">

                            <p className="font-semibold text-gray-900">
                              {item.name}
                            </p>

                          </div>

                          {/* Quantity */}

                          <div className="flex items-center gap-2">

                            <button
                              type="button"
                              onClick={() =>
                                handleQuantityChange(
                                  index,
                                  item.quantityKg - 0.5
                                )
                              }
                              disabled={
                                item.quantityKg <= 0.5
                              }
                              className="w-9 h-9 rounded-lg border border-gray-300 bg-white font-bold hover:bg-gray-100 disabled:opacity-40"
                            >
                              −
                            </button>

                            <input
                              type="number"
                              min="0.1"
                              step="0.1"
                              value={item.quantityKg}
                              onChange={(e) =>
                                handleQuantityChange(
                                  index,
                                  e.target.value
                                )
                              }
                              className="w-20 text-center border border-gray-300 rounded-lg px-2 py-2"
                            />

                            <span className="font-semibold text-gray-700">
                              Kg
                            </span>

                            <button
                              type="button"
                              onClick={() =>
                                handleQuantityChange(
                                  index,
                                  item.quantityKg + 0.5
                                )
                              }
                              className="w-9 h-9 rounded-lg border border-gray-300 bg-white font-bold hover:bg-gray-100"
                            >
                              +
                            </button>

                          </div>

                          {/* Remove */}

                          <button
                            type="button"
                            onClick={() =>
                              handleRemoveItem(index)
                            }
                            className="text-red-600 font-semibold hover:text-red-700"
                          >
                            Remove
                          </button>

                        </div>

                      </div>

                    ))}

                  </div>

                </div>
              )}

              {/* =================================================
                  ADDITIONAL MESSAGE
              ================================================= */}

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

              {/* =================================================
                  SUBMIT
              ================================================= */}

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-orange-600 text-white py-3.5 rounded-xl font-bold text-lg hover:bg-orange-700 transition disabled:opacity-50"
              >
                {loading
                  ? "Submitting..."
                  : "Submit Bulk Order Enquiry"}
              </button>

            </form>

          </div>

        </div>

      </section>

      {/* =====================================================
          BOTTOM INFO
      ===================================================== */}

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