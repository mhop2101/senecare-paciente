import React from 'react';
import { patientData } from '../data/mockData';

export default function Antecedentes() {
    return (
        <div className="mb-8">
            <h2 className="text-xl font-bold mb-4 text-gray-900">Antecedentes</h2>
            <div className="bg-gray-50 rounded-xl p-4 flex gap-4">
                {patientData.antecedentes.map((item, index) => (
                    <span
                        key={index}
                        className={`px-4 py-2 rounded-lg text-sm font-medium ${item.color}`}
                    >
                        {item.label}
                    </span>
                ))}
            </div>
        </div>
    );
}
