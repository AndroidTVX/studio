
"use client";

import { useState } from "react";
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
import { Button } from "@/components/ui/button";
import { PlusCircle, Edit } from "lucide-react";
import { inventory as initialInventory } from "@/lib/data";
import { Machine, Status, ItemType, Destination } from "@/lib/types";
import { StatusOkIcon, StatusNotOkIcon, StatusPendingIcon, StatusDownIcon } from "@/components/icons/status-icons";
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
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
  } from "@/components/ui/select";
import { statuses, itemTypes, destinations } from "@/lib/data";
import { useAuth } from "@/context/AuthContext";


function getStatusIcon(status: Status) {
    switch (status) {
      case 'Estado OK':
        return <StatusOkIcon className="h-5 w-5 text-green-500" />;
      case 'Estado NO OK':
        return <StatusNotOkIcon className="h-5 w-5 text-red-500" />;
      case 'Pendiente Reparar':
        return <StatusPendingIcon className="h-5 w-5 text-orange-500" />;
      case 'Baja':
        return <StatusDownIcon className="h-5 w-5 text-gray-500" />;
      default:
        return null;
    }
}

const initialNewItemState = {
    name: "",
    type: "Maquina" as ItemType,
    quantity: 1,
    status: "Estado OK" as Status,
    location: "Nave" as Destination,
};

export default function InventoryPage() {
    const { role } = useAuth();
    const [inventory, setInventory] = useState<Machine[]>(initialInventory);
    const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
    const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
    const [selectedItem, setSelectedItem] = useState<Machine | null>(null);
    const [editedItem, setEditedItem] = useState<Machine | null>(null);
    const [newItem, setNewItem] = useState<Omit<Machine, 'id'>>(initialNewItemState);

    const handleEditClick = (item: Machine) => {
        setSelectedItem(item);
        setEditedItem({ ...item });
        setIsEditDialogOpen(true);
    };

    const handleSaveChanges = () => {
        if (editedItem) {
            setInventory(inventory.map(item => item.id === editedItem.id ? editedItem : item));
            setIsEditDialogOpen(false);
            setSelectedItem(null);
            setEditedItem(null);
        }
    };

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (editedItem) {
            const { name, value } = e.target;
            setEditedItem({ ...editedItem, [name]: name === 'quantity' ? parseInt(value, 10) : value });
        }
    };

    const handleStatusChange = (value: Status) => {
        if (editedItem) {
            setEditedItem({ ...editedItem, status: value });
        }
    };

    const handleTypeChange = (value: ItemType) => {
        if (editedItem) {
            setEditedItem({ ...editedItem, type: value });
        }
    };

    const handleLocationChange = (value: Destination) => {
        if (editedItem) {
            setEditedItem({ ...editedItem, location: value });
        }
    };

    const handleNewItemInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setNewItem({ ...newItem, [name]: name === 'quantity' ? parseInt(value, 10) : value });
    };

    const handleNewItemSelectChange = (name: keyof Omit<Machine, 'id' | 'name' | 'quantity'>) => (value: string) => {
        setNewItem({ ...newItem, [name]: value });
    };

    const handleAddItem = () => {
        const newMachine: Machine = {
            id: `MAQ-${Math.random().toString(36).substr(2, 3).toUpperCase()}`,
            ...newItem,
        };
        setInventory(prev => [newMachine, ...prev]);
        setIsAddDialogOpen(false);
        setNewItem(initialNewItemState);
    };


  return (
    <div className="flex flex-col gap-8">
      <div className="flex items-center justify-between">
          <div>
              <h1 className="text-3xl font-bold font-headline">Inventario de Maquinaria</h1>
              <p className="text-muted-foreground">Listado completo de maquinaria y accesorios.</p>
          </div>
          <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
            <DialogTrigger asChild>
                <Button>
                    <PlusCircle className="mr-2 h-4 w-4" />
                    Añadir Item
                </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[425px]">
                <DialogHeader>
                    <DialogTitle>Añadir Nuevo Item</DialogTitle>
                    <DialogDescription>
                        Complete la información del nuevo item de inventario.
                    </DialogDescription>
                </DialogHeader>
                <div className="grid gap-4 py-4">
                    <div className="grid grid-cols-4 items-center gap-4">
                        <Label htmlFor="add-name" className="text-right">Nombre</Label>
                        <Input id="add-name" name="name" value={newItem.name} onChange={handleNewItemInputChange} className="col-span-3" />
                    </div>
                    <div className="grid grid-cols-4 items-center gap-4">
                        <Label htmlFor="add-quantity" className="text-right">Cantidad</Label>
                        <Input id="add-quantity" name="quantity" type="number" value={newItem.quantity} onChange={handleNewItemInputChange} className="col-span-3" />
                    </div>
                    <div className="grid grid-cols-4 items-center gap-4">
                        <Label htmlFor="add-type" className="text-right">Tipo</Label>
                         <Select onValueChange={handleNewItemSelectChange('type')} defaultValue={newItem.type}>
                            <SelectTrigger className="col-span-3">
                                <SelectValue placeholder="Seleccione un tipo" />
                            </SelectTrigger>
                            <SelectContent>
                                {itemTypes.map(type => (
                                    <SelectItem key={type} value={type}>{type}</SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </div>
                    <div className="grid grid-cols-4 items-center gap-4">
                        <Label htmlFor="add-status" className="text-right">Estado</Label>
                        <Select onValueChange={handleNewItemSelectChange('status')} defaultValue={newItem.status}>
                            <SelectTrigger className="col-span-3">
                                <SelectValue placeholder="Seleccione un estado" />
                            </SelectTrigger>
                            <SelectContent>
                                {statuses.map(status => (
                                    <SelectItem key={status} value={status}>{status}</SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </div>
                    <div className="grid grid-cols-4 items-center gap-4">
                        <Label htmlFor="add-location" className="text-right">Ubicación</Label>
                         <Select onValueChange={handleNewItemSelectChange('location')} defaultValue={newItem.location}>
                            <SelectTrigger className="col-span-3">
                                <SelectValue placeholder="Seleccione una ubicación" />
                            </SelectTrigger>
                            <SelectContent>
                                {destinations.map(dest => (
                                    <SelectItem key={dest} value={dest}>{dest}</SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </div>
                </div>
                <DialogFooter>
                    <DialogClose asChild>
                        <Button type="button" variant="secondary">Cancelar</Button>
                    </DialogClose>
                    <Button type="button" onClick={handleAddItem}>Añadir Item</Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
      </div>

      <Card>
        <CardContent className="pt-6">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>ID</TableHead>
                <TableHead>Nombre del Item</TableHead>
                <TableHead>Tipo</TableHead>
                <TableHead>Cantidad Total</TableHead>
                <TableHead>Estado Actual</TableHead>
                <TableHead>Ubicación Actual</TableHead>
                {role === 'Admin' && <TableHead className="text-right">Acciones</TableHead>}
              </TableRow>
            </TableHeader>
            <TableBody>
              {inventory.map((item: Machine) => (
                <TableRow key={item.id}>
                  <TableCell className="font-mono text-sm">{item.id}</TableCell>
                  <TableCell className="font-medium text-xs">{item.name}</TableCell>
                  <TableCell>{item.type}</TableCell>
                  <TableCell>{item.quantity}</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      {getStatusIcon(item.status)}
                      <span>{item.status}</span>
                    </div>
                  </TableCell>
                  <TableCell>{item.location}</TableCell>
                   {role === 'Admin' && (
                    <TableCell className="text-right">
                        <Button variant="ghost" size="icon" onClick={() => handleEditClick(item)}>
                            <Edit className="h-4 w-4" />
                            <span className="sr-only">Editar</span>
                        </Button>
                    </TableCell>
                   )}
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {selectedItem && editedItem && (
        <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
            <DialogContent className="sm:max-w-[425px]">
                <DialogHeader>
                    <DialogTitle>Editar Item: {selectedItem.name}</DialogTitle>
                    <DialogDescription>
                        Realiza los cambios necesarios. Haz clic en guardar cuando termines.
                    </DialogDescription>
                </DialogHeader>
                <div className="grid gap-4 py-4">
                    <div className="grid grid-cols-4 items-center gap-4">
                        <Label htmlFor="name" className="text-right">Nombre</Label>
                        <Input id="name" name="name" value={editedItem.name} onChange={handleInputChange} className="col-span-3" />
                    </div>
                    <div className="grid grid-cols-4 items-center gap-4">
                        <Label htmlFor="quantity" className="text-right">Cantidad</Label>
                        <Input id="quantity" name="quantity" type="number" value={editedItem.quantity} onChange={handleInputChange} className="col-span-3" />
                    </div>
                    <div className="grid grid-cols-4 items-center gap-4">
                        <Label htmlFor="status" className="text-right">Estado</Label>
                        <Select onValueChange={handleStatusChange} defaultValue={editedItem.status}>
                            <SelectTrigger className="col-span-3">
                                <SelectValue placeholder="Seleccione un estado" />
                            </SelectTrigger>
                            <SelectContent>
                                {statuses.map(status => (
                                    <SelectItem key={status} value={status}>{status}</SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </div>
                    <div className="grid grid-cols-4 items-center gap-4">
                        <Label htmlFor="type" className="text-right">Tipo</Label>
                         <Select onValueChange={handleTypeChange} defaultValue={editedItem.type}>
                            <SelectTrigger className="col-span-3">
                                <SelectValue placeholder="Seleccione un tipo" />
                            </SelectTrigger>
                            <SelectContent>
                                {itemTypes.map(type => (
                                    <SelectItem key={type} value={type}>{type}</SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </div>
                    <div className="grid grid-cols-4 items-center gap-4">
                        <Label htmlFor="location" className="text-right">Ubicación</Label>
                         <Select onValueChange={handleLocationChange} defaultValue={editedItem.location}>
                            <SelectTrigger className="col-span-3">
                                <SelectValue placeholder="Seleccione una ubicación" />
                            </SelectTrigger>
                            <SelectContent>
                                {destinations.map(dest => (
                                    <SelectItem key={dest} value={dest}>{dest}</SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </div>
                </div>
                <DialogFooter>
                    <DialogClose asChild>
                        <Button type="button" variant="secondary">Cancelar</Button>
                    </DialogClose>
                    <Button type="button" onClick={handleSaveChanges}>Guardar Cambios</Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
      )}
    </div>
  );
}
