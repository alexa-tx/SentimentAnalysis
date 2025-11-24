import React from "react";

interface TextAreaProps {
    value: string;
    onChange: (val: string) => void;
}

const TextArea: React.FC<TextAreaProps> = ({ value, onChange }) => {
    return (
        <textarea
            value={value}
            onChange={(e) => onChange(e.target.value)}
            placeholder="Введите текст для анализа..."
            className="w-full h-40 p-4 border border-secondary/40 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary bg-white resize-none"
        />
    );
};

export default TextArea;
