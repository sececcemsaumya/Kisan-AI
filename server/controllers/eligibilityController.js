
const Scheme = require('../models/Scheme');
const User = require('../models/User');

// @desc    Check eligibility for a user
// @route   POST /api/eligibility/check
// @access  Private
const checkEligibility = async (req, res) => {
    try {
        const user = await User.findById(req.user._id);
        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }

        // Logic to match user profile with schemes
        // This is a basic rule engine
        const schemes = await Scheme.find({ isActive: true });

        const eligibleSchemes = schemes.filter(scheme => {
            const criteria = scheme.eligibilityCriteria;

            // Check State
            if (criteria.states && criteria.states.length > 0 && !criteria.states.includes(user.state)) {
                return false;
            }
            // Check Land Size (if criteria exists and user has data)
            if (criteria.landSizeLimit && user.landSize && user.landSize > criteria.landSizeLimit) {
                return false;
            }
            // Check Income (if criteria exists and user has data - assuming income ranges are handled, here skipping generic check for simplicity)

            // Check Category
            if (criteria.categories && criteria.categories.length > 0 && !criteria.categories.includes(user.category)) {
                return false;
            }

            return true;
        });

        res.json(eligibleSchemes);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = { checkEligibility };
