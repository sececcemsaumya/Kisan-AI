
import React, { useState, useEffect } from 'react';
import api from '../services/api';
import SchemeCard from '../components/SchemeCard';
import { Search } from 'lucide-react';

const Schemes = () => {
    const [schemes, setSchemes] = useState([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState('');

    useEffect(() => {
        fetchSchemes();
    }, []);

    const fetchSchemes = async () => {
        try {
            const { data } = await api.get('/schemes');
            setSchemes(data);
            setLoading(false);
        } catch (error) {
            console.error('Error fetching schemes:', error);
            setLoading(false);
        }
    };

    const filteredSchemes = schemes.filter(s =>
        s.name.toLowerCase().includes(search.toLowerCase()) ||
        s.description.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <div className="container mx-auto p-4">
            <div className="flex flex-col md:flex-row justify-between items-center mb-6 gap-4">
                <h1 className="text-3xl font-bold text-gray-800">Government Schemes</h1>
                <div className="relative w-full md:w-1/3">
                    <Search className="absolute left-3 top-2.5 text-gray-400" size={20} />
                    <input
                        type="text"
                        placeholder="Search schemes..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        className="w-full pl-10 pr-4 py-2 border rounded-full focus:ring-2 focus:ring-green-500 outline-none"
                    />
                </div>
            </div>

            {loading ? (
                <p className="text-center text-gray-500">Loading schemes...</p>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {filteredSchemes.map(scheme => (
                        <SchemeCard key={scheme._id} scheme={scheme} />
                    ))}
                    {filteredSchemes.length === 0 && (
                        <p className="col-span-full text-center text-gray-500">No schemes found.</p>
                    )}
                </div>
            )}
        </div>
    );
};

export default Schemes;
