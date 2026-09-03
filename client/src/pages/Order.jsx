import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function Order() {
  const navigate = useNavigate();

  const [menuItems, setMenuItems] = useState([]);

  // Currently selected food
  const [selectedItem, setSelectedItem] = useState("");
  const [quantity, setQuantity] = useState(1);

  // Multiple items added to order
  const [orderItems, setOrderItems] = useState([]);

  // Customer details
  const [customerName, setCustomerName] = useState("");
  const [mobile, setMobile] = useState("");
  const [address, setAddress] = useState("");

  // UI states
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [placedOrder, setPlacedOrder] = useState(null);
  const [copied, setCopied] = useState(false);

  // =========================================================
  // FETCH MENU
  // =========================================================

  useEffect(() => {
    const fetchMenu = async () => {
      try {
        const response = await fetch(
          "http://localhost:5001/api/menu"
        );

        if (!response.ok) {
          throw new Error("Failed to fetch menu");
        }

        const data = await response.json();

        const availableItems = data.filter(
          (item) => item.available === true
        );

        setMenuItems(availableItems);
      } catch (error) {
        console.error("Failed to fetch menu:", error);

        setMessage(
          "Unable to load food items. Please try again."
        );
      }
    };

    fetchMenu();
  }, []);

  // =========================================================
  // SELECTED FOOD
  // =========================================================

  const selectedFood = menuItems.find(
    (item) => item._id === selectedItem
  );

  // =========================================================
  // ADD FOOD ITEM
  // =========================================================

  const handleAddItem = () => {
    if (!selectedFood) {
      setMessage("Please select a food item.");
      return;
    }

    const selectedQuantity = Number(quantity);

    if (!selectedQuantity || selectedQuantity < 1) {
      setMessage("Please enter a valid quantity.");
      return;
    }

    setMessage("");

    // Check if same item is already added
    const existingItem = orderItems.find(
      (item) => item.menuItem === selectedFood._id
    );

    if (existingItem) {
      // If item already exists, increase its quantity
      setOrderItems((previousItems) =>
        previousItems.map((item) =>
          item.menuItem === selectedFood._id
            ? {
                ...item,
                quantity:
                  item.quantity + selectedQuantity,
              }
            : item
        )
      );
    } else {
      // Add new item
      setOrderItems((previousItems) => [
        ...previousItems,
        {
          menuItem: selectedFood._id,
          name: selectedFood.name,
          price: selectedFood.price,
          quantity: selectedQuantity,
        },
      ]);
    }

    // Reset selection
    setSelectedItem("");
    setQuantity(1);
  };

  // =========================================================
  // REMOVE ITEM
  // =========================================================

  const handleRemoveItem = (menuItemId) => {
    setOrderItems((previousItems) =>
      previousItems.filter(
        (item) => item.menuItem !== menuItemId
      )
    );
  };

  // =========================================================
  // UPDATE ITEM QUANTITY
  // =========================================================

  const handleQuantityChange = (
    menuItemId,
    newQuantity
  ) => {
    const quantityValue = Number(newQuantity);

    if (quantityValue < 1) {
      return;
    }

    setOrderItems((previousItems) =>
      previousItems.map((item) =>
        item.menuItem === menuItemId
          ? {
              ...item,
              quantity: quantityValue,
            }
          : item
      )
    );
  };

  // =========================================================
  // TOTAL AMOUNT
  // =========================================================

  const totalAmount = orderItems.reduce(
    (total, item) => {
      return (
        total +
        Number(item.price) * Number(item.quantity)
      );
    },
    0
  );

  // =========================================================
  // PLACE ORDER
  // =========================================================

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (orderItems.length === 0) {
      setMessage(
        "Please add at least one food item to your order."
      );
      return;
    }

    try {
      setLoading(true);
      setMessage("");
      setPlacedOrder(null);
      setCopied(false);

      const orderData = {
        customerName,
        mobile,
        address,

        items: orderItems,

        totalAmount,
      };

      const response = await fetch(
        "http://localhost:5001/api/orders",
        {
          method: "POST",

          headers: {
            "Content-Type": "application/json",
          },

          body: JSON.stringify(orderData),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || "Failed to place order"
        );
      }

      // Save successfully placed order
      setPlacedOrder(data.order);

      setMessage("");

      // Reset customer details
      setCustomerName("");
      setMobile("");
      setAddress("");

      // Reset food selection
      setSelectedItem("");
      setQuantity(1);
      setOrderItems([]);

      // Scroll to confirmation
      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
    } catch (error) {
      console.error(error);

      setMessage(
        error.message || "Something went wrong."
      );
    } finally {
      setLoading(false);
    }
  };

  // =========================================================
  // COPY ORDER ID
  // =========================================================

  const handleCopyOrderId = async () => {
    if (!placedOrder?._id) {
      return;
    }

    try {
      await navigator.clipboard.writeText(
        placedOrder._id
      );

      setCopied(true);

      setTimeout(() => {
        setCopied(false);
      }, 2000);
    } catch (error) {
      console.error(
        "Failed to copy Order ID:",
        error
      );
    }
  };

  // =========================================================
  // RETURN
  // =========================================================

  return (
    <main className="min-h-screen bg-[#fffaf5] px-6 py-12">

      <div className="max-w-3xl mx-auto">

        {/* =====================================================
            ORDER CONFIRMATION
        ===================================================== */}

        {placedOrder && (
          <div className="bg-white border border-green-200 rounded-2xl p-6 md:p-8 shadow-sm mb-8">

            <div className="text-center">

              <div className="text-5xl mb-4">
                ✅
              </div>

              <h2 className="text-3xl font-bold text-gray-900">
                Order Placed Successfully!
              </h2>

              <p className="text-gray-600 mt-2">
                Thank you for ordering from
                Halima's Home Kitchen.
              </p>

            </div>

            {/* Order ID */}

            <div className="mt-6 bg-orange-50 rounded-xl p-5">

              <p className="text-sm text-gray-500 text-center">
                Your Order ID
              </p>

              <p className="text-lg md:text-xl font-bold text-gray-900 text-center break-all mt-2">
                {placedOrder._id}
              </p>

              <div className="flex flex-col sm:flex-row gap-3 mt-4">

                <button
                  type="button"
                  onClick={handleCopyOrderId}
                  className="flex-1 border border-orange-600 text-orange-600 px-4 py-3 rounded-lg font-semibold hover:bg-orange-50"
                >
                  {copied
                    ? "✓ Order ID Copied"
                    : "Copy Order ID"}
                </button>

                <button
                  type="button"
                  onClick={() =>
                    navigate("/order-status")
                  }
                  className="flex-1 bg-orange-600 text-white px-4 py-3 rounded-lg font-semibold hover:bg-orange-700"
                >
                  Check Order Status
                </button>

              </div>

            </div>

            <div className="mt-5 bg-yellow-50 border border-yellow-200 text-yellow-800 rounded-lg p-4 text-sm">
              Please save your Order ID. You can use it
              anytime to check your order status.
            </div>

          </div>
        )}

        {/* =====================================================
            HEADING
        ===================================================== */}

        {!placedOrder && (
          <div className="text-center mb-10">

            <p className="text-orange-600 font-semibold">
              Order Food
            </p>

            <h1 className="text-4xl font-bold text-gray-900 mt-2">
              Place Your Order 🍽️
            </h1>

            <p className="text-gray-600 mt-3">
              Fresh homemade food delivered from
              Halima's Home Kitchen.
            </p>

          </div>
        )}

        {/* =====================================================
            ERROR MESSAGE
        ===================================================== */}

        {message && (
          <div className="mb-5 bg-red-50 border border-red-200 text-red-600 rounded-lg p-4">
            {message}
          </div>
        )}

        {/* =====================================================
            ORDER FORM
        ===================================================== */}

        {!placedOrder && (
          <form
            onSubmit={handleSubmit}
            className="bg-white border border-gray-200 rounded-2xl p-6 md:p-8 shadow-sm"
          >

            {/* =================================================
                CUSTOMER DETAILS
            ================================================= */}

            <h2 className="text-2xl font-bold text-gray-900 mb-5">
              Customer Details
            </h2>

            <div className="space-y-4">

              <input
                type="text"
                placeholder="Full Name"
                value={customerName}
                onChange={(e) =>
                  setCustomerName(e.target.value)
                }
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-orange-500"
              />

              <input
                type="tel"
                placeholder="Mobile Number"
                value={mobile}
                onChange={(e) =>
                  setMobile(e.target.value)
                }
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-orange-500"
              />

              <textarea
                placeholder="Delivery Address"
                value={address}
                onChange={(e) =>
                  setAddress(e.target.value)
                }
                required
                rows="3"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-orange-500"
              />

            </div>

            {/* =================================================
                FOOD SELECTION
            ================================================= */}

            <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-5">
              Select Food
            </h2>

            <div className="space-y-4">

              {/* Food Dropdown */}

              <select
                value={selectedItem}
                onChange={(e) =>
                  setSelectedItem(e.target.value)
                }
                className="w-full px-4 py-3 border border-gray-300 rounded-lg bg-white outline-none focus:ring-2 focus:ring-orange-500"
              >

                <option value="">
                  Select Food Item
                </option>

                {menuItems.map((item) => (
                  <option
                    key={item._id}
                    value={item._id}
                  >
                    {item.name} - ₹{item.price}
                  </option>
                ))}

              </select>

              {/* Quantity + Add Button */}

              <div className="flex flex-col sm:flex-row gap-3">

                <input
                  type="number"
                  min="1"
                  value={quantity}
                  onChange={(e) =>
                    setQuantity(e.target.value)
                  }
                  placeholder="Quantity"
                  className="flex-1 px-4 py-3 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-orange-500"
                />

                <button
                  type="button"
                  onClick={handleAddItem}
                  className="bg-orange-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-orange-700"
                >
                  + Add Item
                </button>

              </div>

            </div>

            {/* =================================================
                SELECTED ITEMS
            ================================================= */}

            {orderItems.length > 0 && (
              <div className="mt-8">

                <h3 className="text-xl font-bold text-gray-900 mb-4">
                  Your Order
                </h3>

                <div className="space-y-3">

                  {orderItems.map((item) => (

                    <div
                      key={item.menuItem}
                      className="border border-gray-200 rounded-xl p-4 bg-gray-50"
                    >

                      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">

                        {/* Item Details */}

                        <div className="flex-1">

                          <h4 className="font-bold text-gray-900">
                            {item.name}
                          </h4>

                          <p className="text-sm text-gray-500 mt-1">
                            ₹{item.price} × {item.quantity}
                          </p>

                        </div>

                        {/* Quantity */}

                        <div className="flex items-center gap-2">

                          <button
                            type="button"
                            onClick={() =>
                              handleQuantityChange(
                                item.menuItem,
                                item.quantity - 1
                              )
                            }
                            disabled={item.quantity <= 1}
                            className="w-9 h-9 rounded-lg border border-gray-300 bg-white font-bold hover:bg-gray-100 disabled:opacity-40"
                          >
                            −
                          </button>

                          <span className="w-10 text-center font-semibold">
                            {item.quantity}
                          </span>

                          <button
                            type="button"
                            onClick={() =>
                              handleQuantityChange(
                                item.menuItem,
                                item.quantity + 1
                              )
                            }
                            className="w-9 h-9 rounded-lg border border-gray-300 bg-white font-bold hover:bg-gray-100"
                          >
                            +
                          </button>

                        </div>

                        {/* Item Total */}

                        <div className="font-bold text-orange-600 min-w-[90px] text-right">
                          ₹
                          {item.price *
                            item.quantity}
                        </div>

                        {/* Remove */}

                        <button
                          type="button"
                          onClick={() =>
                            handleRemoveItem(
                              item.menuItem
                            )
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
                TOTAL
            ================================================= */}

            <div className="mt-8 bg-orange-50 rounded-xl p-5 flex items-center justify-between">

              <span className="text-lg font-semibold text-gray-700">
                Total Amount
              </span>

              <span className="text-2xl font-bold text-orange-600">
                ₹{totalAmount}
              </span>

            </div>

            {/* =================================================
                SUBMIT
            ================================================= */}

            <button
              type="submit"
              disabled={
                loading || orderItems.length === 0
              }
              className="w-full mt-6 bg-orange-600 text-white py-3 rounded-lg font-semibold hover:bg-orange-700 disabled:opacity-50"
            >
              {loading
                ? "Placing Order..."
                : "Place Order"}
            </button>

          </form>
        )}

      </div>

    </main>
  );
}

export default Order;