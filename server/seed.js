
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Scheme = require('./models/Scheme');

dotenv.config();

mongoose.connect(process.env.MONGO_URI).then(() => console.log("MongoDB Connected for Seeding"))
    .catch(err => console.log(err));

const schemes = [
    {
        name: "Pradhan Mantri Kisan Samman Nidhi (PM-KISAN)",
        description: "An income support scheme for all landholding farmers' families in the country. It provides ₹6,000 per year in three equal installments.",
        ministry: "Ministry of Agriculture & Farmers Welfare",
        sector: "Agriculture",
        benefits: ["₹6,000 per year income support", "Direct Bank Transfer"],
        eligibilityCriteria: {
            states: [], // All states
            landSizeLimit: 2, // 2 hectares, roughly 5 acres but let's say generic small holder
            requiredDocuments: ["Aadhar Card", "Bank Passbook", "Land Ownership Documents"]
        },
        applicationLink: "https://pmkisan.gov.in/",
        officialWebsite: "https://pmkisan.gov.in/",
        tags: ["income", "support", "central", "cash"]
    },
    {
        name: "Pradhan Mantri Fasal Bima Yojana (PMFBY)",
        description: "Crop insurance scheme to provide financial support to farmers suffering crop loss/damage arising out of unforeseen events.",
        ministry: "Ministry of Agriculture",
        sector: "Insurance",
        benefits: ["Insurance coverage for crops", "Premium subsidy"],
        eligibilityCriteria: {
            requiredDocuments: ["Land Possession Certificate", "Aadhar Card", "Bank Account Details", "Sowing Certificate"]
        },
        applicationLink: "https://pmfby.gov.in/",
        officialWebsite: "https://pmfby.gov.in/",
        tags: ["insurance", "crop", "loss"]
    },
    {
        name: "Kisan Credit Card (KCC)",
        description: "Provides adequate and timely credit support from the banking system under a single window with flexible and simplified procedure.",
        ministry: "Ministry of Finance",
        sector: "Credit",
        benefits: ["Credit for cultivation expenses", "Investment credit", "Consumption requirements"],
        eligibilityCriteria: {
            minAge: 18,
            maxAge: 75,
            requiredDocuments: ["Identity Proof", "Address Proof", "Land Records"]
        },
        officialWebsite: "https://myscheme.gov.in/schemes/kcc",
        tags: ["credit", "loan", "bank"]
    },
    {
        name: "Rythu Bandhu Scheme",
        description: "Telangana state scheme providing investment support for agriculture and horticulture crops.",
        ministry: "Telangana Government",
        sector: "Agriculture",
        benefits: ["₹5,000 per acre per season", "Twice a year"],
        eligibilityCriteria: {
            states: ["Telangana", "telangana"], // standardized
            requiredDocuments: ["Pattadar Passbook", "Aadhar Card", "Bank Detail"]
        },
        officialWebsite: "http://rythubandhu.telangana.gov.in/",
        tags: ["state", "telangana", "investment"]
    }
];

const seedData = async () => {
    try {
        await Scheme.deleteMany();
        await Scheme.insertMany(schemes);
        console.log('Data Imported!');
        process.exit();
    } catch (error) {
        console.error(error);
        process.exit(1);
    }
};

seedData();
