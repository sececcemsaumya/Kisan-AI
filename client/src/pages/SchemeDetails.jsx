
import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import api from '../services/api';
import { ArrowLeft, Check, FileText, ExternalLink } from 'lucide-react';

const SchemeDetails = () => {
    const { id } = useParams();
    const [scheme, setScheme] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchScheme = async () => {
            try {
                const { data } = await api.get(`/schemes/${id}`);
                setScheme(data);
                setLoading(false);
            } catch (error) {
                console.error('Error fetching details:', error);
                setLoading(false);
            }
        };
        fetchScheme();
    }, [id]);

    if (loading) return <div className="p-8 text-center">Loading details...</div>;
    if (!scheme) return <div className="p-8 text-center">Scheme not found.</div>;

    return (
        <div className="container mx-auto p-4 max-w-4xl">
            <Link to="/schemes" className="flex items-center text-gray-600 mb-6 hover:text-green-600">
                <ArrowLeft size={20} className="mr-2" /> Back to Schemes
            </Link>

            <div className="bg-white rounded-lg shadow-lg overflow-hidden">
                <div className="bg-green-600 p-6 text-white">
                    <h1 className="text-3xl font-bold mb-2">{scheme.name}</h1>
                    <div className="flex flex-wrap gap-4 text-sm opacity-90">
                        <span>🏛 {scheme.ministry}</span>
                        <span>🏷 {scheme.sector}</span>
                    </div>
                </div>

                <div className="p-6 space-y-6">
                    <section>
                        <h2 className="text-xl font-bold text-gray-800 mb-2">Description</h2>
                        <p className="text-gray-600 leading-relaxed">{scheme.description}</p>
                    </section>

                    <div className="grid md:grid-cols-2 gap-6">
                        <section>
                            <h2 className="text-xl font-bold text-gray-800 mb-2">Benefits</h2>
                            <ul className="space-y-2">
                                {scheme.benefits.map((benefit, index) => (
                                    <li key={index} className="flex items-start text-gray-600">
                                        <Check size={18} className="text-green-500 mr-2 mt-1" />
                                        {benefit}
                                    </li>
                                ))}
                            </ul>
                        </section>

                        <section>
                            <h2 className="text-xl font-bold text-gray-800 mb-2">Eligibility Criteria</h2>
                            <div className="bg-gray-50 p-4 rounded text-sm text-gray-700 space-y-2">
                                {scheme.eligibilityCriteria.minAge && <p>• Min Age: {scheme.eligibilityCriteria.minAge}</p>}
                                {scheme.eligibilityCriteria.states?.length > 0 && <p>• States: {scheme.eligibilityCriteria.states.join(', ')}</p>}
                                {scheme.eligibilityCriteria.incomeLimit && <p>• Income Limit: ₹{scheme.eligibilityCriteria.incomeLimit}</p>}
                                {scheme.eligibilityCriteria.landSizeLimit && <p>• Max Land: {scheme.eligibilityCriteria.landSizeLimit} acres</p>}
                            </div>
                        </section>
                    </div>

                    <section>
                        <h2 className="text-xl font-bold text-gray-800 mb-2">Required Documents</h2>
                        <div className="flex flex-wrap gap-3">
                            {scheme.eligibilityCriteria.requiredDocuments?.map((doc, idx) => (
                                <span key={idx} className="bg-blue-50 text-blue-700 px-3 py-1 rounded-full text-sm flex items-center border border-blue-200">
                                    <FileText size={14} className="mr-1" /> {doc}
                                </span>
                            ))}
                        </div>
                    </section>

                    <div className="pt-6 border-t mt-6 flex gap-4">
                        {scheme.officialWebsite && (
                            <a href={scheme.officialWebsite} target="_blank" rel="noreferrer" className="bg-gray-800 text-white px-6 py-2 rounded hover:bg-black transition flex items-center">
                                Official Website <ExternalLink size={16} className="ml-2" />
                            </a>
                        )}
                        {scheme.applicationLink && (
                            <a href={scheme.applicationLink} target="_blank" rel="noreferrer" className="bg-green-600 text-white px-6 py-2 rounded hover:bg-green-700 transition flex items-center">
                                Apply Now <ExternalLink size={16} className="ml-2" />
                            </a>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default SchemeDetails;
