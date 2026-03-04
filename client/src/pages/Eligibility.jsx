
import React, { useState, useEffect } from 'react';
import api from '../services/api';
import SchemeCard from '../components/SchemeCard';

const Eligibility = () => {
    const [eligibleSchemes, setEligibleSchemes] = useState([]);
    const [loading, setLoading] = useState(false);
    const [checked, setChecked] = useState(false);
    const [user, setUser] = useState(null);

    useEffect(() => {
        const storedUser = JSON.parse(localStorage.getItem('user'));
        if (storedUser) {
            setUser(storedUser);
            // Optionally auto-check if user has profile data
            // handleCheck(); 
        }
    }, []);

    const handleCheck = async () => {
        setLoading(true);
        try {
            const { data } = await api.post('/eligibility/check');
            setEligibleSchemes(data);
            setChecked(true);
        } catch (error) {
            console.error(error);
            alert("Please login to check eligibility based on your profile.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="container mx-auto p-4">
            <h1 className="text-3xl font-bold text-center text-gray-800 mb-8">Check Eligibility</h1>

            <div className="flex justify-center mb-8">
                <button
                    onClick={handleCheck}
                    disabled={loading}
                    className="bg-blue-600 text-white px-8 py-3 rounded-lg text-lg font-semibold hover:bg-blue-700 transition shadow-md disabled:bg-blue-400"
                >
                    {loading ? 'Checking...' : 'Check My Eligibility'}
                </button>
            </div>

            {checked && (
                <div>
                    <h2 className="text-2xl font-bold text-gray-700 mb-4">
                        You are eligible for {eligibleSchemes.length} schemes:
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {eligibleSchemes.map(scheme => (
                            <SchemeCard key={scheme._id} scheme={scheme} />
                        ))}
                    </div>
                    {eligibleSchemes.length === 0 && (
                        <p className="text-center text-gray-500">
                            No matching schemes found for your profile. Try updating your profile details.
                        </p>
                    )}
                </div>
            )}
        </div>
    );
};

export default Eligibility;
