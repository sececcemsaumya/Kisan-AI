
import React from 'react';
import { Link } from 'react-router-dom';
import { Leaf, FileText, MessageSquare, CheckCircle } from 'lucide-react';
import { useTranslation } from 'react-i18next';

const Home = () => {
    const { t } = useTranslation();

    return (
        <div className="container mx-auto p-4">
            <header className="text-center py-10">
                <h1 className="text-4xl font-bold text-green-700 mb-4">{t('home_title')}</h1>
                <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                    {t('home_subtitle')}
                </p>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-8">
                <DashboardCard
                    to="/schemes"
                    icon={<Leaf size={40} />}
                    title={t('browse_schemes')}
                    description="Explore latest government schemes and subsidies."
                    color="bg-green-100 text-green-700"
                />
                <DashboardCard
                    to="/eligibility"
                    icon={<CheckCircle size={40} />}
                    title={t('check_eligibility')}
                    description="Find schemes you are eligible for instantly."
                    color="bg-blue-100 text-blue-700"
                />
                <DashboardCard
                    to="/chat"
                    icon={<MessageSquare size={40} />}
                    title={t('ai_assistant')}
                    description="My Kisan AI - Ask questions in your language."
                    color="bg-purple-100 text-purple-700"
                />
                <DashboardCard
                    to="/documents"
                    icon={<FileText size={40} />}
                    title={t('doc_checklist')}
                    description="Get list of required documents for applications."
                    color="bg-orange-100 text-orange-700"
                />
            </div>
        </div>
    );
};

const DashboardCard = ({ to, icon, title, description, color }) => (
    <Link to={to} className={`block p-6 rounded-xl shadow-md hover:shadow-lg transition-transform hover:-translate-y-1 ${color}`}>
        <div className="mb-4">{icon}</div>
        <h3 className="text-xl font-bold mb-2">{title}</h3>
        <p className="opacity-80">{description}</p>
    </Link>
);

export default Home;
