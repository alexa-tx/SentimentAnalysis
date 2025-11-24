import React, { useState } from "react";
import Input from "../components/ui/Input";
import Button from "../components/ui/Button";
import { Link } from "react-router-dom";

const Register: React.FC = () => {
    const [name, setName] = useState<string>("");
    const [email, setEmail] = useState<string>("");
    const [password, setPassword] = useState<string>("");

    const handleRegister = () => {
        console.log("Register:", name, email, password);
    };

    return (
        <div className="flex items-center justify-center min-h-screen py-16 px-4 bg-background">
            <div className="w-full max-w-md bg-white p-8 rounded-2xl shadow-lg border border-secondary/30">
                <h1 className="text-3xl font-bold mb-6 text-center text-text">Регистрация</h1>
                <div className="flex flex-col gap-4">
                    <Input label="Имя" value={name} onChange={setName} />
                    <Input label="Email" value={email} onChange={setEmail} />
                    <Input label="Пароль" type="password" value={password} onChange={setPassword} />
                    <Button className="mt-2" onClick={handleRegister}>Создать аккаунт</Button>
                    <p className="text-center mt-4 text-gray-700">
                        Уже есть аккаунт? <Link to="/login" className="text-primary font-semibold hover:underline">Войти</Link>
                    </p>
                </div>
            </div>
        </div>
    );
};

export default Register;
