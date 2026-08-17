const express = require("express");
const Menu = require("../models/Menu");

const router = express.Router();

// Get all menu items
router.get("/", async (req, res) => {
  try {
    const menuItems = await Menu.find().sort({ createdAt: -1 });

    res.status(200).json(menuItems);
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch menu",
      error: error.message,
    });
  }
});

// Add a new menu item
router.post("/", async (req, res) => {
  try {
    const newMenuItem = await Menu.create(req.body);

    res.status(201).json(newMenuItem);
  } catch (error) {
    res.status(400).json({
      message: "Failed to add menu item",
      error: error.message,
    });
  }
});

// Update a menu item
router.put("/:id", async (req, res) => {
  try {
    const updatedMenuItem = await Menu.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true,
      }
    );

    if (!updatedMenuItem) {
      return res.status(404).json({
        message: "Menu item not found",
      });
    }

    res.status(200).json(updatedMenuItem);
  } catch (error) {
    res.status(400).json({
      message: "Failed to update menu item",
      error: error.message,
    });
  }
});


// Delete a menu item
router.delete("/:id", async (req, res) => {
  try {
    const deletedMenuItem = await Menu.findByIdAndDelete(req.params.id);

    if (!deletedMenuItem) {
      return res.status(404).json({
        message: "Menu item not found",
      });
    }

    res.status(200).json({
      message: "Menu item deleted successfully",
      deletedMenuItem,
    });
  } catch (error) {
    res.status(400).json({
      message: "Failed to delete menu item",
      error: error.message,
    });
  }
});

module.exports = router;