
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
    CardDescription,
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
import { purchases as initialPurchases, suppliers as initialSuppliers, purchaseStatuses } from "@/lib/data";
import { Purchase, Supplier, PurchaseStatus } from "@/lib/types";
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
import { Label } from "@/components/ui/label";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
  } from "@/components/ui/select";
import { CheckCircle, Clock, Truck } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { useToast } from "@/components/ui/use-toast";

const purchaseFormSchema = z.object({
    part: z.string().min(1, "El nombre de la pieza es requerido."),
    supplierId: z.string().min(1, "El proveedor es requerido."),
    orderDate: z.string().min(1, "La fecha del pedido es requerida."),
    status: z.nativeEnum(PurchaseStatus),
});

type PurchaseFormValues = z.infer<typeof purchaseFormSchema>;

function getStatusBadgeVariant(status: PurchaseStatus) {
    switch (status) {
      case "OK":
        return "default";
      case "En Tránsito":
        return "secondary";
      case "Pendiente":
        return "destructive";
      default:
        return "outline";
    }
  }
  
  function getStatusIcon(status: PurchaseStatus) {
      switch (status) {
        case "OK":
            return <CheckCircle className="h-5 w-5 text-green-500" />;
        case "En Tránsito":
            return <Truck className="h-5 w-5 text-blue-500" />;
        case "Pendiente":
            return <Clock className="h-5 w-5 text-orange-500" />;
        default:
            return null;
      }
  }


export default function PurchasesPage() {
    const { role } = useAuth();
    const { toast } = useToast();
    const [purchases, setPurchases] = useState<Purchase[]>(initialPurchases);
    const [suppliers, setSuppliers] = useState<Supplier[]>(initialSuppliers);
    const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);

    const form = useForm<PurchaseFormValues>({
        resolver: zodResolver(purchaseFormSchema),
        defaultValues: {
            part: "",
            supplierId: "",
            orderDate: new Date().toISOString().split("T")[0],
            status: "Pendiente",
        }
    });

    const getSupplierName = (supplierId: string) => {
        return suppliers.find(s => s.id === supplierId)?.name || 'N/A';
    }

    const handleAddPurchase = (data: PurchaseFormValues) => {
        const newPurchase: Purchase = {
            id: `COMP-${Math.random().toString(36).substr(2, 9).toUpperCase()}`,
            ...data,
        };
        setPurchases(prev => [...prev, newPurchase]);
        toast({
            title: "Pedido Añadido",
            description: `Se ha añadido un nuevo pedido para ${data.part}.`,
        });
        setIsAddDialogOpen(false);
        form.reset();
    };


  return (
    <div className="flex flex-col gap-8">
      <div className="flex items-center justify-between">
          <div>
              <h1 className="text-3xl font-bold font-headline">Seguimiento de Pedidos</h1>
              <p className="text-muted-foreground">Listado de pedidos a proveedores.</p>
          </div>
        <div className="flex gap-2">
            <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
                <DialogTrigger asChild>
                    <Button onClick={() => setIsAddDialogOpen(true)}>
                        <PlusCircle className="mr-2 h-4 w-4" />
                        Añadir Pedido
                    </Button>
                </DialogTrigger>
                <DialogContent className="sm:max-w-lg">
                    <DialogHeader>
                        <DialogTitle>Añadir Nuevo Pedido</DialogTitle>
                        <DialogDescription>
                            Complete los detalles del nuevo pedido.
                        </DialogDescription>
                    </DialogHeader>
                    <Form {...form}>
                        <form onSubmit={form.handleSubmit(handleAddPurchase)} className="space-y-4">
                             <FormField
                                control={form.control}
                                name="part"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Nombre de la Pieza</FormLabel>
                                        <FormControl>
                                            <Input placeholder="Ej: Bomba de achique" {...field} />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                             <FormField
                                control={form.control}
                                name="supplierId"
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
                                                {suppliers.map(s => <SelectItem key={s.id} value={s.id}>{s.name}</SelectItem>)}
                                            </SelectContent>
                                        </Select>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                            <FormField
                                control={form.control}
                                name="orderDate"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Fecha del Pedido</FormLabel>
                                        <FormControl>
                                            <Input type="date" {...field} />
                                        </FormControl>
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
                                                {purchaseStatuses.map(status => (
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
                                <Button type="submit">Guardar Pedido</Button>
                            </DialogFooter>
                        </form>
                    </Form>
                </DialogContent>
             </Dialog>

            {role === 'Admin' && (
                <Button variant="outline">
                    Gestionar Proveedores
                </Button>
            )}
        </div>
      </div>

      <Card>
        <CardHeader>
            <CardTitle>Pedidos Recientes</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Pieza</TableHead>
                <TableHead>Proveedor</TableHead>
                <TableHead>Fecha Pedido</TableHead>
                <TableHead>Estado</TableHead>
                <TableHead className="text-right">Acciones</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {purchases.map((item: Purchase) => (
                <TableRow key={item.id}>
                  <TableCell className="font-medium">{item.part}</TableCell>
                  <TableCell>{getSupplierName(item.supplierId)}</TableCell>
                  <TableCell>{item.orderDate}</TableCell>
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
