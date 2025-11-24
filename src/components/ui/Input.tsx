import React from "react";

interface InputProps {
    label: string;
    type?: string;
    value: string;
    onChange: (val: string) => void;
}

const Input: React.FC<InputProps> = ({ label, type = "text", value, onChange }) => {
    return (
        <div className="flex flex-col gap-1 w-full">
            <label className="font-medium">{label}</label>
            <input
                type={type}
                value={value}
                onChange={(e) => onChange(e.target.value)}
                className="w-full p-3 border border-secondary/40 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary bg-white"
            />
        </div>
    );
};

export default Input;
