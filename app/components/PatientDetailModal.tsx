import React from 'react';
import { patientData } from '../data/mockData';

interface PatientDetailModalProps {
    isOpen: boolean;
    onClose: () => void;
}

export default function PatientDetailModal({ isOpen, onClose }: PatientDetailModalProps) {
    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm overflow-y-auto">
            <div className="bg-slate-50 w-full max-w-5xl rounded-2xl shadow-2xl overflow-hidden relative animate-in fade-in zoom-in duration-300">

                {/* Header */}
                <div className="bg-white p-6 border-b border-gray-100 flex justify-between items-start">
                    <div>
                        <h2 className="text-2xl font-bold text-gray-900">Detalle del Paciente</h2>
                        <p className="text-gray-500">Informacion Completa del paciente {patientData.name}</p>
                    </div>
                    <div className="flex gap-4">
                        <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium flex items-center gap-2 transition-colors">
                            Editar Paciente
                            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z" /></svg>
                        </button>
                        <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 6 6 18" /><path d="m6 6 12 12" /></svg>
                        </button>
                    </div>
                </div>

                <div className="p-8 grid grid-cols-1 md:grid-cols-2 gap-6 max-h-[80vh] overflow-y-auto">

                    {/* Información Personal */}
                    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                        <h3 className="text-xl font-bold text-gray-900 mb-6 border-b pb-2">Información Personal</h3>
                        <div className="grid grid-cols-2 gap-y-6 gap-x-4">
                            <div>
                                <label className="block text-sm text-gray-500 mb-1">Primer Nombre</label>
                                <div className="font-semibold text-gray-900">{patientData.firstName}</div>
                            </div>
                            <div>
                                <label className="block text-sm text-gray-500 mb-1">Primer Apellido</label>
                                <div className="font-semibold text-gray-900">{patientData.lastName}</div>
                            </div>
                            <div>
                                <label className="block text-sm text-gray-500 mb-1">Segundo Apellido</label>
                                <div className="font-semibold text-gray-900">{patientData.secondLastName}</div>
                            </div>
                            <div>
                                <label className="block text-sm text-gray-500 mb-1">Fecha De Nacimiento</label>
                                <div className="font-semibold text-gray-900">{patientData.dob}</div>
                            </div>
                            <div className="col-span-2">
                                <label className="block text-sm text-gray-500 mb-1">Documento de Identidad</label>
                                <div className="font-semibold text-gray-900">{patientData.idType} {patientData.id}</div>
                            </div>
                        </div>
                    </div>

                    {/* Datos Demográficos */}
                    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                        <h3 className="text-xl font-bold text-gray-900 mb-6 border-b pb-2">Datos Demográficos</h3>
                        <div className="grid grid-cols-2 gap-y-6 gap-x-4">
                            <div>
                                <label className="block text-sm text-gray-500 mb-1">Sexo Biológico</label>
                                <div className="font-semibold text-gray-900">{patientData.bioSex}</div>
                            </div>
                            <div>
                                <label className="block text-sm text-gray-500 mb-1">Identidad de Genero</label>
                                <div className="font-semibold text-gray-900">{patientData.genderIdentity}</div>
                            </div>
                            <div>
                                <label className="block text-sm text-gray-500 mb-1">Orientación Sexual</label>
                                <div className="font-semibold text-gray-900">{patientData.sexualOrientation}</div>
                            </div>
                            <div>
                                <label className="block text-sm text-gray-500 mb-1">Ciudad de Nacimiento</label>
                                <div className="font-semibold text-gray-900">{patientData.birthCity}</div>
                            </div>
                        </div>
                    </div>

                    {/* Información de contacto */}
                    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                        <h3 className="text-xl font-bold text-gray-900 mb-6 border-b pb-2">Información de contacto</h3>
                        <div className="grid grid-cols-2 gap-y-6 gap-x-4">
                            <div>
                                <label className="block text-sm text-gray-500 mb-1">Correo Electrónico</label>
                                <div className="font-semibold text-gray-900 break-words">{patientData.email}</div>
                            </div>
                            <div>
                                <label className="block text-sm text-gray-500 mb-1">Número De Teléfono Celular</label>
                                <div className="font-semibold text-gray-900">{patientData.phone}</div>
                            </div>
                            <div>
                                <label className="block text-sm text-gray-500 mb-1">Dirección Residencia</label>
                                <div className="font-semibold text-gray-900">{patientData.address}</div>
                            </div>
                            <div>
                                <label className="block text-sm text-gray-500 mb-1">Barrio</label>
                                <div className="font-semibold text-gray-900">{patientData.neighborhood}</div>
                            </div>
                            <div>
                                <label className="block text-sm text-gray-500 mb-1">Ciudad</label>
                                <div className="font-semibold text-gray-900">{patientData.city}</div>
                            </div>
                            <div>
                                <label className="block text-sm text-gray-500 mb-1">Usuario Uniandes</label>
                                <div className="font-semibold text-gray-900">{patientData.uniandesUser}</div>
                            </div>
                        </div>
                    </div>

                    {/* Información Medica */}
                    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                        <h3 className="text-xl font-bold text-gray-900 mb-6 border-b pb-2">Información Medica</h3>
                        <div className="grid grid-cols-2 gap-y-6 gap-x-4">
                            <div>
                                <label className="block text-sm text-gray-500 mb-1">Tipo de Sangre</label>
                                <div className="font-semibold text-gray-900">{patientData.bloodGroup}</div>
                            </div>
                            <div>
                                <label className="block text-sm text-gray-500 mb-1">Factor Rh</label>
                                <div className="font-semibold text-gray-900">{patientData.rh}</div>
                            </div>
                            <div className="col-span-2">
                                <label className="block text-sm text-gray-500 mb-1">Discapacidad</label>
                                <div className="font-semibold text-gray-900">{patientData.disability}</div>
                            </div>
                        </div>
                    </div>

                    {/* Información Socioeconómica */}
                    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                        <h3 className="text-xl font-bold text-gray-900 mb-6 border-b pb-2">Información Socioeconómica</h3>
                        <div className="grid grid-cols-2 gap-y-6 gap-x-4">
                            <div>
                                <label className="block text-sm text-gray-500 mb-1">Nivel Socioeconómico</label>
                                <div className="font-semibold text-gray-900">{patientData.socioeconomic.level}</div>
                            </div>
                            <div>
                                <label className="block text-sm text-gray-500 mb-1">Régimen</label>
                                <div className="font-semibold text-gray-900">{patientData.socioeconomic.regimen}</div>
                            </div>
                            <div>
                                <label className="block text-sm text-gray-500 mb-1">EPS</label>
                                <div className="font-semibold text-gray-900">{patientData.socioeconomic.eps}</div>
                            </div>
                            <div>
                                <label className="block text-sm text-gray-500 mb-1">Tipo de Servicio Medico Adicional</label>
                                <div className="font-semibold text-gray-900">{patientData.socioeconomic.additionalService}</div>
                            </div>
                        </div>
                    </div>

                    {/* Contacto de Emergencia */}
                    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 h-fit">
                        <h3 className="text-xl font-bold text-gray-900 mb-6 border-b pb-2">Contacto de Emergencia</h3>
                        <div className="grid grid-cols-2 gap-y-6 gap-x-4">
                            <div>
                                <label className="block text-sm text-gray-500 mb-1">Nombre del Contacto</label>
                                <div className="font-semibold text-gray-900">{patientData.emergencyContact.name}</div>
                            </div>
                            <div>
                                <label className="block text-sm text-gray-500 mb-1">Parentesco</label>
                                <div className="font-semibold text-gray-900">{patientData.emergencyContact.relationship}</div>
                            </div>
                            <div className="col-span-2">
                                <label className="block text-sm text-gray-500 mb-1">Número de Contacto</label>
                                <div className="font-semibold text-gray-900">{patientData.emergencyContact.phone}</div>
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
}
