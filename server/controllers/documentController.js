
const Scheme = require('../models/Scheme');

// @desc    Get document checklist for a specific scheme
// @route   GET /api/documents/:schemeId
// @access  Private
const getDocumentChecklist = async (req, res) => {
    try {
        const scheme = await Scheme.findById(req.params.schemeId);
        if (scheme) {
            const checklist = scheme.eligibilityCriteria.requiredDocuments || [];
            res.json({
                schemeName: scheme.name,
                requiredDocuments: checklist,
                // Mock downloadable forms
                forms: checklist.map(doc => ({
                    name: `${doc} Form`,
                    url: `/downloads/${doc.replace(/\s+/g, '_').toLowerCase()}.pdf`
                }))
            });
        } else {
            res.status(404).json({ message: 'Scheme not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = { getDocumentChecklist };
