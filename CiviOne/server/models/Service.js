const mongoose = require("mongoose");

const serviceSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },
    description: {
      type: String,
      required: true,
    },
    category: {
      type: String,
      required: true,
      enum: [
        "education",
        "health",
        "agriculture",
        "employment",
        "women",
        "senior-citizens",
        "students",
        "business",
        "housing",
        "transport",
        "other",
      ],
    },
    eligibility: {
      type: String,
      required: true,
    },
    requiredDocuments: [
      {
        type: String,
      },
    ],
    applicationSteps: [
      {
        step: Number,
        description: String,
      },
    ],
    processingTime: {
      type: String,
      default: "7-15 days",
    },
    officialLink: {
      type: String,
      required: true,
    },
    department: {
      type: String,
      required: true,
    },
    fees: {
      type: String,
      default: "Free",
    },
    targetAudience: {
      age: {
        min: Number,
        max: Number,
      },
      gender: [String],
      income: String,
      occupation: [String],
      location: [String],
    },
    benefits: [String],
    tags: [String],
    views: {
      type: Number,
      default: 0,
    },
    bookmarks: {
      type: Number,
      default: 0,
    },
    language: {
      type: String,
      default: "english",
    },
    isActive: {
      type: Boolean,
      default: true,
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
    officeType: {
      type: String,
      enum: ["hospital", "police", "municipality", "government", "other"],
      default: "government",
    },
    contactInfo: {
      phone: String,
      email: String,
      hours: String,
    },
  },
  {
    timestamps: true,
  }
);

// Index for search
serviceSchema.index({ title: "text", description: "text", tags: "text" });

module.exports = mongoose.model("Service", serviceSchema);
