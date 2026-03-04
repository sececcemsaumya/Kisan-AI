
import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Menu, User, LogOut } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import LanguageSwitcher from './LanguageSwitcher';

const Navbar = () => {
    const navigate = useNavigate();
    const { t } = useTranslation();
    const user = JSON.parse(localStorage.getItem('user'));

    const handleLogout = () => {
        localStorage.removeItem('user');
        navigate('/login');
    };

    return (
        <nav className="bg-green-600 text-white p-4 shadow-md">
            <div className="container mx-auto flex justify-between items-center">
                <Link to="/" className="text-xl font-bold flex items-center gap-2">
                    🌾 {t('app_title')}
                </Link>

                <div className="flex items-center gap-4">
                    <LanguageSwitcher />
                    {user ? (
                        <>
                            <span className="hidden md:block">{t('welcome')}, {user.fullName}</span>
                            <button onClick={handleLogout} className="p-2 hover:bg-green-700 rounded-full">
                                <LogOut size={20} />
                            </button>
                        </>
                    ) : (
                        <div className="flex gap-2">
                            <Link to="/login" className="px-3 py-1 bg-white text-green-700 rounded font-medium">{t('login')}</Link>
                            <Link to="/register" className="px-3 py-1 border border-white rounded font-medium">{t('register')}</Link>
                        </div>
                    )}
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
