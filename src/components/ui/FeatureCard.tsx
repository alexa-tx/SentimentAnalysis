import React from "react";
import { LucideIcon } from "lucide-react";

interface FeatureCardProps {
    icon: LucideIcon;
    title: string;
    description: string;
}

const FeatureCard: React.FC<FeatureCardProps> = ({ icon: Icon, title, description }) => {
    return (
        <div className="p-6 bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-transform transform hover:scale-105">
            <div className="flex items-center justify-center w-12 h-12 mb-4 bg-primary/10 text-primary rounded-full">
                <Icon size={24} />
            </div>
            <h4 className="font-semibold text-xl mb-2">{title}</h4>
            <p className="text-gray-600">{description}</p>
        </div>
    );
};

export default FeatureCard;
