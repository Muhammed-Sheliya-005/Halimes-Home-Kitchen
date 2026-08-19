import { useState } from "react";

function OrderStatus() {
  const [orderId, setOrderId] = useState("");
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleCheckStatus = async (e) => {
    e.preventDefault();

    if (!orderId.trim()) {
      setError("Please enter your Order ID.");
      return;
    }

    try {
      setLoading(true);
      setError("");
      setOrder(null);

      const response = await fetch(
        `http://localhost:5001/api/orders/${orderId.trim()}`
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || "Order not found."
        );
      }

      setOrder(data.order || data);
    } catch (error) {
      console.error(error);
      setError(error.message || "Unable to find order.");
    } finally {
      setLoading(false);
    }
  };

  const getStatusStep = (status) => {
    const steps = [
      "Pending",
      "Confirmed",
      "Preparing",
      "Completed",
    ];

    return steps.indexOf(status);
  };

  const currentStep = order
    ? getStatusStep(order.status)
    : -1;

  return (
    <main className="min-h-screen bg-[#fffaf5] px-6 py-12">

      <div className="max-w-2xl mx-auto">

        {/* Heading */}

        <div className="text-center mb-10">

          <p className="text-orange-600 font-semibold">
            Track Your Order
          </p>

          <h1 className="text-4xl font-bold text-gray-900 mt-2">
            Order Status 📦
          </h1>

          <p className="text-gray-600 mt-3">
            Enter your Order ID to check your order status.
          </p>

        </div>

        {/* Search Form */}

        <form
          onSubmit={handleCheckStatus}
          className="bg-white border border-gray-200 rounded-2xl p-6 md:p-8 shadow-sm"
        >

          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Order ID
          </label>

          <input
            type="text"
            value={orderId}
            onChange={(e) => setOrderId(e.target.value)}
            placeholder="Enter your Order ID"
            className="w-full px-4 py-3 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-orange-500"
          />

          <button
            type="submit"
            disabled={loading}
            className="w-full mt-4 bg-orange-600 text-white py-3 rounded-lg font-semibold hover:bg-orange-700 disabled:opacity-50"
          >
            {loading ? "Checking..." : "Check Order Status"}
          </button>

        </form>

        {/* Error */}

        {error && (
          <div className="mt-5 bg-red-50 border border-red-200 text-red-600 rounded-lg p-4">
            {error}
          </div>
        )}

        {/* Order Details */}

        {order && (
          <div className="mt-6 bg-white border border-gray-200 rounded-2xl p-6 md:p-8 shadow-sm">

            <div className="flex items-center justify-between mb-6">

              <div>
                <p className="text-sm text-gray-500">
                  Customer
                </p>

                <h2 className="text-xl font-bold text-gray-900">
                  {order.customerName}
                </h2>
              </div>

              <div className="text-right">

                <p className="text-sm text-gray-500">
                  Order ID
                </p>

                <p className="text-sm font-semibold text-gray-900 break-all">
                  {order._id}
                </p>

              </div>

            </div>

            {/* Current Status */}

            <div className="bg-orange-50 rounded-xl p-5 mb-6 text-center">

              <p className="text-gray-600">
                Current Status
              </p>

              <p className="text-2xl font-bold text-orange-600 mt-1">
                {order.status || "Pending"}
              </p>

            </div>

            {/* Status Progress */}

            <div>

              <h3 className="text-lg font-bold text-gray-900 mb-5">
                Order Progress
              </h3>

              <div className="space-y-4">

                {[
                  "Pending",
                  "Confirmed",
                  "Preparing",
                  "Completed",
                ].map((status, index) => {

                  const isCompleted =
                    currentStep >= index;

                  const isCurrent =
                    currentStep === index;

                  return (
                    <div
                      key={status}
                      className="flex items-center gap-4"
                    >

                      <div
                        className={`w-9 h-9 rounded-full flex items-center justify-center font-bold ${
                          isCompleted
                            ? "bg-orange-600 text-white"
                            : "bg-gray-200 text-gray-500"
                        }`}
                      >
                        {isCompleted ? "✓" : index + 1}
                      </div>

                      <div>

                        <p
                          className={`font-semibold ${
                            isCurrent
                              ? "text-orange-600"
                              : isCompleted
                              ? "text-gray-900"
                              : "text-gray-400"
                          }`}
                        >
                          {status}
                        </p>

                        {isCurrent && (
                          <p className="text-sm text-gray-500">
                            Your order is currently here.
                          </p>
                        )}

                      </div>

                    </div>
                  );
                })}

              </div>

            </div>

            {/* Cancelled */}

            {order.status === "Cancelled" && (
              <div className="mt-6 bg-red-50 border border-red-200 text-red-600 rounded-lg p-4">
                This order has been cancelled.
              </div>
            )}

            {/* Order Items */}

            {order.items &&
              order.items.length > 0 && (
                <div className="border-t border-gray-200 mt-6 pt-6">

                  <h3 className="text-lg font-bold text-gray-900 mb-4">
                    Ordered Items
                  </h3>

                  <div className="space-y-2">

                    {order.items.map((item, index) => (
                      <div
                        key={item._id || index}
                        className="flex justify-between bg-gray-50 rounded-lg px-4 py-3"
                      >

                        <span className="font-medium text-gray-900">
                          {item.name || "Food Item"}
                        </span>

                        <span className="font-semibold text-gray-700">
                          × {item.quantity || 1}
                        </span>

                      </div>
                    ))}

                  </div>

                  <div className="flex justify-between mt-5 pt-5 border-t border-gray-200">

                    <span className="font-semibold text-gray-700">
                      Total Amount
                    </span>

                    <span className="text-xl font-bold text-orange-600">
                      ₹{order.totalAmount || 0}
                    </span>

                  </div>

                </div>
              )}

          </div>
        )}

      </div>

    </main>
  );
}

export default OrderStatus;