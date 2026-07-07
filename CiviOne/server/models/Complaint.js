const mongoose = require("mongoose");

const complaintSchema = new mongoose.Schema(
  {
    complaintId: {
      type: String,
      required: true,
      unique: true,
    },
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    category: {
      type: String,
      required: true,
      enum: [
        "road-damage",
        "water-leakage",
        "garbage",
        "street-lights",
        "traffic",
        "electricity",
        "public-safety",
        "healthcare",
        "education",
        "other",
      ],
    },
    title: {
      type: String,
      required: true,
    },
    description: {
      type: String,
      required: true,
    },
    location: {
      address: String,
      latitude: Number,
      longitude: Number,
      coordinates: {
        lat: Number,
        lng: Number,
      },
    },
    images: [
      {
        url: String,
        publicId: String,
      },
    ],
    videos: [
      {
        url: String,
        publicId: String,
      },
    ],
    priority: {
      type: String,
      enum: ["low", "medium", "high", "urgent"],
      default: "medium",
    },
    status: {
      type: String,
      enum: ["submitted", "verified", "assigned", "in-progress", "resolved", "rejected"],
      default: "submitted",
    },
    statusHistory: [
      {
        status: String,
        timestamp: Date,
        comment: String,
        updatedBy: String,
      },
    ],
    assignedTo: {
      department: String,
      officerName: String,
      officerId: String,
    },
    aiSummary: {
      type: String,
      default: "",
    },
    estimatedResolutionDate: {
      type: Date,
    },
    actualResolutionDate: {
      type: Date,
    },
    feedback: {
      rating: {
        type: Number,
        min: 1,
        max: 5,
      },
      comment: String,
    },
    isPublic: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  }
);

// Generate unique complaint ID
complaintSchema.pre("save", async function (next) {
  if (!this.complaintId) {
    const count = await this.constructor.countDocuments();
    this.complaintId = `CMP${Date.now().toString().slice(-8)}${(count + 1)
      .toString()
      .padStart(4, "0")}`;
  }
  next();
});

module.exports = mongoose.model("Complaint", complaintSchema);
