import React, { useRef } from 'react';
import { Upload } from 'lucide-react';

const UploadSection = ({ onUpload }) => {
    const fileInputRef = useRef(null);

    const handleDragOver = (e) => {
        e.preventDefault();
    };

    const handleDrop = (e) => {
        e.preventDefault();
        if (e.dataTransfer.files && e.dataTransfer.files[0]) {
            onUpload(e.dataTransfer.files[0]);
        }
    };

    const handleFileInput = (e) => {
        if (e.target.files && e.target.files[0]) {
            onUpload(e.target.files[0]);
        }
    };

    return (
        <>
            <div
                className="border-2 border-dashed border-white/20 rounded-2xl p-8 cursor-pointer transition-all duration-300 bg-black/20 mb-6 flex flex-col items-center gap-4 hover:border-primary hover:bg-primary/10 group"
                onClick={() => fileInputRef.current.click()}
                onDragOver={handleDragOver}
                onDrop={handleDrop}
            >
                <div className="bg-primary/10 p-4 rounded-full text-primary group-hover:scale-110 transition-transform duration-300">
                    <Upload size={32} />
                </div>
                <div className="text-center">
                    <h3 className="text-white font-medium mb-2">Upload Document</h3>
                    <p className="text-slate-400 text-sm">PNG, JPG or PDF (Max 10MB)</p>
                </div>
                <input
                    type="file"
                    ref={fileInputRef}
                    className="hidden"
                    onChange={handleFileInput}
                />
            </div>

            <button
                className="w-full bg-primary text-white py-3 px-6 rounded-xl font-semibold text-base transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-primary/40 active:translate-y-0 flex items-center justify-center gap-2"
                onClick={() => fileInputRef.current.click()}
            >
                Select File
            </button>
        </>
    );
};

export default UploadSection;
