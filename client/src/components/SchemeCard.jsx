
import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

const SchemeCard = ({ scheme }) => {
    return (
        <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow border border-gray-100">
            <h3 className="text-xl font-bold text-green-700 mb-2">{scheme.name}</h3>
            <p className="text-gray-600 mb-4 line-clamp-2">{scheme.description}</p>
            <div className="flex justify-between items-center text-sm text-gray-500 mb-4">
                <span>{scheme.ministry || 'Government of India'}</span>
                <span>{scheme.sector}</span>
            </div>
            <Link
                to={`/schemes/${scheme._id}`}
                className="inline-flex items-center text-green-600 font-semibold hover:text-green-800"
            >
                View Details <ArrowRight size={16} className="ml-1" />
            </Link>
        </div>
    );
};

export default SchemeCard;
