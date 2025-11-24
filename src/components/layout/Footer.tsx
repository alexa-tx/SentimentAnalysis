import React from "react";
import { Link } from "react-router-dom";

const Footer: React.FC = () => {
    return (
        <footer className="bg-background border-t border-gray-200 mt-16">
            <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center py-6 px-6 text-gray-600">
                <p>© 2025 Правительство Москвы</p>
                <nav className="flex gap-4 mt-4 md:mt-0">
                    <a href="#analyze" className="hover:text-primary transition-colors">Анализ текста</a>
                    <Link to="/login" className="hover:text-primary transition-colors">Вход</Link>
                    <Link to="/register" className="hover:text-primary transition-colors">Регистрация</Link>
                </nav>
            </div>
        </footer>
    );
};

export default Footer;
