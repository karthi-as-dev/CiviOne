const express = require("express");
const router = express.Router();
const { protect } = require("../middleware/auth");
const Complaint = require("../models/Complaint");
const Notification = require("../models/Notification");

// @route   POST /api/complaints
// @desc    Create new complaint
// @access  Private
router.post("/", protect, async (req, res) => {
  try {
    const {
      category,
      title,
      description,
      location,
      images,
      videos,
      priority,
    } = req.body;

    const complaint = await Complaint.create({
      user: req.user._id,
      category,
      title,
      description,
      location,
      images,
      videos,
      priority,
      statusHistory: [
        {
          status: "submitted",
          timestamp: new Date(),
          comment: "Complaint submitted successfully",
        },
      ],
    });

    // Calculate estimated resolution date (7 days from now)
    complaint.estimatedResolutionDate = new Date(
      Date.now() + 7 * 24 * 60 * 60 * 1000
    );
    await complaint.save();

    // Create notification
    await Notification.create({
      user: req.user._id,
      title: "Complaint Submitted",
      message: `Your complaint #${complaint.complaintId} has been submitted successfully`,
      type: "complaint",
      relatedId: complaint._id,
      relatedModel: "Complaint",
    });

    res.status(201).json({
      success: true,
      complaint,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @route   GET /api/complaints
// @desc    Get user complaints
// @access  Private
router.get("/", protect, async (req, res) => {
  try {
    const { status, category, page = 1, limit = 20 } = req.query;

    let query = { user: req.user._id };

    if (status && status !== "all") {
      query.status = status;
    }

    if (category && category !== "all") {
      query.category = category;
    }

    const complaints = await Complaint.find(query)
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

// @route   GET /api/complaints/:id
// @desc    Get complaint by ID
// @access  Private
router.get("/:id", protect, async (req, res) => {
  try {
    const complaint = await Complaint.findById(req.params.id).populate(
      "user",
      "name email"
    );

    if (!complaint) {
      return res.status(404).json({ message: "Complaint not found" });
    }

    // Check if user owns this complaint
    if (complaint.user._id.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: "Not authorized" });
    }

    res.json({
      success: true,
      complaint,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @route   PUT /api/complaints/:id
// @desc    Update complaint status
// @access  Private (Admin)
router.put("/:id", protect, async (req, res) => {
  try {
    const complaint = await Complaint.findById(req.params.id);

    if (!complaint) {
      return res.status(404).json({ message: "Complaint not found" });
    }

    const { status, comment, assignedTo } = req.body;

    if (status) {
      complaint.status = status;
      complaint.statusHistory.push({
        status,
        timestamp: new Date(),
        comment: comment || `Status updated to ${status}`,
        updatedBy: req.user.name,
      });

      if (status === "resolved") {
        complaint.actualResolutionDate = new Date();
      }
    }

    if (assignedTo) {
      complaint.assignedTo = assignedTo;
    }

    await complaint.save();

    // Notify user
    await Notification.create({
      user: complaint.user,
      title: "Complaint Update",
      message: `Your complaint #${complaint.complaintId} status has been updated to ${status}`,
      type: "complaint",
      relatedId: complaint._id,
      relatedModel: "Complaint",
    });

    res.json({
      success: true,
      complaint,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @route   DELETE /api/complaints/:id
// @desc    Delete complaint
// @access  Private
router.delete("/:id", protect, async (req, res) => {
  try {
    const complaint = await Complaint.findById(req.params.id);

    if (!complaint) {
      return res.status(404).json({ message: "Complaint not found" });
    }

    // Check if user owns this complaint
    if (complaint.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: "Not authorized" });
    }

    await complaint.deleteOne();

    res.json({
      success: true,
      message: "Complaint deleted successfully",
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
