import React from 'react';

const Card = ({ children, className = '' }) => {
    return (
        <div className={`bg-slate-800/70 backdrop-blur-xl border border-white/10 rounded-3xl p-8 md:p-12 w-full max-w-lg shadow-2xl text-center animate-fadeIn ${className}`}>
            {children}
        </div>
    );
};

export default Card;
