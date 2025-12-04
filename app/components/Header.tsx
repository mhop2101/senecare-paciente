import React from 'react';

export default function Header() {
    return (
        <header className="bg-slate-800 text-white p-4 flex justify-between items-center">
            <div className="flex items-center gap-2">
                <div className="bg-blue-500 p-2 rounded-full">
                    {/* Logo placeholder - Owl icon */}
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-white"><path d="M12 2a10 10 0 1 0 10 10 10 10 0 0 0-10-10zm0 18a8 8 0 1 1 8-8 8 8 0 0 1-8 8z" /><path d="M12 12v.01" /><path d="M12 16v.01" /></svg>
                </div>
                <span className="text-xl font-bold">Senecare</span>
            </div>
            <div className="flex items-center gap-4">
                <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md font-medium transition-colors">
                    Crear Consulta
                </button>
                <button className="bg-white text-slate-800 p-2 rounded-full hover:bg-gray-100 transition-colors">
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9" /><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0" /></svg>
                </button>
            </div>
        </header>
    );
}
