import React, { useState } from "react";
import { motion } from "framer-motion";
import TextArea from "../ui/TextArea";
import Button from "../ui/Button";
import { Smile, Meh, Frown } from "lucide-react";

interface Result {
    sentiment: "positive" | "neutral" | "negative";
    score: number; // 0-1
}

const AnalyzeSection: React.FC = () => {
    const [text, setText] = useState("");
    const [result, setResult] = useState<Result | null>(null);
    const [loading, setLoading] = useState(false);

    const handleAnalyze = () => {
        if (!text.trim()) return;
        setLoading(true);
        setResult(null);

        setTimeout(() => {
            const score = Math.random();
            const sentiment: Result["sentiment"] =
                score > 0.66 ? "positive" : score > 0.33 ? "neutral" : "negative";
            setResult({ sentiment, score });
            setLoading(false);
        }, 1000);
    };

    const getColor = (sentiment: Result["sentiment"]) => {
        switch (sentiment) {
            case "positive":
                return "from-green-400 to-green-600";
            case "neutral":
                return "from-yellow-400 to-yellow-600";
            case "negative":
                return "from-red-400 to-red-600";
        }
    };

    const getIcon = (sentiment: Result["sentiment"]) => {
        switch (sentiment) {
            case "positive":
                return <Smile size={28} className="text-green-600" />;
            case "neutral":
                return <Meh size={28} className="text-yellow-500" />;
            case "negative":
                return <Frown size={28} className="text-red-600" />;
        }
    };

    return (
        <section
            id="analyze"
            className="relative w-full min-h-screen flex flex-col items-center justify-center px-6 py-16 bg-gradient-to-b from-background/90 to-background"
        >
            {/* Декоративные фигуры */}
            <div className="absolute -top-24 -left-24 w-80 h-80 bg-primary/20 rounded-full blur-3xl animate-pulse-slow"></div>
            <div className="absolute -bottom-24 -right-24 w-72 h-72 bg-accent/20 rounded-full blur-3xl animate-pulse-slow"></div>

            {/* Заголовок */}
            <motion.div
                initial={{ opacity: 0, y: -20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-center max-w-2xl mb-10"
            >
                <h2 className="text-4xl md:text-5xl font-bold mb-4 text-text">
                    Проверь настроение текста за секунды
                </h2>
                <p className="text-gray-600 text-lg md:text-xl">
                    Вставьте отзыв или комментарий, чтобы мгновенно увидеть его тональность и понять мнение жителей.
                </p>
            </motion.div>

            {/* Поле ввода текста */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="w-full max-w-3xl flex flex-col gap-4"
            >
                <TextArea
                    value={text}
                    onChange={setText}
                    placeholder="Введите текст здесь..."
                    className="w-full min-h-[200px] rounded-2xl border border-gray-300 p-4 focus:outline-none focus:ring-2 focus:ring-primary resize-none shadow-sm hover:shadow-md transition-shadow"
                />
                <Button
                    onClick={handleAnalyze}
                    className="px-6 py-3 self-center hover:scale-105 transition-transform"
                >
                    {loading ? "Анализируем..." : "Анализировать"}
                </Button>

                {/* Результат анализа */}
                {result && (
                    <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="mt-6 w-full bg-white rounded-2xl p-4 shadow-md flex flex-col gap-4 items-center"
                    >
                        <div className="flex items-center gap-4">
              <span className="text-lg font-semibold text-text">
                {result.sentiment.toUpperCase()}
              </span>
                            {getIcon(result.sentiment)}
                        </div>
                        <div className="w-full h-6 bg-gray-200 rounded-full overflow-hidden">
                            <motion.div
                                initial={{ width: 0 }}
                                animate={{ width: `${result.score * 100}%` }}
                                className={`h-6 rounded-full bg-gradient-to-r ${getColor(result.sentiment)}`}
                                transition={{ duration: 1 }}
                            />
                        </div>
                        <p className="text-gray-600">Достоверность: {(result.score * 100).toFixed(0)}%</p>
                    </motion.div>
                )}
            </motion.div>
        </section>
    );
};

export default AnalyzeSection;
