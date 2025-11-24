import React from "react";
import { Link } from "react-router-dom";

const Header: React.FC = () => {
    return (
        <header className="bg-background/90 backdrop-blur-md sticky top-0 z-50 shadow-sm">
            <div className="max-w-6xl mx-auto flex justify-between items-center py-4 px-6">
                <h1 className="text-2xl font-bold text-text">Sentiment Analyzer</h1>
                <nav className="flex gap-6">
                    <Link to="/" className="text-text font-medium hover:text-primary transition-colors">Главная</Link>
                    <Link to="/login" className="text-text font-medium hover:text-primary transition-colors">Вход</Link>
                    <Link to="/register" className="text-text font-medium hover:text-primary transition-colors">Регистрация</Link>
                </nav>
            </div>
        </header>
    );
};

export default Header;
