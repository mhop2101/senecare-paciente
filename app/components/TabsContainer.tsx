"use client";
import React, { useState } from 'react';
import ConsultasTable from './ConsultasTable';
import ProcedimientosTable from './ProcedimientosTable';

export default function TabsContainer() {
    const [activeTab, setActiveTab] = useState<'Consultas' | 'Procedimientos' | 'Documentos'>('Consultas');

    return (
        <div>
            <div className="flex gap-8 mb-6 border-b border-gray-200">
                <button
                    className={`pb-3 text-base font-bold transition-colors relative ${activeTab === 'Consultas'
                            ? 'text-slate-800 border-b-4 border-slate-800'
                            : 'text-gray-500 hover:text-gray-700'
                        }`}
                    onClick={() => setActiveTab('Consultas')}
                >
                    Consultas
                </button>
                <button
                    className={`pb-3 text-base font-bold transition-colors relative ${activeTab === 'Procedimientos'
                            ? 'text-slate-800 border-b-4 border-slate-800'
                            : 'text-gray-500 hover:text-gray-700'
                        }`}
                    onClick={() => setActiveTab('Procedimientos')}
                >
                    Procedimientos
                </button>
                <button
                    className={`pb-3 text-base font-bold transition-colors relative ${activeTab === 'Documentos'
                            ? 'text-slate-800 border-b-4 border-slate-800'
                            : 'text-gray-500 hover:text-gray-700'
                        }`}
                    onClick={() => setActiveTab('Documentos')}
                >
                    Documentos
                </button>
            </div>

            <div className="py-4">
                {activeTab === 'Consultas' && (
                    <div>
                        <h3 className="text-xl font-bold mb-4 text-gray-900">Consultas</h3>
                        <ConsultasTable />
                    </div>
                )}
                {activeTab === 'Procedimientos' && <ProcedimientosTable />}
                {activeTab === 'Documentos' && (
                    <div className="p-8 text-center text-gray-500 bg-gray-50 rounded-lg">
                        No hay documentos disponibles.
                    </div>
                )}
            </div>
        </div>
    );
}
