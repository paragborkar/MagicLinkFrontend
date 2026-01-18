import React from 'react';
import { AlertCircle } from 'lucide-react';
import Card from './Card';

const ErrorMessage = () => {
    return (
        <Card>
            <div className="flex justify-center mb-4 text-primary">
                <AlertCircle size={64} />
            </div>
            <h1 className="text-3xl font-bold mb-2 text-primary">Invalid URL</h1>
            <p className="text-slate-400 text-lg">The magic link you provided is invalid or expired.</p>
        </Card>
    );
};

export default ErrorMessage;
