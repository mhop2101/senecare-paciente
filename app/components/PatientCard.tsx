"use client";
import React, { useState } from 'react';

import { patientData } from '../data/mockData';
import PatientDetailModal from './PatientDetailModal';

export default function PatientCard() {
    const [isModalOpen, setIsModalOpen] = useState(false);

    return (
        <>
            <div className="bg-gray-100 rounded-3xl p-8 mb-8 flex items-center justify-between relative">
                <div className="flex items-center gap-8">
                    <div className="relative w-32 h-32 rounded-full overflow-hidden border-4 border-white shadow-sm">
                        {/* Using a placeholder image if next/image config allows external domains, otherwise standard img */}
                        <img
                            src={patientData.photoUrl}
                            alt={patientData.name}
                            className="object-cover w-full h-full"
                        />
                    </div>
                    <div className="grid grid-cols-2 gap-x-12 gap-y-2 text-sm text-gray-800">
                        <div>
                            <span className="font-semibold block text-gray-600">Cédula de Ciudadanía:</span>
                            <span>{patientData.id}</span>
                        </div>
                        <div>
                            <span className="font-semibold block text-gray-600">RH:</span>
                            <span>{patientData.rh}</span>
                        </div>
                        <div>
                            <span className="font-semibold block text-gray-600">Edad:</span>
                            <span>{patientData.age}</span>
                        </div>
                        <div>
                            <span className="font-semibold block text-gray-600">Estatura:</span>
                            <span>{patientData.height}</span>
                        </div>
                        <div>
                            <span className="font-semibold block text-gray-600">Grupo Sanguíneo:</span>
                            <span>{patientData.bloodGroup}</span>
                        </div>
                        <div>
                            <span className="font-semibold block text-gray-600">Peso:</span>
                            <span>{patientData.weight}</span>
                        </div>
                    </div>
                </div>

                <button
                    onClick={() => setIsModalOpen(true)}
                    className="absolute right-8 top-1/2 -translate-y-1/2 bg-black text-white p-2 rounded-full hover:bg-gray-800 transition-colors"
                >
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z" /><circle cx="12" cy="12" r="3" /></svg>
                </button>
            </div>

            <PatientDetailModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
        </>
    );
}
