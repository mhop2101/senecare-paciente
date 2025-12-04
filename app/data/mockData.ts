export const patientData = {
    name: "Pablo Martinez Marquez",
    id: "1001191878",
    idType: "CC",
    firstName: "Pablo",
    lastName: "Martinez",
    secondLastName: "Marquez",
    dob: "2003-08-12",
    rh: "-",
    age: 22, // Calculated or static
    height: 1.67,
    weight: "867 kg", // Keeping from previous, though 867kg is heavy!
    bloodGroup: "O",
    photoUrl: "https://i.pravatar.cc/150?u=pablo",
    bioSex: "Masculino",
    genderIdentity: "Masculino",
    sexualOrientation: "Hetero",
    birthCity: "Bogota D.C",
    email: "p.martinezm2@uniandes.edu.co",
    phone: "3100101010",
    address: "128 Anzac Avenue, Auckland CBD",
    neighborhood: "Anzac",
    city: "Bogotá D.C",
    uniandesUser: "p.martinezm2",
    disability: "Discapacidad_f_sica",
    emergencyContact: {
        name: "Maria Marquez",
        relationship: "Familiar",
        phone: "3200000021"
    },
    socioeconomic: {
        level: "5",
        regimen: "Contributivo",
        eps: "E.P.S. SANITAS S.A.",
        additionalService: "Prepagada"
    },
    antecedentes: [
        { label: "Nutrición", color: "bg-yellow-100 text-yellow-800" },
        { label: "Hipertensión", color: "bg-orange-100 text-orange-800" },
        { label: "Alérgico", color: "bg-green-100 text-green-800" },
    ],
};

export const consultasData = [
    {
        id: 1,
        type: "Consulta General",
        date: "12/05/2024",
        code: "G111",
        note: "Sin Nota",
        hasNote: false,
    },
    {
        id: 2,
        type: "Consulta Especialista",
        date: "20/04/2024",
        code: "F222",
        note: "Ver Nota",
        hasNote: true,
    },
    {
        id: 3,
        type: "Consulta de Seguimiento",
        date: "15/03/2024",
        code: "H333",
        note: "Sin Nota",
        hasNote: false,
    },
    {
        id: 4,
        type: "Consulta General",
        date: "14/03/2024",
        code: "W123",
        note: "Sin Nota",
        hasNote: false,
    },
    {
        id: 5,
        type: "Consulta General",
        date: "14/03/2024",
        code: "W123",
        note: "Ver Nota",
        hasNote: true,
    },
];

export const procedimientosInternosData = [
    {
        id: 1,
        date: "10/06/2024",
        procedure: "Radiografía de Tórax",
    },
    {
        id: 2,
        date: "05/05/2024",
        procedure: "Análisis de Sangre",
    },
    {
        id: 3,
        date: "05/05/2024",
        procedure: "Análisis de Tobillo",
    },
    {
        id: 4,
        date: "03/05/2024",
        procedure: "Sacar Sangre",
    },
    {
        id: 5,
        date: "01/05/2024",
        procedure: "Examen Medico generico",
    },
];

export const procedimientosExternosData = [
    {
        id: 1,
        date: "15/07/2024",
        procedure: "Consulta con Cardiólogo",
    },
];
