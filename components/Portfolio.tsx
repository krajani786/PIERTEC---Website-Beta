
import React from 'react';

const PortfolioItem: React.FC<{ imageUrl: string; title: string; category: string }> = ({ imageUrl, title, category }) => (
    <div className="group relative overflow-hidden rounded-lg shadow-lg">
        <img src={imageUrl} alt={title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
        <div className="absolute bottom-0 left-0 p-6">
            <p className="text-sm text-indigo-300 font-medium">{category}</p>
            <h3 className="text-xl font-bold text-white mt-1">{title}</h3>
        </div>
    </div>
);

const Portfolio: React.FC = () => {
    const projects = [
        { imageUrl: 'https://picsum.photos/seed/project1/600/400', title: 'E-commerce Platform', category: 'Web Development' },
        { imageUrl: 'https://picsum.photos/seed/project2/600/800', title: 'Mobile Banking App', category: 'UI/UX Design' },
        { imageUrl: 'https://picsum.photos/seed/project3/800/600', title: 'SaaS Dashboard', category: 'Web Application' },
        { imageUrl: 'https://picsum.photos/seed/project4/600/400', title: 'Brand Identity', category: 'Marketing' },
        { imageUrl: 'https://picsum.photos/seed/project5/600/800', title: 'VR Experience', category: 'Innovation' },
        { imageUrl: 'https://picsum.photos/seed/project6/800/600', title: 'Marketing Campaign', category: 'Digital Marketing' },
    ];

    return (
        <section id="portfolio" className="py-20 md:py-28 bg-slate-900">
            <div className="container mx-auto px-6">
                <div className="text-center mb-12">
                    <h2 className="text-3xl md:text-4xl font-extrabold text-white">Our Recent Work</h2>
                    <p className="text-lg text-slate-400 mt-2">A glimpse into the problems we've solved.</p>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                    {projects.map((project, index) => (
                        <PortfolioItem key={index} {...project} />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Portfolio;
