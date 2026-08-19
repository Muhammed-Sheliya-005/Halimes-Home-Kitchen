import { useEffect, useState } from "react";

function AdminDashboard() {
  const admin = JSON.parse(localStorage.getItem("admin"));

  const [menuItems, setMenuItems] = useState([]);
  const [orders, setOrders] = useState([]);
  const [bulkOrders, setBulkOrders] = useState([]);

  const [loading, setLoading] = useState(true);
  const [ordersLoading, setOrdersLoading] = useState(true);
  const [bulkOrdersLoading, setBulkOrdersLoading] = useState(true);

  const [showForm, setShowForm] = useState(false);
  const [saving, setSaving] = useState(false);

  const [error, setError] = useState("");
  const [ordersError, setOrdersError] = useState("");
  const [bulkOrdersError, setBulkOrdersError] = useState("");

  const [editingItem, setEditingItem] = useState(null);

  const [formData, setFormData] = useState({
    name: "",
    description: "",
    category: "",
    price: "",
    image: "",
    available: true,
    isTodaysSpecial: false,
    isFridaySpecial: false,
  });

  // =========================================================
  // FETCH MENU
  // =========================================================

  const fetchMenu = async () => {
    try {
      const response = await fetch(
        "http://localhost:5001/api/menu"
      );

      if (!response.ok) {
        throw new Error("Failed to fetch menu");
      }

      const data = await response.json();

      setMenuItems(data);
    } catch (error) {
      console.error(error);
      setError("Unable to load menu items.");
    } finally {
      setLoading(false);
    }
  };

  // =========================================================
  // FETCH ORDERS
  // =========================================================

  const fetchOrders = async () => {
    try {
      setOrdersError("");

      const response = await fetch(
        "http://localhost:5001/api/orders"
      );

      if (!response.ok) {
        throw new Error("Failed to fetch orders");
      }

      const data = await response.json();

      setOrders(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error(error);
      setOrdersError("Unable to load orders.");
    } finally {
      setOrdersLoading(false);
    }
  };

  // =========================================================
  // FETCH BULK ORDERS
  // =========================================================

  const fetchBulkOrders = async () => {
    try {
      setBulkOrdersError("");

      const response = await fetch(
        "http://localhost:5001/api/bulk-orders"
      );

      if (!response.ok) {
        throw new Error("Failed to fetch bulk orders");
      }

      const data = await response.json();

      setBulkOrders(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error(error);
      setBulkOrdersError(
        "Unable to load bulk order enquiries."
      );
    } finally {
      setBulkOrdersLoading(false);
    }
  };

  // =========================================================
  // INITIAL LOAD
  // =========================================================

  useEffect(() => {
    fetchMenu();
    fetchOrders();
    fetchBulkOrders();
  }, []);

  // =========================================================
  // HANDLE INPUTS
  // =========================================================

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;

    setFormData((previousData) => ({
      ...previousData,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  // =========================================================
  // ADD / UPDATE MENU
  // =========================================================

  const handleSubmit = async (e) => {
    e.preventDefault();

    setSaving(true);
    setError("");

    try {
      const url = editingItem
        ? `http://localhost:5001/api/menu/${editingItem._id}`
        : "http://localhost:5001/api/menu";

      const method = editingItem ? "PUT" : "POST";

      const response = await fetch(url, {
        method,
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...formData,
          price: Number(formData.price),
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message ||
            `Failed to ${
              editingItem ? "update" : "add"
            } menu item`
        );
      }

      alert(
        editingItem
          ? "Menu item updated successfully!"
          : "Menu item added successfully!"
      );

      resetForm();
      fetchMenu();
    } catch (error) {
      console.error(error);
      setError(error.message);
    } finally {
      setSaving(false);
    }
  };

  // =========================================================
  // RESET FORM
  // =========================================================

  const resetForm = () => {
    setFormData({
      name: "",
      description: "",
      category: "",
      price: "",
      image: "",
      available: true,
      isTodaysSpecial: false,
      isFridaySpecial: false,
    });

    setEditingItem(null);
    setShowForm(false);
  };

  // =========================================================
  // EDIT MENU
  // =========================================================

  const handleEdit = (item) => {
    setEditingItem(item);

    setFormData({
      name: item.name || "",
      description: item.description || "",
      category: item.category || "",
      price: item.price || "",
      image: item.image || "",
      available: item.available ?? true,
      isTodaysSpecial: item.isTodaysSpecial ?? false,
      isFridaySpecial: item.isFridaySpecial ?? false,
    });

    setShowForm(true);
    setError("");

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  // =========================================================
  // DELETE MENU
  // =========================================================

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this menu item?"
    );

    if (!confirmDelete) {
      return;
    }

    try {
      const response = await fetch(
        `http://localhost:5001/api/menu/${id}`,
        {
          method: "DELETE",
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || "Failed to delete menu item"
        );
      }

      alert("Menu item deleted successfully!");

      fetchMenu();
    } catch (error) {
      console.error(error);
      setError(error.message);
    }
  };

  // =========================================================
  // TOGGLE AVAILABLE / UNAVAILABLE
  // =========================================================

  const handleAvailability = async (item) => {
    try {
      const response = await fetch(
        `http://localhost:5001/api/menu/${item._id}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            available: !item.available,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || "Failed to update availability"
        );
      }

      fetchMenu();
    } catch (error) {
      console.error(error);
      setError(error.message);
    }
  };

  // =========================================================
  // UPDATE ORDER STATUS
  // =========================================================

  const handleOrderStatusChange = async (
    orderId,
    newStatus
  ) => {
    try {
      setOrdersError("");

      const response = await fetch(
        `http://localhost:5001/api/orders/${orderId}/status`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            status: newStatus,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || "Failed to update order status"
        );
      }

      setOrders((previousOrders) =>
        previousOrders.map((order) =>
          order._id === orderId
            ? {
                ...order,
                status: newStatus,
              }
            : order
        )
      );

      alert("Order status updated successfully!");
    } catch (error) {
      console.error(error);
      setOrdersError(error.message);
    }
  };

  // =========================================================
  // UPDATE BULK ORDER STATUS
  // =========================================================

  const handleBulkOrderStatusChange = async (
    bulkOrderId,
    newStatus
  ) => {
    try {
      setBulkOrdersError("");

      const response = await fetch(
        `http://localhost:5001/api/bulk-orders/${bulkOrderId}/status`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            status: newStatus,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message ||
            "Failed to update bulk order status"
        );
      }

      setBulkOrders((previousOrders) =>
        previousOrders.map((order) =>
          order._id === bulkOrderId
            ? {
                ...order,
                status: newStatus,
              }
            : order
        )
      );

      alert("Bulk order status updated successfully!");
    } catch (error) {
      console.error(error);
      setBulkOrdersError(error.message);
    }
  };

  // =========================================================
  // ORDER STATUS STYLE
  // =========================================================

  const getStatusStyle = (status) => {
    switch (status) {
      case "Pending":
        return "bg-yellow-100 text-yellow-700";

      case "Confirmed":
        return "bg-blue-100 text-blue-700";

      case "Preparing":
        return "bg-orange-100 text-orange-700";

      case "Completed":
        return "bg-green-100 text-green-700";

      case "Cancelled":
        return "bg-red-100 text-red-700";

      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  // =========================================================
  // BULK ORDER STATUS STYLE
  // =========================================================

  const getBulkStatusStyle = (status) => {
    switch (status) {
      case "Pending":
        return "bg-yellow-100 text-yellow-700";

      case "Contacted":
        return "bg-blue-100 text-blue-700";

      case "Accepted":
        return "bg-green-100 text-green-700";

      case "Rejected":
        return "bg-red-100 text-red-700";

      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  // =========================================================
  // GET ORDER TOTAL
  // =========================================================

  const getOrderTotal = (order) => {
    if (order.totalAmount !== undefined) {
      return order.totalAmount;
    }

    if (order.total !== undefined) {
      return order.total;
    }

    if (
      order.items &&
      Array.isArray(order.items)
    ) {
      return order.items.reduce((total, item) => {
        const price =
          item.price ||
          item.menuItem?.price ||
          0;

        const quantity = item.quantity || 1;

        return total + price * quantity;
      }, 0);
    }

    return 0;
  };

  // =========================================================
  // GET ITEM NAME
  // =========================================================

  const getItemName = (item) => {
    if (typeof item.menuItem === "object") {
      return item.menuItem.name || "Food Item";
    }

    if (typeof item.menuItem === "string") {
      return item.menuItem;
    }

    if (item.name) {
      return item.name;
    }

    return "Food Item";
  };

  // =========================================================
  // RETURN
  // =========================================================

  return (
    <main className="min-h-screen bg-[#fffaf5] p-8">

      <div className="max-w-7xl mx-auto">

        {/* =====================================================
            ADMIN HEADER / NAVIGATION
        ===================================================== */}

        <div className="bg-white border-b border-gray-200 -mx-8 -mt-8 mb-8 px-8 py-4 sticky top-0 z-50">

          <div className="max-w-7xl mx-auto flex items-center justify-between gap-6">

            {/* Logo / Title */}

            <div className="shrink-0">

              <h2 className="text-xl font-bold text-gray-900">
                Halime's Home Kitchen
              </h2>

              <p className="text-sm text-gray-500">
                Admin Panel
              </p>

            </div>

            {/* Navigation */}

            <nav className="hidden md:flex items-center gap-2">

              <button
                onClick={() => {
                  window.scrollTo({
                    top: 0,
                    behavior: "smooth",
                  });
                }}
                className="px-4 py-2 rounded-lg font-semibold text-gray-700 hover:bg-orange-50 hover:text-orange-600"
              >
                Dashboard
              </button>

              <button
                onClick={() => {
                  document
                    .getElementById("menu-management")
                    ?.scrollIntoView({
                      behavior: "smooth",
                      block: "start",
                    });
                }}
                className="px-4 py-2 rounded-lg font-semibold text-gray-700 hover:bg-orange-50 hover:text-orange-600"
              >
                Menu Management
              </button>

              <button
                onClick={() => {
                  document
                    .getElementById("orders-management")
                    ?.scrollIntoView({
                      behavior: "smooth",
                      block: "start",
                    });
                }}
                className="px-4 py-2 rounded-lg font-semibold text-gray-700 hover:bg-orange-50 hover:text-orange-600"
              >
                Orders Management
              </button>

              <button
                onClick={() => {
                  document
                    .getElementById("bulk-orders-management")
                    ?.scrollIntoView({
                      behavior: "smooth",
                      block: "start",
                    });
                }}
                className="px-4 py-2 rounded-lg font-semibold text-gray-700 hover:bg-orange-50 hover:text-orange-600"
              >
                Bulk Orders
              </button>

            </nav>

            {/* Logout */}

            <button
              onClick={() => {
                localStorage.removeItem("admin");
                window.location.href =
                  "/admin/login";
              }}
              className="bg-red-500 text-white px-5 py-2 rounded-lg font-semibold hover:bg-red-600 shrink-0"
            >
              Logout
            </button>

          </div>

        </div>

        {/* =====================================================
            DASHBOARD HEADER
        ===================================================== */}

        <div className="mb-8">

          <p className="text-orange-600 font-semibold">
            Admin Dashboard
          </p>

          <h1 className="text-4xl font-bold text-gray-900 mt-2">
            Welcome, {admin?.name || "Admin"} 👋
          </h1>

          <p className="text-gray-600 mt-3">
            Manage Halime's Home Kitchen from here.
          </p>

        </div>

        {/* =====================================================
            STATS
        ===================================================== */}

        <div className="grid md:grid-cols-4 gap-6 mb-8">

          {/* Menu Items */}

          <div className="bg-white rounded-2xl border border-gray-200 p-6">

            <p className="text-gray-500">
              Total Menu Items
            </p>

            <h2 className="text-3xl font-bold text-gray-900 mt-2">
              {menuItems.length}
            </h2>

          </div>

          {/* Available Items */}

          <div className="bg-white rounded-2xl border border-gray-200 p-6">

            <p className="text-gray-500">
              Available Items
            </p>

            <h2 className="text-3xl font-bold text-green-600 mt-2">
              {
                menuItems.filter(
                  (item) => item.available
                ).length
              }
            </h2>

          </div>

          {/* Today's Special */}

          <div className="bg-white rounded-2xl border border-gray-200 p-6">

            <p className="text-gray-500">
              Today's Special
            </p>

            <h2 className="text-3xl font-bold text-orange-600 mt-2">
              {
                menuItems.filter(
                  (item) => item.isTodaysSpecial
                ).length
              }
            </h2>

          </div>

          {/* Total Orders */}

          <div className="bg-white rounded-2xl border border-gray-200 p-6">

            <p className="text-gray-500">
              Total Orders
            </p>

            <h2 className="text-3xl font-bold text-blue-600 mt-2">
              {orders.length}
            </h2>

          </div>

        </div>

        {/* =====================================================
            MENU MANAGEMENT
        ===================================================== */}

        <div
          id="menu-management"
          className="bg-white rounded-2xl border border-gray-200 p-6"
        >

          {/* Header */}

          <div className="flex items-center justify-between mb-6">

            <div>

              <h2 className="text-2xl font-bold text-gray-900">
                Menu Management
              </h2>

              <p className="text-gray-500 mt-1">
                Add, edit, delete and manage your food items.
              </p>

            </div>

            <button
              onClick={() => {
                setEditingItem(null);
                setError("");
                setShowForm(true);
              }}
              className="bg-orange-600 text-white px-5 py-3 rounded-lg font-semibold hover:bg-orange-700"
            >
              + Add Menu Item
            </button>

          </div>

          {/* Error */}

          {error && (
            <div className="mb-5 bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-lg">
              {error}
            </div>
          )}

          {/* Add / Edit Form */}

          {showForm && (
            <div className="mb-8 border border-gray-200 rounded-xl p-6 bg-gray-50">

              <h3 className="text-xl font-bold text-gray-900 mb-5">
                {editingItem
                  ? "Edit Menu Item"
                  : "Add New Menu Item"}
              </h3>

              <form
                onSubmit={handleSubmit}
                className="grid md:grid-cols-2 gap-5"
              >

                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  placeholder="Food Name"
                  className="px-4 py-3 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-orange-500"
                  required
                />

                <input
                  type="number"
                  name="price"
                  value={formData.price}
                  onChange={handleInputChange}
                  placeholder="Price"
                  min="0"
                  className="px-4 py-3 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-orange-500"
                  required
                />

                <input
                  type="text"
                  name="category"
                  value={formData.category}
                  onChange={handleInputChange}
                  placeholder="Category"
                  className="px-4 py-3 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-orange-500"
                  required
                />

                <input
                  type="text"
                  name="image"
                  value={formData.image}
                  onChange={handleInputChange}
                  placeholder="Image URL"
                  className="px-4 py-3 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-orange-500"
                />

                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleInputChange}
                  placeholder="Description"
                  rows="3"
                  className="px-4 py-3 border border-gray-300 rounded-lg md:col-span-2 outline-none focus:ring-2 focus:ring-orange-500"
                />

                <label className="flex items-center gap-2">

                  <input
                    type="checkbox"
                    name="available"
                    checked={formData.available}
                    onChange={handleInputChange}
                    className="w-4 h-4"
                  />

                  Available

                </label>

                <label className="flex items-center gap-2">

                  <input
                    type="checkbox"
                    name="isTodaysSpecial"
                    checked={formData.isTodaysSpecial}
                    onChange={handleInputChange}
                    className="w-4 h-4"
                  />

                  Today's Special

                </label>

                <label className="flex items-center gap-2">

                  <input
                    type="checkbox"
                    name="isFridaySpecial"
                    checked={formData.isFridaySpecial}
                    onChange={handleInputChange}
                    className="w-4 h-4"
                  />

                  Friday Special

                </label>

                <div className="md:col-span-2 flex gap-3">

                  <button
                    type="submit"
                    disabled={saving}
                    className="bg-orange-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-orange-700 disabled:opacity-60"
                  >
                    {saving
                      ? "Saving..."
                      : editingItem
                      ? "Update Menu Item"
                      : "Save Menu Item"}
                  </button>

                  <button
                    type="button"
                    onClick={resetForm}
                    className="border border-gray-300 px-6 py-3 rounded-lg hover:bg-gray-100"
                  >
                    Cancel
                  </button>

                </div>

              </form>

            </div>
          )}

          {/* Loading */}

          {loading && (
            <p className="text-gray-500 py-8 text-center">
              Loading menu...
            </p>
          )}

          {/* Menu List */}

          {!loading && menuItems.length > 0 && (

            <div className="space-y-4">

              {menuItems.map((item) => (

                <div
                  key={item._id}
                  className="border border-gray-200 rounded-xl p-5"
                >

                  <div className="flex items-center justify-between gap-4">

                    {/* Details */}

                    <div>

                      <h3 className="text-lg font-bold text-gray-900">
                        {item.name}
                      </h3>

                      <p className="text-gray-500 text-sm mt-1">
                        {item.category} • ₹{item.price}
                      </p>

                      <div className="flex gap-2 mt-2">

                        {item.isTodaysSpecial && (
                          <span className="text-xs bg-orange-100 text-orange-700 px-2 py-1 rounded">
                            Today's Special
                          </span>
                        )}

                        {item.isFridaySpecial && (
                          <span className="text-xs bg-yellow-100 text-yellow-700 px-2 py-1 rounded">
                            Friday Special
                          </span>
                        )}

                      </div>

                    </div>

                    {/* Actions */}

                    <div className="flex items-center gap-3">

                      <button
                        type="button"
                        onClick={() =>
                          handleAvailability(item)
                        }
                        className={`px-4 py-2 rounded-lg text-sm font-semibold ${
                          item.available
                            ? "bg-green-100 text-green-700 hover:bg-green-200"
                            : "bg-red-100 text-red-700 hover:bg-red-200"
                        }`}
                      >
                        {item.available
                          ? "Available"
                          : "Unavailable"}
                      </button>

                      <button
                        type="button"
                        onClick={() =>
                          handleEdit(item)
                        }
                        className="border border-gray-300 px-4 py-2 rounded-lg hover:bg-gray-50"
                      >
                        Edit
                      </button>

                      <button
                        type="button"
                        onClick={() =>
                          handleDelete(item._id)
                        }
                        className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600"
                      >
                        Delete
                      </button>

                    </div>

                  </div>

                </div>

              ))}

            </div>

          )}

          {/* Empty */}

          {!loading && menuItems.length === 0 && (

            <p className="text-gray-500 text-center py-8">
              No menu items found.
            </p>

          )}

        </div>

        {/* =====================================================
            ORDERS MANAGEMENT
        ===================================================== */}

        <div
          id="orders-management"
          className="bg-white rounded-2xl border border-gray-200 p-6 mt-8"
        >

          {/* Orders Header */}

          <div className="mb-6">

            <h2 className="text-2xl font-bold text-gray-900">
              Orders Management
            </h2>

            <p className="text-gray-500 mt-1">
              View customer orders and update their status.
            </p>

          </div>

          {/* Orders Error */}

          {ordersError && (
            <div className="mb-5 bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-lg">
              {ordersError}
            </div>
          )}

          {/* Orders Loading */}

          {ordersLoading && (
            <p className="text-gray-500 py-8 text-center">
              Loading orders...
            </p>
          )}

          {/* Orders List */}

          {!ordersLoading && orders.length > 0 && (

            <div className="space-y-5">

              {orders.map((order) => (

                <div
                  key={order._id}
                  className="border border-gray-200 rounded-xl p-5"
                >

                  {/* Customer Information */}

                  <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-5">

                    <div className="flex-1">

                      <h3 className="text-xl font-bold text-gray-900">
                        {order.customerName || "Customer"}
                      </h3>

                      {order.mobile && (
                        <p className="text-gray-600 mt-1">
                          📞 {order.mobile}
                        </p>
                      )}

                      {order.address && (
                        <p className="text-gray-600 mt-1 whitespace-pre-line">
                          📍 {order.address}
                        </p>
                      )}

                    </div>

                    {/* Status */}

                    <div className="flex flex-col items-start lg:items-end gap-2">

                      <span
                        className={`px-3 py-1 rounded-full text-sm font-semibold ${getStatusStyle(
                          order.status
                        )}`}
                      >
                        Status: {order.status || "Pending"}
                      </span>

                      <select
                        value={
                          order.status || "Pending"
                        }
                        onChange={(e) =>
                          handleOrderStatusChange(
                            order._id,
                            e.target.value
                          )
                        }
                        className="border border-gray-300 rounded-lg px-4 py-2 bg-white outline-none focus:ring-2 focus:ring-orange-500"
                      >

                        <option value="Pending">
                          Pending
                        </option>

                        <option value="Confirmed">
                          Confirmed
                        </option>

                        <option value="Preparing">
                          Preparing
                        </option>

                        <option value="Completed">
                          Completed
                        </option>

                        <option value="Cancelled">
                          Cancelled
                        </option>

                      </select>

                    </div>

                  </div>

                  {/* Divider */}

                  <div className="border-t border-gray-200 my-5"></div>

                  {/* Ordered Items */}

                  <div>

                    <h4 className="font-semibold text-gray-900 mb-3">
                      Ordered Items
                    </h4>

                    {order.items &&
                    Array.isArray(order.items) &&
                    order.items.length > 0 ? (

                      <div className="space-y-2">

                        {order.items.map(
                          (item, index) => (

                            <div
                              key={
                                item._id || index
                              }
                              className="flex items-center justify-between bg-gray-50 rounded-lg px-4 py-3"
                            >

                              <div>

                                <p className="font-medium text-gray-900">
                                  {getItemName(item)}
                                </p>

                              </div>

                              <div className="font-semibold text-gray-700">
                                ×{" "}
                                {item.quantity || 1}
                              </div>

                            </div>

                          )
                        )}

                      </div>

                    ) : (

                      <p className="text-gray-500">
                        No items found.
                      </p>

                    )}

                  </div>

                  {/* Total */}

                  <div className="border-t border-gray-200 mt-5 pt-5 flex items-center justify-between">

                    <span className="text-gray-600 font-medium">
                      Order Total
                    </span>

                    <span className="text-2xl font-bold text-orange-600">
                      ₹{getOrderTotal(order)}
                    </span>

                  </div>

                </div>

              ))}

            </div>

          )}

          {/* Empty Orders */}

          {!ordersLoading && orders.length === 0 && (

            <div className="text-center py-10">

              <p className="text-gray-500 text-lg">
                No orders found.
              </p>

            </div>

          )}

        </div>

        {/* =====================================================
            BULK ORDER MANAGEMENT
        ===================================================== */}

        <div
          id="bulk-orders-management"
          className="bg-white rounded-2xl border border-gray-200 p-6 mt-8"
        >

          {/* Header */}

          <div className="mb-6">

            <h2 className="text-2xl font-bold text-gray-900">
              Bulk Order Management
            </h2>

            <p className="text-gray-500 mt-1">
              View party and catering enquiries and manage their status.
            </p>

          </div>

          {/* Error */}

          {bulkOrdersError && (
            <div className="mb-5 bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-lg">
              {bulkOrdersError}
            </div>
          )}

          {/* Loading */}

          {bulkOrdersLoading && (
            <p className="text-gray-500 py-8 text-center">
              Loading bulk order enquiries...
            </p>
          )}

          {/* Bulk Orders List */}

          {!bulkOrdersLoading &&
            bulkOrders.length > 0 && (

              <div className="space-y-5">

                {bulkOrders.map((bulkOrder) => (

                  <div
                    key={bulkOrder._id}
                    className="border border-gray-200 rounded-xl p-5"
                  >

                    {/* Customer + Status */}

                    <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-5">

                      {/* Customer Details */}

                      <div className="flex-1">

                        <h3 className="text-xl font-bold text-gray-900">
                          {bulkOrder.name}
                        </h3>

                        <p className="text-gray-600 mt-1">
                          📞 {bulkOrder.mobile}
                        </p>

                        <p className="text-gray-600 mt-1">
                          🎉 {bulkOrder.eventType}
                        </p>

                      </div>

                      {/* Status */}

                      <div className="flex flex-col items-start lg:items-end gap-2">

                        <span
                          className={`px-3 py-1 rounded-full text-sm font-semibold ${getBulkStatusStyle(
                            bulkOrder.status
                          )}`}
                        >
                          Status:{" "}
                          {bulkOrder.status ||
                            "Pending"}
                        </span>

                        <select
                          value={
                            bulkOrder.status ||
                            "Pending"
                          }
                          onChange={(e) =>
                            handleBulkOrderStatusChange(
                              bulkOrder._id,
                              e.target.value
                            )
                          }
                          className="border border-gray-300 rounded-lg px-4 py-2 bg-white outline-none focus:ring-2 focus:ring-orange-500"
                        >

                          <option value="Pending">
                            Pending
                          </option>

                          <option value="Contacted">
                            Contacted
                          </option>

                          <option value="Accepted">
                            Accepted
                          </option>

                          <option value="Rejected">
                            Rejected
                          </option>

                        </select>

                      </div>

                    </div>

                    {/* Divider */}

                    <div className="border-t border-gray-200 my-5"></div>

                    {/* Event Details */}

                    <div className="grid md:grid-cols-2 gap-4">

                      <div className="bg-gray-50 rounded-lg p-4">

                        <p className="text-sm text-gray-500">
                          Event Date
                        </p>

                        <p className="font-semibold text-gray-900 mt-1">
                          {new Date(
                            bulkOrder.date
                          ).toLocaleDateString()}
                        </p>

                      </div>

                      <div className="bg-gray-50 rounded-lg p-4">

                        <p className="text-sm text-gray-500">
                          Number of People / Boxes
                        </p>

                        <p className="font-semibold text-gray-900 mt-1">
                          {bulkOrder.people}
                        </p>

                      </div>

                    </div>

                    {/* Required Food Items */}

<div className="mt-5">

  <h4 className="font-semibold text-gray-900 mb-3">
    Required Food Items
  </h4>

  <div className="bg-gray-50 rounded-lg p-4 space-y-2">

    {Array.isArray(bulkOrder.items) ? (

      bulkOrder.items.map((item, index) => (

        <div
          key={index}
          className="flex items-center justify-between border-b border-gray-200 last:border-b-0 pb-2 last:pb-0"
        >

          <span className="font-medium text-gray-800">
            {item.name}
          </span>

          <span className="font-semibold text-orange-600">
            {item.quantity} Kg
          </span>

        </div>

      ))

    ) : (

      <p className="text-gray-700 whitespace-pre-line">
        {bulkOrder.items}
      </p>

    )}

  </div>

</div>
                    {/* Additional Message */}

                    {bulkOrder.message && (

                      <div className="mt-5">

                        <h4 className="font-semibold text-gray-900 mb-2">
                          Additional Message
                        </h4>

                        <div className="bg-gray-50 rounded-lg p-4 text-gray-700">
                          {bulkOrder.message}
                        </div>

                      </div>

                    )}

                    {/* Enquiry ID */}

                    <div className="border-t border-gray-200 mt-5 pt-5 flex flex-col md:flex-row md:items-center md:justify-between gap-2">

                      <span className="text-gray-500">
                        Enquiry ID
                      </span>

                      <span className="text-sm font-mono text-gray-700 break-all">
                        {bulkOrder._id}
                      </span>

                    </div>

                  </div>

                ))}

              </div>

            )}

          {/* Empty */}

          {!bulkOrdersLoading &&
            bulkOrders.length === 0 && (

              <div className="text-center py-10">

                <p className="text-gray-500 text-lg">
                  No bulk order enquiries found.
                </p>

              </div>

            )}

        </div>

      </div>

    </main>
  );
}

export default AdminDashboard;