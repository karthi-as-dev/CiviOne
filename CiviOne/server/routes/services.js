const express = require("express");
const router = express.Router();
const { protect } = require("../middleware/auth");
const Service = require("../models/Service");

// @route   GET /api/services
// @desc    Get all services
// @access  Public
router.get("/", async (req, res) => {
  try {
    const { category, search, page = 1, limit = 20 } = req.query;

    let query = { isActive: true };

    // Filter by category
    if (category && category !== "all") {
      query.category = category;
    }

    // Search
    if (search) {
      query.$text = { $search: search };
    }

    const services = await Service.find(query)
      .sort({ createdAt: -1 })
      .limit(limit * 1)
      .skip((page - 1) * limit);

    const count = await Service.countDocuments(query);

    res.json({
      success: true,
      services,
      totalPages: Math.ceil(count / limit),
      currentPage: page,
      total: count,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @route   GET /api/services/:id
// @desc    Get service by ID
// @access  Public
router.get("/:id", async (req, res) => {
  try {
    const service = await Service.findById(req.params.id);

    if (!service) {
      return res.status(404).json({ message: "Service not found" });
    }

    // Increment views
    service.views += 1;
    await service.save();

    res.json({
      success: true,
      service,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @route   GET /api/services/recommend
// @desc    Get personalized recommendations
// @access  Private
router.get("/recommend/personalized", protect, async (req, res) => {
  try {
    const user = req.user;

    let query = { isActive: true };

    // Recommend based on user profile
    if (user.profile) {
      const { age, occupation, isStudent, gender, location } = user.profile;

      // Build recommendation query
      const conditions = [];

      if (age) {
        conditions.push({
          $or: [
            { "targetAudience.age.min": { $exists: false } },
            {
              "targetAudience.age.min": { $lte: age },
              "targetAudience.age.max": { $gte: age },
            },
          ],
        });
      }

      if (occupation) {
        conditions.push({
          $or: [
            { "targetAudience.occupation": { $exists: false } },
            { "targetAudience.occupation": occupation },
          ],
        });
      }

      if (isStudent !== undefined) {
        if (isStudent) {
          query.category = { $in: ["education", "students"] };
        }
      }

      if (conditions.length > 0) {
        query.$and = conditions;
      }
    }

    const services = await Service.find(query).sort({ bookmarks: -1 }).limit(10);

    res.json({
      success: true,
      services,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @route   POST /api/services/:id/bookmark
// @desc    Bookmark a service
// @access  Private
router.post("/:id/bookmark", protect, async (req, res) => {
  try {
    const service = await Service.findById(req.params.id);

    if (!service) {
      return res.status(404).json({ message: "Service not found" });
    }

    const user = req.user;
    const isBookmarked = user.bookmarks.includes(service._id);

    if (isBookmarked) {
      // Remove bookmark
      user.bookmarks = user.bookmarks.filter(
        (id) => id.toString() !== service._id.toString()
      );
      service.bookmarks -= 1;
    } else {
      // Add bookmark
      user.bookmarks.push(service._id);
      service.bookmarks += 1;
    }

    await user.save();
    await service.save();

    res.json({
      success: true,
      bookmarked: !isBookmarked,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
