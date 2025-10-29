
import React from 'react';

const Hero: React.FC = () => {
    return (
        <section className="relative py-20 md:py-32 bg-slate-900">
            <div className="absolute inset-0 bg-grid-slate-700/[0.05] [mask-image:linear-gradient(0deg,#000000,transparent)]"></div>
            <div className="absolute top-0 left-0 w-64 h-64 bg-indigo-600/20 rounded-full filter blur-3xl opacity-50 animate-blob"></div>
            <div className="absolute top-0 right-0 w-72 h-72 bg-purple-600/20 rounded-full filter blur-3xl opacity-50 animate-blob animation-delay-2000"></div>
            <div className="absolute bottom-0 left-1/4 w-64 h-64 bg-pink-600/20 rounded-full filter blur-3xl opacity-50 animate-blob animation-delay-4000"></div>
            <div className="container mx-auto px-6 text-center relative z-10">
                <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-pink-500 leading-tight mb-6">
                    We Weave Digital Dreams into Reality
                </h1>
                <p className="max-w-3xl mx-auto text-lg md:text-xl text-slate-300 mb-10">
                    Creative Nexus is a full-service digital agency at the intersection of design, technology, and strategy. We build unforgettable digital experiences that drive growth.
                </p>
                <a
                    href="#contact"
                    className="inline-block bg-indigo-600 text-white font-bold text-lg px-8 py-4 rounded-lg shadow-lg shadow-indigo-500/30 hover:bg-indigo-700 transition-transform transform hover:scale-105 duration-300"
                >
                    Start Your Project
                </a>
            </div>
            <style jsx>{`
                @keyframes blob {
                    0% { transform: translate(0px, 0px) scale(1); }
                    33% { transform: translate(30px, -50px) scale(1.1); }
                    66% { transform: translate(-20px, 20px) scale(0.9); }
                    100% { transform: translate(0px, 0px) scale(1); }
                }
                .animate-blob {
                    animation: blob 7s infinite;
                }
                .animation-delay-2000 {
                    animation-delay: 2s;
                }
                .animation-delay-4000 {
                    animation-delay: 4s;
                }
            `}</style>
        </section>
    );
};

export default Hero;
