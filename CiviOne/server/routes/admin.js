const express = require("express");
const router = express.Router();
const { protect, authorize } = require("../middleware/auth");
const Service = require("../models/Service");
const Complaint = require("../models/Complaint");
const User = require("../models/User");

// Admin only routes
router.use(protect);
router.use(authorize("admin", "superadmin"));

// @route   GET /api/admin/stats
// @desc    Get admin dashboard stats
// @access  Admin
router.get("/stats", async (req, res) => {
  try {
    const totalUsers = await User.countDocuments();
    const totalServices = await Service.countDocuments();
    const totalComplaints = await Complaint.countDocuments();
    const resolvedComplaints = await Complaint.countDocuments({ status: "resolved" });
    const pendingComplaints = await Complaint.countDocuments({
      status: { $in: ["submitted", "verified", "assigned", "in-progress"] },
    });

    // Get complaints by category
    const complaintsByCategory = await Complaint.aggregate([
      {
        $group: {
          _id: "$category",
          count: { $sum: 1 },
        },
      },
    ]);

    // Get recent users
    const recentUsers = await User.find()
      .sort({ createdAt: -1 })
      .limit(10)
      .select("name email createdAt");

    res.json({
      success: true,
      stats: {
        totalUsers,
        totalServices,
        totalComplaints,
        resolvedComplaints,
        pendingComplaints,
        resolutionRate: totalComplaints > 0 
          ? ((resolvedComplaints / totalComplaints) * 100).toFixed(2) 
          : 0,
      },
      complaintsByCategory,
      recentUsers,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @route   GET /api/admin/complaints
// @desc    Get all complaints (admin view)
// @access  Admin
router.get("/complaints", async (req, res) => {
  try {
    const { status, category, page = 1, limit = 20 } = req.query;

    let query = {};

    if (status && status !== "all") {
      query.status = status;
    }

    if (category && category !== "all") {
      query.category = category;
    }

    const complaints = await Complaint.find(query)
      .populate("user", "name email")
      .sort({ createdAt: -1 })
      .limit(limit * 1)
      .skip((page - 1) * limit);

    const count = await Complaint.countDocuments(query);

    res.json({
      success: true,
      complaints,
      totalPages: Math.ceil(count / limit),
      currentPage: page,
      total: count,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @route   POST /api/admin/services
// @desc    Create new service
// @access  Admin
router.post("/services", async (req, res) => {
  try {
    const service = await Service.create(req.body);

    res.status(201).json({
      success: true,
      service,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @route   PUT /api/admin/services/:id
// @desc    Update service
// @access  Admin
router.put("/services/:id", async (req, res) => {
  try {
    const service = await Service.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!service) {
      return res.status(404).json({ message: "Service not found" });
    }

    res.json({
      success: true,
      service,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @route   DELETE /api/admin/services/:id
// @desc    Delete service
// @access  Admin
router.delete("/services/:id", async (req, res) => {
  try {
    const service = await Service.findByIdAndDelete(req.params.id);

    if (!service) {
      return res.status(404).json({ message: "Service not found" });
    }

    res.json({
      success: true,
      message: "Service deleted successfully",
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
