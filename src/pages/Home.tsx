import React from "react";
import Header from "../components/layout/Header";
import Footer from "../components/layout/Footer";
import Hero from "../components/layout/Hero";
import AnalyzeSection from "../components/layout/AnalyzeSection";
import FeatureCard from "../components/ui/FeatureCard";
import { Clock, CheckCircle, UserCheck } from "lucide-react";
import { motion } from "framer-motion";

const Home: React.FC = () => {
    return (
        <div className="flex flex-col min-h-screen bg-background text-text">
            <Header />
            <Hero />
            <AnalyzeSection />

            {/* Преимущества */}
            <section className="py-20 px-6 bg-background">
                <motion.h3
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    className="text-4xl font-bold text-center mb-12"
                >
                    Почему наш сервис полезен
                </motion.h3>
                <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
                    <FeatureCard
                        icon={Clock}
                        title="Быстро и удобно"
                        description="Анализ больших объёмов текста занимает секунды, вместо часов ручной проверки."
                    />
                    <FeatureCard
                        icon={CheckCircle}
                        title="Надёжные результаты"
                        description="Модель обучена на городских отзывах и понимает реальные настроения жителей."
                    />
                    <FeatureCard
                        icon={UserCheck}
                        title="Поддержка решений"
                        description="Используйте результаты для улучшения сервисов и повышения удовлетворённости горожан."
                    />
                </div>
            </section>

            {/* Как это работает */}
            <section className="py-20 px-6 bg-secondary/10">
                <motion.h3
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    className="text-4xl font-bold text-center mb-16"
                >
                    Как это работает
                </motion.h3>

                <div className="relative max-w-5xl mx-auto flex flex-col md:flex-row items-center justify-between">
                    {/* Линия соединения */}
                    <div className="hidden md:block absolute top-1/2 left-0 right-0 h-1 bg-gray-300 -z-10"></div>

                    {[
                        { step: "1", title: "Вставьте текст", description: "Поместите отзыв или комментарий для анализа." },
                        { step: "2", title: "Получите результат", description: "Модель мгновенно определяет тональность текста." },
                        { step: "3", title: "Используйте данные", description: "Принимайте решения и улучшайте городские сервисы." },
                    ].map((item, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="relative z-10 flex flex-col items-center text-center mb-12 md:mb-0"
                        >
                            <div className="w-16 h-16 flex items-center justify-center rounded-full bg-primary text-white font-bold text-xl mb-4">
                                {item.step}
                            </div>
                            <h4 className="text-xl font-semibold mb-2">{item.title}</h4>
                            <p className="text-gray-600 max-w-xs">{item.description}</p>
                        </motion.div>
                    ))}
                </div>
            </section>


            <Footer />
        </div>
    );
};

export default Home;
