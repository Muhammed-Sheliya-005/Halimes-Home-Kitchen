const mongoose = require("mongoose");

const bulkOrderSchema = new mongoose.Schema(
  {
    // Customer Details
    name: {
      type: String,
      required: true,
      trim: true,
    },

    mobile: {
      type: String,
      required: true,
      trim: true,
    },

    // Event Details
    eventType: {
      type: String,
      required: true,
      trim: true,
    },

    date: {
      type: Date,
      required: true,
    },

    people: {
      type: Number,
      required: true,
      min: 1,
    },

    // Required Food Items
    // Customer can select multiple food items
    // and specify quantity in Kg for each item.
    items: [
      {
        name: {
          type: String,
          required: true,
          trim: true,
        },

        quantityKg: {
          type: Number,
          required: true,
          min: 0.1,
        },
      },
    ],

    // Additional Customer Message
    message: {
      type: String,
      default: "",
      trim: true,
    },

    // Bulk Order Status
    status: {
      type: String,
      enum: [
        "Pending",
        "Contacted",
        "Accepted",
        "Rejected",
      ],
      default: "Pending",
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model(
  "BulkOrder",
  bulkOrderSchema
);