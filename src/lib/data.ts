import type { Machine, Transfer, Status, Destination } from './types';

export const statuses: Status[] = ["Estado OK", "Estado NO OK", "Pendiente Reparar", "Baja"];
export const destinations: Destination[] = ["STP", "Astilleros", "Vilanova", "Exterior", "Nave"];

export const inventory: Machine[] = [
    { id: "MAQ-001", name: "Hidrolavadora Kärcher", quantity: 5, status: "Estado OK", location: "Nave" },
    { id: "MAQ-002", name: "Pulidora DeWalt", quantity: 8, status: "Estado OK", location: "Nave" },
    { id: "MAQ-003", name: "Aspiradora Industrial", quantity: 3, status: "Pendiente Reparar", location: "Nave" },
    { id: "ACC-001", name: "Andamio Móvil", quantity: 10, status: "Estado OK", location: "STP" },
    { id: "ACC-002", name: "Extensión Eléctrica 50m", quantity: 15, status: "Estado NO OK", location: "Astilleros" },
    { id: "MAQ-004", name: "Compresor de Aire", quantity: 2, status: "Baja", location: "Nave" },
    { id: "MAQ-005", name: "Lijadora Orbital", quantity: 6, status: "Estado OK", location: "Vilanova" },
];

export const recentTransfers: Transfer[] = [
    {
        id: "TRS-1023",
        item: "Hidrolavadora Kärcher",
        status: "Estado OK",
        destination: "STP",
        boat: "Yate 'Sirena'",
        responsible: "Juan Pérez",
        recipient: "Carlos Ruiz",
        date: "2024-07-22",
    },
    {
        id: "TRS-1022",
        item: "Pulidora DeWalt",
        status: "Estado OK",
        destination: "Astilleros",
        boat: "Velero 'Alba'",
        responsible: "Juan Pérez",
        recipient: "Maria Sol",
        date: "2024-07-21",
    },
    {
        id: "TRS-1021",
        item: "Aspiradora Industrial",
        status: "Pendiente Reparar",
        destination: "Vilanova",
        boat: "Catamarán 'Olas'",
        responsible: "Ana Gómez",
        recipient: "Luis Fer",
        date: "2024-07-20",
    },
    {
        id: "TRS-1020",
        item: "Andamio Móvil",
        status: "Estado NO OK",
        destination: "STP",
        boat: "Yate 'Poseidón'",
        responsible: "Juan Pérez",
        recipient: "Pedro Marín",
        date: "2024-07-19",
        comments: "Una rueda está trabada. Requiere revisión."
    },
];
