
const mongoose = require('mongoose');

const SchemeSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        trim: true
    },
    description: {
        type: String, // RAG can use this
        required: true
    },
    ministry: String,
    sector: String, // Agriculture, Finance, etc.
    benefits: [String],
    eligibilityCriteria: {
        minAge: Number,
        maxAge: Number,
        gender: [String],
        states: [String], // Applicable states
        incomeLimit: Number,
        landSizeLimit: Number,
        categories: [String], // SC/ST coverage
        requiredDocuments: [String]
    },
    applicationLink: String,
    officialWebsite: String,
    isActive: {
        type: Boolean,
        default: true
    },
    tags: [String] // Keywords for search/RAG
}, { timestamps: true });

// Text index for search
SchemeSchema.index({ name: 'text', description: 'text', tags: 'text' });

module.exports = mongoose.model('Scheme', SchemeSchema);
