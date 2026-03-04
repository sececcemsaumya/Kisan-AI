
import React from 'react';
import { useTranslation } from 'react-i18next';
import { Globe } from 'lucide-react';

const LanguageSwitcher = () => {
    const { i18n } = useTranslation();

    const changeLanguage = (e) => {
        i18n.changeLanguage(e.target.value);
    };

    return (
        <div className="flex items-center gap-1 bg-green-700 rounded px-2 py-1">
            <Globe size={16} className="text-white" />
            <select
                onChange={changeLanguage}
                value={i18n.language}
                className="bg-transparent text-white text-sm outline-none cursor-pointer"
            >
                <option value="en" className="text-black">English</option>
                <option value="hi" className="text-black">हिंदी (Hindi)</option>
                <option value="ta" className="text-black">தமிழ் (Tamil)</option>
            </select>
        </div>
    );
};

export default LanguageSwitcher;
