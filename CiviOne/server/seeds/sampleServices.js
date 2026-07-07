const mongoose = require("mongoose");
const Service = require("../models/Service");
require("dotenv").config();

const services = [
  {
    title: "New Passport Application",
    description: "Apply for a new Indian passport for international travel. Available for all Indian citizens with valid proof of identity and address.",
    category: "other",
    eligibility: "Indian citizen with valid proof of identity, address proof, and date of birth certificate",
    requiredDocuments: [
      "Birth Certificate",
      "Aadhaar Card",
      "PAN Card (optional)",
      "Address Proof (Electricity Bill/Bank Statement)",
      "Passport Size Photographs (2)",
      "Proof of Present Address"
    ],
    applicationSteps: [
      { step: 1, description: "Register on the Passport Seva Portal" },
      { step: 2, description: "Fill the application form online" },
      { step: 3, description: "Pay the application fee" },
      { step: 4, description: "Book an appointment at PSK/POPSK" },
      { step: 5, description: "Visit the center with original documents" },
      { step: 6, description: "Track your application status online" }
    ],
    processingTime: "30-45 days",
    officialLink: "https://www.passportindia.gov.in/",
    department: "Ministry of External Affairs",
    fees: "₹1,500 (Normal), ₹3,500 (Tatkal)",
    benefits: [
      "International travel document",
      "Valid for 10 years",
      "Accepted worldwide",
      "Can be renewed online"
    ],
    tags: ["passport", "travel", "identity", "international"],
  },
  {
    title: "Aadhaar Card Enrollment",
    description: "Enroll for Aadhaar, a 12-digit unique identification number issued by UIDAI to all Indian residents.",
    category: "other",
    eligibility: "Any resident of India regardless of age or gender",
    requiredDocuments: [
      "Proof of Identity (Birth Certificate, PAN Card, etc.)",
      "Proof of Address (Electricity Bill, Rent Agreement, etc.)",
      "Date of Birth Proof"
    ],
    applicationSteps: [
      { step: 1, description: "Visit nearest Aadhaar Enrollment Center" },
      { step: 2, description: "Fill the enrollment form" },
      { step: 3, description: "Submit documents and biometric data" },
      { step: 4, description: "Receive enrollment slip with ID" },
      { step: 5, description: "Track status online" },
      { step: 6, description: "Receive Aadhaar via post in 90 days" }
    ],
    processingTime: "90 days",
    officialLink: "https://uidai.gov.in/",
    department: "Unique Identification Authority of India (UIDAI)",
    fees: "Free",
    benefits: [
      "Single identification document",
      "Required for government services",
      "Digital identity proof",
      "Paperless KYC"
    ],
    tags: ["aadhaar", "identity", "biometric", "uidai"],
  },
  {
    title: "Driving License Application",
    description: "Apply for learning or permanent driving license to drive motor vehicles in India.",
    category: "transport",
    eligibility: "Age 18+ for two-wheelers and cars, 20+ for commercial vehicles",
    requiredDocuments: [
      "Proof of Age and Address",
      "Passport Size Photographs",
      "Medical Certificate (for commercial license)",
      "School Certificate (for age proof)",
      "Form 1 (Application)",
      "Form 1A (Medical Certificate)"
    ],
    applicationSteps: [
      { step: 1, description: "Apply for Learner's License online" },
      { step: 2, description: "Pass the written test" },
      { step: 3, description: "Practice with Learner's License for 30 days" },
      { step: 4, description: "Apply for Permanent License" },
      { step: 5, description: "Pass the driving test" },
      { step: 6, description: "Receive Permanent Driving License" }
    ],
    processingTime: "7-15 days after test",
    officialLink: "https://parivahan.gov.in/",
    department: "Ministry of Road Transport and Highways",
    fees: "₹200 (Learner), ₹300 (Permanent)",
    benefits: [
      "Legal permission to drive",
      "Valid across India",
      "Digital DL available",
      "Can be renewed online"
    ],
    tags: ["driving", "license", "vehicle", "transport"],
  },
  {
    title: "PAN Card Application",
    description: "Apply for Permanent Account Number (PAN) card required for financial transactions and income tax filing.",
    category: "other",
    eligibility: "Any individual, company, or entity involved in financial transactions",
    requiredDocuments: [
      "Proof of Identity (Aadhaar, Passport, Voter ID)",
      "Proof of Address",
      "Proof of Date of Birth",
      "Passport Size Photographs (2)"
    ],
    applicationSteps: [
      { step: 1, description: "Visit NSDL or UTIITSL website" },
      { step: 2, description: "Fill Form 49A online" },
      { step: 3, description: "Upload required documents" },
      { step: 4, description: "Pay application fee" },
      { step: 5, description: "Submit acknowledgment" },
      { step: 6, description: "Receive PAN card by post in 15 days" }
    ],
    processingTime: "15-20 days",
    officialLink: "https://www.onlineservices.nsdl.com/paam/endUserRegisterContact.html",
    department: "Income Tax Department",
    fees: "₹107 (Indian address), ₹1,020 (Foreign address)",
    benefits: [
      "Required for income tax filing",
      "Mandatory for financial transactions above ₹50,000",
      "Accepted as identity proof",
      "Permanent identity number"
    ],
    tags: ["pan", "tax", "identity", "finance"],
  },
  {
    title: "Ration Card Application",
    description: "Apply for ration card to purchase subsidized food grains and other essential commodities.",
    category: "other",
    eligibility: "Residents with annual income below state-defined limits",
    requiredDocuments: [
      "Proof of Identity",
      "Proof of Address",
      "Income Certificate",
      "Passport Size Photographs",
      "Bank Passbook",
      "Gas Connection Proof"
    ],
    applicationSteps: [
      { step: 1, description: "Visit Food and Civil Supplies Department website" },
      { step: 2, description: "Fill online application form" },
      { step: 3, description: "Upload required documents" },
      { step: 4, description: "Submit application" },
      { step: 5, description: "Verification by authorities" },
      { step: 6, description: "Collect ration card from office" }
    ],
    processingTime: "30-45 days",
    officialLink: "https://nfsa.gov.in/",
    department: "Food and Civil Supplies Department",
    fees: "Free",
    benefits: [
      "Subsidized food grains",
      "Access to essential commodities",
      "Can be used as address proof",
      "Free distribution during emergencies"
    ],
    tags: ["ration", "food", "subsidy", "welfare"],
  },
  {
    title: "Birth Certificate Registration",
    description: "Register birth within 21 days for free certificate. Essential document for school admission and passport.",
    category: "other",
    eligibility: "All births must be registered within 21 days of occurrence",
    requiredDocuments: [
      "Hospital Discharge Summary",
      "Parents' Identity Proof",
      "Parents' Marriage Certificate",
      "Address Proof"
    ],
    applicationSteps: [
      { step: 1, description: "Obtain birth certificate from hospital" },
      { step: 2, description: "Visit Municipal Corporation website" },
      { step: 3, description: "Fill birth registration form" },
      { step: 4, description: "Upload documents" },
      { step: 5, description: "Submit application online" },
      { step: 6, description: "Download certificate after verification" }
    ],
    processingTime: "7-15 days",
    officialLink: "https://crsorgi.gov.in/",
    department: "Municipal Corporation",
    fees: "Free (within 21 days), ₹50-100 (after 21 days)",
    benefits: [
      "Legal proof of birth",
      "Required for school admission",
      "Necessary for passport",
      "Age proof document"
    ],
    tags: ["birth", "certificate", "registration", "child"],
  },
  {
    title: "Pradhan Mantri Awas Yojana (PMAY)",
    description: "Housing for All scheme providing financial assistance for building or buying homes.",
    category: "housing",
    eligibility: "EWS/LIG/MIG families without pucca house in their name anywhere in India",
    requiredDocuments: [
      "Aadhaar Card",
      "Income Proof",
      "Bank Account Details",
      "Property Documents (if any)",
      "Passport Size Photographs",
      "Caste Certificate (if applicable)"
    ],
    applicationSteps: [
      { step: 1, description: "Visit PMAY official website" },
      { step: 2, description: "Check eligibility" },
      { step: 3, description: "Fill application form with Aadhaar" },
      { step: 4, description: "Upload required documents" },
      { step: 5, description: "Submit application" },
      { step: 6, description: "Track application status online" }
    ],
    processingTime: "90-120 days",
    officialLink: "https://pmaymis.gov.in/",
    department: "Ministry of Housing and Urban Affairs",
    fees: "Free",
    benefits: [
      "Subsidy on home loan interest",
      "Financial assistance up to ₹2.67 lakh",
      "Affordable housing",
      "Women co-ownership mandatory"
    ],
    tags: ["housing", "pmay", "subsidy", "home loan"],
  },
  {
    title: "Ayushman Bharat Health Card",
    description: "Free health insurance scheme providing coverage up to ₹5 lakh per family per year.",
    category: "health",
    eligibility: "Families listed in SECC 2011 database and other vulnerable groups",
    requiredDocuments: [
      "Aadhaar Card",
      "Ration Card",
      "Mobile Number",
      "Residence Proof"
    ],
    applicationSteps: [
      { step: 1, description: "Visit nearest Common Service Center (CSC)" },
      { step: 2, description: "Provide Aadhaar and family details" },
      { step: 3, description: "Verify mobile number" },
      { step: 4, description: "Biometric authentication" },
      { step: 5, description: "Receive Ayushman Card instantly" }
    ],
    processingTime: "Instant (at CSC)",
    officialLink: "https://pmjay.gov.in/",
    department: "National Health Authority",
    fees: "Free",
    benefits: [
      "₹5 lakh health cover per family per year",
      "Cashless treatment at empaneled hospitals",
      "Pre and post hospitalization covered",
      "No cap on family size and age"
    ],
    tags: ["health", "insurance", "ayushman", "pmjay"],
  },
];

async function seedServices() {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log("Connected to MongoDB");

    // Clear existing services
    await Service.deleteMany({});
    console.log("Cleared existing services");

    // Insert new services
    await Service.insertMany(services);
    console.log(`✅ Successfully added ${services.length} government services!`);

    mongoose.connection.close();
    console.log("Database connection closed");
  } catch (error) {
    console.error("Error seeding services:", error);
    process.exit(1);
  }
}

seedServices();
