
"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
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
import { rentals as initialRentals, rentalStatuses, destinations } from "@/lib/data";
import { Rental, RentalStatus, Destination } from "@/lib/types";
import { CheckCircle, Clock, Ban } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogDescription,
    DialogFooter,
    DialogClose,
    DialogTrigger,
  } from "@/components/ui/dialog";
import {
    Form,
    FormControl,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
  } from "@/components/ui/select";
import { useToast } from "@/components/ui/use-toast";
import { useSuppliers } from "@/context/SupplierContext";
import Link from "next/link";

const rentalFormSchema = z.object({
    item: z.string().min(1, "El nombre del item es requerido."),
    supplier: z.string().min(1, "El proveedor es requerido."),
    startDate: z.string().min(1, "La fecha de entrega es requerida."),
    endDate: z.string().min(1, "La fecha de devolución es requerida."),
    boat: z.string().min(1, "El nombre del barco es requerido."),
    location: z.nativeEnum(Destination),
    status: z.nativeEnum(RentalStatus),
});

type RentalFormValues = z.infer<typeof rentalFormSchema>;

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
    const { toast } = useToast();
    const { suppliers } = useSuppliers();
    const [rentals, setRentals] = useState<Rental[]>(initialRentals);
    const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);

    const form = useForm<RentalFormValues>({
        resolver: zodResolver(rentalFormSchema),
        defaultValues: {
            item: "",
            supplier: "",
            startDate: "",
            endDate: "",
            boat: "",
            status: "Pendiente",
        }
    });

    const handleAddRental = (data: RentalFormValues) => {
        const newRental: Rental = {
            id: `ALQ-${Math.random().toString(36).substr(2, 9).toUpperCase()}`,
            ...data,
        };
        setRentals(prev => [...prev, newRental]);
        toast({
            title: "Alquiler Añadido",
            description: `Se ha añadido un nuevo alquiler para ${data.item}.`,
        });
        setIsAddDialogOpen(false);
        form.reset();
    };

  return (
    <div className="flex flex-col gap-8">
      <div className="flex items-center justify-between">
          <div>
              <h1 className="text-3xl font-bold font-headline">Gestión de Alquileres</h1>
              <p className="text-muted-foreground">Control de maquinaria alquilada a proveedores.</p>
          </div>
        <div className="flex gap-2">
             <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
                <DialogTrigger asChild>
                    <Button onClick={() => setIsAddDialogOpen(true)}>
                        <PlusCircle className="mr-2 h-4 w-4" />
                        Añadir Alquiler
                    </Button>
                </DialogTrigger>
                <DialogContent className="sm:max-w-lg">
                    <DialogHeader>
                        <DialogTitle>Añadir Nuevo Alquiler</DialogTitle>
                        <DialogDescription>
                            Complete los detalles del nuevo alquiler.
                        </DialogDescription>
                    </DialogHeader>
                    <Form {...form}>
                        <form onSubmit={form.handleSubmit(handleAddRental)} className="space-y-4">
                             <FormField
                                control={form.control}
                                name="item"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Nombre de lo Alquilado</FormLabel>
                                        <FormControl>
                                            <Input placeholder="Ej: Compresor Atlas Copco" {...field} />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                             <FormField
                                control={form.control}
                                name="supplier"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Proveedor</FormLabel>
                                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                                            <FormControl>
                                                <SelectTrigger>
                                                    <SelectValue placeholder="Seleccione un proveedor" />
                                                </SelectTrigger>
                                            </FormControl>
                                            <SelectContent>
                                                {suppliers.map(s => <SelectItem key={s.id} value={s.name}>{s.name}</SelectItem>)}
                                            </SelectContent>
                                        </Select>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                            <div className="grid grid-cols-2 gap-4">
                                <FormField
                                    control={form.control}
                                    name="startDate"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>Fecha de Entrega</FormLabel>
                                            <FormControl>
                                                <Input type="date" {...field} />
                                            </FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />
                                <FormField
                                    control={form.control}
                                    name="endDate"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>Fecha de Devolución</FormLabel>
                                            <FormControl>
                                                <Input type="date" {...field} />
                                            </FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />
                            </div>
                            <FormField
                                control={form.control}
                                name="boat"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Barco</FormLabel>
                                        <FormControl>
                                            <Input placeholder="Ej: Yate 'Sirena'" {...field} />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                             <FormField
                                control={form.control}
                                name="location"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Ubicación</FormLabel>
                                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                                            <FormControl>
                                                <SelectTrigger>
                                                    <SelectValue placeholder="Seleccione una ubicación" />
                                                </SelectTrigger>
                                            </FormControl>
                                            <SelectContent>
                                                {destinations.map(dest => (
                                                    <SelectItem key={dest} value={dest}>{dest}</SelectItem>
                                                ))}
                                            </SelectContent>
                                        </Select>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                            <FormField
                                control={form.control}
                                name="status"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Estado</FormLabel>
                                         <Select onValueChange={field.onChange} defaultValue={field.value}>
                                            <FormControl>
                                                <SelectTrigger>
                                                    <SelectValue placeholder="Seleccione un estado" />
                                                </SelectTrigger>
                                            </FormControl>
                                            <SelectContent>
                                                {rentalStatuses.map(status => (
                                                    <SelectItem key={status} value={status}>{status}</SelectItem>
                                                ))}
                                            </SelectContent>
                                        </Select>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                            <DialogFooter>
                                <DialogClose asChild>
                                    <Button type="button" variant="secondary">Cancelar</Button>
                                </DialogClose>
                                <Button type="submit">Guardar Alquiler</Button>
                            </DialogFooter>
                        </form>
                    </Form>
                </DialogContent>
             </Dialog>
              {role === 'Admin' && (
                <Button variant="outline" asChild>
                    <Link href="/dashboard/settings">Gestionar Proveedores</Link>
                </Button>
            )}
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
                {role === 'Admin' && <TableHead className="text-right">Acciones</TableHead>}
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
                  {role === 'Admin' && (
                    <TableCell className="text-right">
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
                    </TableCell>
                  )}
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
