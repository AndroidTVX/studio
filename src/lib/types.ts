export type Status = "Estado OK" | "Estado NO OK" | "Pendiente Reparar" | "Baja";

export type Destination = "STP" | "Astilleros" | "Vilanova" | "Exterior" | "Nave";

export interface Machine {
    id: string;
    name: string;
    quantity: number;
    status: Status;
    location: Destination;
}

export interface Transfer {
    id: string;
    item: string;
    status: Status;
    destination: Destination;
    boat: string;
    responsible: string;
    recipient: string;
    date: string;
    image?: string;
    comments?: string;
}
