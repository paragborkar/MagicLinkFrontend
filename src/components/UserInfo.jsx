import React from 'react';

const UserInfo = ({ name }) => {
    return (
        <div className="mb-8">
            <h1 className="text-4xl font-bold mb-2 bg-gradient-to-r from-white to-slate-400 bg-clip-text text-transparent">Welcome</h1>
            <h2 className="text-primary text-3xl font-semibold">{name}</h2>
        </div>
    );
};

export default UserInfo;
