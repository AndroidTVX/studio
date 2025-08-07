import { Timestamp } from "firebase/firestore";

export type Status = "Estado OK" | "Estado NO OK" | "Pendiente Reparar" | "Baja";

export enum Destination {
    STP = "STP",
    Astilleros = "Astilleros",
    Vilanova = "Vilanova",
    Exterior = "Exterior",
    Nave = "Nave",
}

export type ItemType = "Accesorio" | "Maquina";

export interface Machine {
    id: string;
    name: string;
    type: ItemType;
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
    datetime: string;
    image?: string;
    comments?: string;
}

export enum PurchaseStatus {
    OK = "OK",
    Pendiente = "Pendiente",
    EnTransito = "En Tránsito",
}

export interface Supplier {
    id: string;
    name: string;
}

export interface Purchase {
    id: string;
    part: string;
    supplierId: string;
    orderDate: string;
    status: PurchaseStatus;
}

export enum RentalStatus {
    Activo = "Activo",
    Finalizado = "Finalizado",
    Pendiente = "Pendiente",
}

export interface Rental {
    id: string;
    item: string;
    supplier: string;
    startDate: string;
    endDate: string;
    status: RentalStatus;
    boat: string;
    location: Destination;
}

export interface MessageData {
  text: string;
  sender: string;
  avatar: string;
  timestamp: Timestamp;
}

export interface Message extends MessageData {
  id: string;
  isCurrentUser: boolean;
}
