"use client";
import React, { useState } from 'react';
import { procedimientosInternosData, procedimientosExternosData } from '../data/mockData';

export default function ProcedimientosTable() {
    const [activeSubTab, setActiveSubTab] = useState<'Internos' | 'Externos'>('Internos');

    const data = activeSubTab === 'Internos' ? procedimientosInternosData : procedimientosExternosData;

    return (
        <div>
            <div className="flex gap-6 mb-6 border-b border-gray-200">
                <button
                    className={`pb-2 text-sm font-medium transition-colors relative ${activeSubTab === 'Internos'
                            ? 'text-black border-b-2 border-black'
                            : 'text-gray-500 hover:text-gray-700'
                        }`}
                    onClick={() => setActiveSubTab('Internos')}
                >
                    Internos
                </button>
                <button
                    className={`pb-2 text-sm font-medium transition-colors relative ${activeSubTab === 'Externos'
                            ? 'text-black border-b-2 border-black'
                            : 'text-gray-500 hover:text-gray-700'
                        }`}
                    onClick={() => setActiveSubTab('Externos')}
                >
                    Externos/Otros
                </button>
            </div>

            <h3 className="text-lg font-bold mb-4 text-gray-900">
                {activeSubTab === 'Internos' ? 'Procedimientos Internos' : 'Procedimientos Externos/Otros'}
            </h3>

            <div className="flex gap-4 mb-6">
                <div className="relative">
                    <select className="appearance-none bg-gray-100 border-none text-gray-700 py-2 px-4 pr-8 rounded-lg leading-tight focus:outline-none focus:bg-white focus:border-gray-500">
                        <option>Selecciona Fecha</option>
                    </select>
                    <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-700">
                        <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z" /></svg>
                    </div>
                </div>
            </div>

            <div className="border rounded-lg overflow-hidden">
                <table className="min-w-full leading-normal">
                    <thead>
                        <tr>
                            <th className="px-5 py-3 border-b-2 border-gray-200 bg-white text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                                Fecha de Atención
                            </th>
                            <th className="px-5 py-3 border-b-2 border-gray-200 bg-white text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                                Procedimiento
                            </th>
                            <th className="px-5 py-3 border-b-2 border-gray-200 bg-white text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                            </th>
                        </tr>
                    </thead>
                    <tbody>
                        {data.map((item) => (
                            <tr key={item.id} className="hover:bg-gray-50">
                                <td className="px-5 py-5 border-b border-gray-200 bg-white text-sm">
                                    <p className="text-gray-900 whitespace-no-wrap">{item.date}</p>
                                </td>
                                <td className="px-5 py-5 border-b border-gray-200 bg-white text-sm">
                                    <p className="text-gray-900 whitespace-no-wrap">{item.procedure}</p>
                                </td>
                                <td className="px-5 py-5 border-b border-gray-200 bg-white text-sm text-right">
                                    <button className="bg-gray-200 hover:bg-gray-300 text-gray-800 font-bold py-1 px-3 rounded text-xs">
                                        Ver Detalle
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
            <div className="mt-4">
                <a href="#" className="text-blue-500 font-semibold text-sm hover:underline">Ver todas &gt;</a>
            </div>
        </div>
    );
}
