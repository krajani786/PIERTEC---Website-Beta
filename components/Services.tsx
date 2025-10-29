
import React from 'react';
import { DesignIcon } from './icons/DesignIcon';
import { CodeIcon } from './icons/CodeIcon';
import { MarketingIcon } from './icons/MarketingIcon';

interface ServiceCardProps {
    icon: React.ReactNode;
    title: string;
    description: string;
}

const ServiceCard: React.FC<ServiceCardProps> = ({ icon, title, description }) => {
    return (
        <div className="bg-slate-800/50 p-8 rounded-xl border border-slate-700 hover:border-indigo-500 transition-all duration-300 transform hover:-translate-y-2">
            <div className="mb-4 text-indigo-400">{icon}</div>
            <h3 className="text-2xl font-bold text-white mb-3">{title}</h3>
            <p className="text-slate-400">{description}</p>
        </div>
    );
};


const Services: React.FC = () => {
    const services = [
        {
            icon: <DesignIcon />,
            title: 'UI/UX Design',
            description: 'Crafting intuitive and beautiful user interfaces that delight users and drive engagement. From wireframes to high-fidelity prototypes.',
        },
        {
            icon: <CodeIcon />,
            title: 'Web Development',
            description: 'Building robust, scalable, and performant web applications using modern technologies. We bring your ideas to life with clean, efficient code.',
        },
        {
            icon: <MarketingIcon />,
            title: 'Digital Marketing',
            // FIX: Using double quotes to avoid issues with the apostrophe in "brand's"
            description: "Elevating your brand's online presence through data-driven SEO, content marketing, and social media strategies that convert.",
        },
    ];

    return (
        <section id="services" className="py-20 md:py-28 bg-slate-900">
            <div className="container mx-auto px-6">
                <div className="text-center mb-12">
                    <h2 className="text-3xl md:text-4xl font-extrabold text-white">Our Expertise</h2>
                    <p className="text-lg text-slate-400 mt-2">What we do best to help you succeed.</p>
                </div>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {services.map((service, index) => (
                        <ServiceCard key={index} {...service} />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Services;