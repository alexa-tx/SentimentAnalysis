import React, { useState } from "react";
import Input from "../components/ui/Input";
import Button from "../components/ui/Button";
import { Link } from "react-router-dom";

const Login: React.FC = () => {
    const [email, setEmail] = useState<string>("");
    const [password, setPassword] = useState<string>("");

    const handleLogin = () => {
        console.log("Login:", email, password);
    };

    return (
        <div className="flex items-center justify-center min-h-screen py-16 px-4 bg-background">
            <div className="w-full max-w-md bg-white p-8 rounded-2xl shadow-lg border border-secondary/30">
                <h1 className="text-3xl font-bold mb-6 text-center text-text">Вход</h1>
                <div className="flex flex-col gap-4">
                    <Input label="Email" value={email} onChange={setEmail} />
                    <Input label="Пароль" type="password" value={password} onChange={setPassword} />
                    <Button className="mt-2" onClick={handleLogin}>Войти</Button>
                    <p className="text-center mt-4 text-gray-700">
                        Нет аккаунта? <Link to="/register" className="text-primary font-semibold hover:underline">Зарегистрироваться</Link>
                    </p>
                </div>
            </div>
        </div>
    );
};

export default Login;
