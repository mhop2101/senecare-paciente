import React from 'react';
import Header from './components/Header';
import PatientCard from './components/PatientCard';
import Antecedentes from './components/Antecedentes';
import TabsContainer from './components/TabsContainer';
import { patientData } from './data/mockData';

export default function Home() {
  return (
    <div className="min-h-screen bg-white font-sans">
      <Header />
      <main className="max-w-6xl mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-6 text-gray-900">{patientData.name}</h1>
        <PatientCard />
        <Antecedentes />
        <TabsContainer />
      </main>
    </div>
  );
}
