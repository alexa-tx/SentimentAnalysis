import React, { useState, useEffect } from "react";
import { motion, useMotionValue, useTransform } from "framer-motion";
import Button from "../ui/Button";

const phrases = [
    "Анализ отзывов жителей Москвы",
    "Анализ комментариев о сервисах города",
    "Быстрый анализ тональности текста"
];

const Hero: React.FC = () => {
    const [currentPhrase, setCurrentPhrase] = useState(0);
    const [displayedText, setDisplayedText] = useState("");

    useEffect(() => {
        let index = 0;
        setDisplayedText(""); // сброс текста
        const interval = setInterval(() => {
            const char = phrases[currentPhrase][index];
            if (char !== undefined) {
                setDisplayedText((prev) => prev + char);
                index++;
            } else {
                clearInterval(interval);
                setTimeout(() => setCurrentPhrase((prev) => (prev + 1) % phrases.length), 2000);
            }
        }, 50);

        return () => clearInterval(interval);
    }, [currentPhrase]);

    // Motion для параллакса
    const mouseX = useMotionValue(0);
    const mouseY = useMotionValue(0);

    const rotateX = useTransform(mouseY, [-200, 200], [10, -10]);
    const rotateY = useTransform(mouseX, [-200, 200], [-10, 10]);

    return (
        <section
            className="relative h-screen flex items-center px-6 overflow-hidden text-white"
            onMouseMove={(e) => {
                const { innerWidth, innerHeight } = window;
                mouseX.set(e.clientX - innerWidth / 2);
                mouseY.set(e.clientY - innerHeight / 2);
            }}
        >
            {/* Фоновые фигуры */}
            <motion.div
                style={{ rotateX, rotateY }}
                className="absolute top-0 left-0 w-[700px] h-[700px] bg-primary/30 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2"
            />
            <motion.div
                style={{ rotateX, rotateY }}
                className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-accent/30 rounded-full blur-3xl translate-x-1/3 translate-y-1/4"
            />

            <div className="relative z-10 max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-12">
                {/* Левая колонка: текст */}
                <div className="flex-1 flex flex-col gap-6 min-w-[300px]">
                    <h1 className="text-5xl md:text-6xl font-bold leading-tight min-h-[6rem]">
                        {displayedText}
                        <span className="border-r-2 border-white ml-1 animate-pulse"></span>
                    </h1>
                    <p className="text-lg md:text-xl max-w-xl">
                        Мгновенно определяйте настроение горожан и улучшайте городские сервисы с помощью автоматического анализа текста.
                    </p>
                    <Button
                        onClick={() => document.getElementById("analyze")?.scrollIntoView({ behavior: "smooth" })}
                        className="px-8 py-4 text-lg hover:scale-105 transition-transform"
                    >
                        Попробовать сейчас
                    </Button>
                </div>

                {/* Правая колонка: SVG / иллюстрация */}
                <div className="flex-1 flex justify-center md:justify-end">
                    <motion.div
                        style={{ rotateX, rotateY }}
                        className="w-64 h-64 bg-white/10 rounded-2xl flex items-center justify-center text-white text-3xl font-bold"
                    >
                        SVG/Иллюстрация
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
