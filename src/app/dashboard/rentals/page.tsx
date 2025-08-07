
"use client";

import { useState } from "react";
import {
    Card,
    CardContent,
    CardHeader,
    CardTitle,
  } from "@/components/ui/card";
  import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
  } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { PlusCircle, Edit, Trash2 } from "lucide-react";
import { rentals as initialRentals } from "@/lib/data";
import { Rental, RentalStatus } from "@/lib/types";
import { CheckCircle, Clock, Ban } from "lucide-react";
import { useAuth } from "@/context/AuthContext";

function getStatusBadgeVariant(status: RentalStatus) {
    switch (status) {
      case "Activo":
        return "default";
      case "Pendiente":
        return "secondary";
      case "Finalizado":
        return "outline";
      default:
        return "outline";
    }
}
  
function getStatusIcon(status: RentalStatus) {
    switch (status) {
      case "Activo":
          return <CheckCircle className="h-5 w-5 text-green-500" />;
      case "Pendiente":
          return <Clock className="h-5 w-5 text-orange-500" />;
      case "Finalizado":
          return <Ban className="h-5 w-5 text-gray-500" />;
      default:
          return null;
    }
}

export default function RentalsPage() {
    const { role } = useAuth();
    const [rentals, setRentals] = useState<Rental[]>(initialRentals);

  return (
    <div className="flex flex-col gap-8">
      <div className="flex items-center justify-between">
          <div>
              <h1 className="text-3xl font-bold font-headline">Gestión de Alquileres</h1>
              <p className="text-muted-foreground">Control de maquinaria alquilada a proveedores.</p>
          </div>
        <div className="flex gap-2">
            <Button>
            <PlusCircle className="mr-2 h-4 w-4" />
            Añadir Alquiler
            </Button>
        </div>
      </div>

      <Card>
        <CardHeader>
            <CardTitle>Alquileres Recientes</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Nombre de lo Alquilado</TableHead>
                <TableHead>Proveedor</TableHead>
                <TableHead>Fecha de Entrega</TableHead>
                <TableHead>Fecha de Devolución</TableHead>
                <TableHead>Barco</TableHead>
                <TableHead>Ubicación</TableHead>
                <TableHead>Estado</TableHead>
                <TableHead className="text-right">Acciones</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {rentals.map((item: Rental) => (
                <TableRow key={item.id}>
                  <TableCell className="font-medium">{item.item}</TableCell>
                  <TableCell>{item.supplier}</TableCell>
                  <TableCell>{item.startDate}</TableCell>
                  <TableCell>{item.endDate}</TableCell>
                  <TableCell>{item.boat}</TableCell>
                  <TableCell>{item.location}</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                        {getStatusIcon(item.status)}
                        <Badge variant={getStatusBadgeVariant(item.status)}>{item.status}</Badge>
                    </div>
                  </TableCell>
                  <TableCell className="text-right">
                    {role === 'Admin' && (
                        <>
                            <Button variant="ghost" size="icon">
                                <Edit className="h-4 w-4" />
                                <span className="sr-only">Editar</span>
                            </Button>
                            <Button variant="ghost" size="icon">
                                <Trash2 className="h-4 w-4" />
                                <span className="sr-only">Eliminar</span>
                            </Button>
                        </>
                    )}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
