import React from 'react';
import { CheckCircle } from 'lucide-react';

const SuccessMessage = () => {
    return (
        <div className="animate-fadeIn">
            <div className="flex flex-col items-center gap-4 mb-6 text-primary">
                <CheckCircle size={80} />
            </div>
            <h2 className="text-2xl font-semibold mb-4 text-primary">Document Uploaded Successfully</h2>
            <h3 className="text-slate-400 font-normal text-lg">Thank You!</h3>
        </div>
    );
};

export default SuccessMessage;
