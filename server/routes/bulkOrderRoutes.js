const express = require("express");
const BulkOrder = require("../models/BulkOrder");

const router = express.Router();

// Create Bulk Order Enquiry
router.post("/", async (req, res) => {
  try {
    const bulkOrder = await BulkOrder.create(req.body);

    res.status(201).json({
      message: "Bulk order enquiry submitted successfully",
      bulkOrder,
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to submit bulk order enquiry",
      error: error.message,
    });
  }
});

// Get All Bulk Order Enquiries
router.get("/", async (req, res) => {
  try {
    const bulkOrders = await BulkOrder.find()
      .sort({ createdAt: -1 });

    res.json(bulkOrders);
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch bulk order enquiries",
      error: error.message,
    });
  }
});

// Update Bulk Order Status
router.put("/:id/status", async (req, res) => {
  try {
    const { status } = req.body;

    const bulkOrder = await BulkOrder.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    );

    if (!bulkOrder) {
      return res.status(404).json({
        message: "Bulk order enquiry not found",
      });
    }

    res.json({
      message: "Bulk order status updated successfully",
      bulkOrder,
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to update bulk order status",
      error: error.message,
    });
  }
});

module.exports = router;