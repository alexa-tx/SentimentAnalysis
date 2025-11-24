import React from "react";

interface ResultCardProps {
    sentiment?: "positive" | "neutral" | "negative";
    score?: number;
}

const ResultCard: React.FC<ResultCardProps> = ({ sentiment, score }) => {
    if (!sentiment) return null;

    const getColor = () => {
        switch (sentiment) {
            case "positive":
                return "text-primary border-primary";
            case "neutral":
                return "text-secondary border-secondary";
            case "negative":
                return "text-accent border-accent";
            default:
                return "text-gray-500 border-gray-400";
        }
    };

    return (
        <div className={`mt-6 p-6 border-2 rounded-xl ${getColor()}`}>
            <h3 className="text-2xl font-semibold capitalize">
                Тональность: {sentiment}
            </h3>
            {score !== undefined && (
                <p className="mt-2 text-lg">
                    Вероятность: {(score * 100).toFixed(1)}%
                </p>
            )}
        </div>
    );
};

export default ResultCard;
