import React from 'react';

const Loader = () => {
    return (
        <div className="flex justify-center items-center h-full">
            <div className="w-12 h-12 border-[5px] border-white/10 border-b-primary rounded-full animate-spin"></div>
        </div>
    );
};

export default Loader;
