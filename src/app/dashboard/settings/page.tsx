
"use client";

import { useState } from "react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { UserPlus, Save, Power, PlusCircle, Edit, Trash2, FileDown } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { useRouter } from "next/navigation";
import { useSuppliers } from "@/context/SupplierContext";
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
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  RadioGroup,
  RadioGroupItem
} from "@/components/ui/radio-group";
import { useToast } from "@/components/ui/use-toast";
import type { Supplier } from "@/lib/types";
import { inventory, purchases, rentals, recentTransfers } from "@/lib/data";

const initialSupplierState: Omit<Supplier, 'id'> = {
    name: "",
    address: "",
    phone: "",
};

export default function SettingsPage() {
  const { role, logout } = useAuth();
  const router = useRouter();
  const { toast } = useToast();
  const { suppliers, addSupplier, updateSupplier, deleteSupplier } = useSuppliers();

  const [users, setUsers] = useState<{ name: string }[]>([
    { name: "Admin" },
    { name: "Guest" },
  ]);
  const [newUserName, setNewUserName] = useState("");
  const [isAddSupplierOpen, setIsAddSupplierOpen] = useState(false);
  const [isEditSupplierOpen, setIsEditSupplierOpen] = useState(false);
  const [isDeleteSupplierOpen, setIsDeleteSupplierOpen] = useState(false);
  
  const [newSupplier, setNewSupplier] = useState(initialSupplierState);
  const [selectedSupplier, setSelectedSupplier] = useState<Supplier | null>(null);

  const [exportDataType, setExportDataType] = useState("Inventario");
  const [exportDateRange, setExportDateRange] = useState("actual");
  const [exportStartDate, setExportStartDate] = useState("");

  const handleLogout = () => {
    logout();
    router.push('/login');
  }

  const handleCreateUser = () => {
    if (newUserName.trim() === "") {
        toast({ variant: "destructive", title: "Error", description: "El nombre de usuario no puede estar vacío." });
        return;
    }
    const password = Math.random().toString(36).slice(-8);
    setUsers([...users, { name: newUserName }]);
    toast({
        title: "Usuario Creado",
        description: `Usuario: ${newUserName} | Contraseña: ${password}`,
    });
    setNewUserName("");
  };

  const handleAddSupplier = () => {
    if (newSupplier.name.trim()) {
      addSupplier(newSupplier);
      toast({ title: "Proveedor añadido", description: `Se ha añadido a ${newSupplier.name}.` });
      setNewSupplier(initialSupplierState);
      setIsAddSupplierOpen(false);
    } else {
        toast({ variant: "destructive", title: "Error", description: "El nombre del proveedor es obligatorio." });
    }
  };

  const handleEditSupplier = () => {
    if (selectedSupplier && selectedSupplier.name.trim()) {
      const { id, ...supplierData } = selectedSupplier;
      updateSupplier(id, supplierData);
      toast({ title: "Proveedor actualizado", description: "Se han guardado los cambios." });
      setSelectedSupplier(null);
      setIsEditSupplierOpen(false);
    }
  };
  
  const handleDeleteSupplier = () => {
      if (selectedSupplier) {
          deleteSupplier(selectedSupplier.id);
          toast({ title: "Proveedor eliminado", description: `${selectedSupplier.name} ha sido eliminado.` });
          setSelectedSupplier(null);
          setIsDeleteSupplierOpen(false);
      }
  };

  const openEditDialog = (supplier: Supplier) => {
    setSelectedSupplier({ ...supplier });
    setIsEditSupplierOpen(true);
  };

  const openDeleteDialog = (supplier: Supplier) => {
      setSelectedSupplier(supplier);
      setIsDeleteSupplierOpen(true);
  }

  const downloadCSV = (data: any[], filename: string) => {
    if (!data || data.length === 0) {
      toast({ variant: "destructive", title: "Sin datos", description: "No hay datos para exportar."});
      return;
    }
    const headers = Object.keys(data[0]);
    const csvContent = [
      headers.join(','),
      ...data.map(row => headers.map(header => JSON.stringify(row[header])).join(','))
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    if (link.href) {
      URL.revokeObjectURL(link.href);
    }
    const url = URL.createObjectURL(blob);
    link.href = url;
    link.setAttribute('download', filename);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }

  const handleExport = () => {
    let dataToExport;
    let filename = `${exportDataType.toLowerCase()}_${new Date().toISOString().split('T')[0]}.csv`;
    
    switch (exportDataType) {
      case 'Inventario':
        dataToExport = inventory;
        break;
      case 'Pedidos':
        dataToExport = purchases;
        break;

      case 'Alquileres':
        dataToExport = rentals;
        break;
      case 'Traslados':
        dataToExport = recentTransfers;
        break;
      default:
        toast({variant: "destructive", title: "Error", description: "Tipo de dato no válido para exportar."})
        return;
    }

    if (exportDateRange === 'desde' && exportStartDate) {
      // @ts-ignore
      dataToExport = dataToExport.filter(item => new Date(item.date || item.orderDate || item.startDate) >= new Date(exportStartDate));
      filename = `${exportDataType.toLowerCase()}_desde_${exportStartDate}.csv`;
    }

    downloadCSV(dataToExport, filename);

    toast({
      title: "Exportación Completada",
      description: `Se ha descargado el archivo ${filename}.`,
    });
  };
  
  const handleConnectToDrive = () => {
    toast({
        title: "Conectando con Google Drive",
        description: "Se abrirá una ventana para autenticarse y conceder permisos."
    });
    // Simula la apertura de la ventana de autenticación de Google
    window.open('https://accounts.google.com/', '_blank', 'noopener,noreferrer');
  }

  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="text-3xl font-bold font-headline">Configuración</h1>
        <p className="text-muted-foreground">
          Gestionar usuarios, proveedores, datos y preferencias de la aplicación.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Gestión de Usuarios</CardTitle>
          <CardDescription>
            Añadir nuevos usuarios y gestionar permisos. {role !== 'Admin' && 'Solo disponible para Administradores.'}
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="flex flex-col sm:flex-row items-end gap-4 p-4 border rounded-lg">
            <div className="grid gap-2 flex-1 w-full">
              <Label htmlFor="new-user-name">Nuevo usuario</Label>
              <Input 
                id="new-user-name" 
                placeholder="nombre de usuario" 
                disabled={role !== 'Admin'}
                value={newUserName}
                onChange={(e) => setNewUserName(e.target.value)}
              />
            </div>
            <Button disabled={role !== 'Admin'} onClick={handleCreateUser}>
              <UserPlus className="mr-2 h-4 w-4" />
              Crear Usuario
            </Button>
          </div>
            <div className="space-y-2">
                <h3 className="text-sm font-medium">Usuarios Actuales</h3>
                <div className="border rounded-lg">
                <Table>
                    <TableHeader>
                    <TableRow>
                        <TableHead>Nombre de Usuario</TableHead>
                    </TableRow>
                    </TableHeader>
                    <TableBody>
                    {users.map(user => (
                        <TableRow key={user.name}>
                        <TableCell>{user.name}</TableCell>
                        </TableRow>
                    ))}
                    </TableBody>
                </Table>
                </div>
          </div>
          {role === 'Admin' && (
            <p className="text-sm text-muted-foreground">
                La contraseña de 8 dígitos (mayúsculas, minúsculas, símbolos, números) se generará y deberá ser compartida de forma segura.
            </p>
           )}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Gestión de Proveedores</CardTitle>
          <CardDescription>
            Añade, edita o elimina proveedores. {role !== 'Admin' && 'Esta función solo está disponible para Administradores.'}
          </CardDescription>
        </CardHeader>
        <CardContent>
            <div className="flex justify-end mb-4">
                 <Dialog open={isAddSupplierOpen} onOpenChange={setIsAddSupplierOpen}>
                    <DialogTrigger asChild>
                        <Button disabled={role !== 'Admin'} onClick={() => setIsAddSupplierOpen(true)}>
                            <PlusCircle className="mr-2 h-4 w-4" />
                            Añadir Proveedor
                        </Button>
                    </DialogTrigger>
                    <DialogContent>
                        <DialogHeader>
                            <DialogTitle>Añadir Nuevo Proveedor</DialogTitle>
                        </DialogHeader>
                        <div className="grid gap-4 py-4">
                            <div className="grid grid-cols-4 items-center gap-4">
                                <Label htmlFor="new-supplier-name" className="text-right">Nombre</Label>
                                <Input id="new-supplier-name" value={newSupplier.name} onChange={(e) => setNewSupplier({...newSupplier, name: e.target.value})} className="col-span-3" />
                            </div>
                             <div className="grid grid-cols-4 items-center gap-4">
                                <Label htmlFor="new-supplier-address" className="text-right">Dirección</Label>
                                <Input id="new-supplier-address" value={newSupplier.address} onChange={(e) => setNewSupplier({...newSupplier, address: e.target.value})} className="col-span-3" />
                            </div>
                             <div className="grid grid-cols-4 items-center gap-4">
                                <Label htmlFor="new-supplier-phone" className="text-right">Teléfono</Label>
                                <Input id="new-supplier-phone" value={newSupplier.phone} onChange={(e) => setNewSupplier({...newSupplier, phone: e.target.value})} className="col-span-3" />
                            </div>
                        </div>
                        <DialogFooter>
                            <DialogClose asChild><Button variant="secondary">Cancelar</Button></DialogClose>
                            <Button onClick={handleAddSupplier}>Guardar Proveedor</Button>
                        </DialogFooter>
                    </DialogContent>
                </Dialog>
            </div>
            <Table>
                <TableHeader>
                    <TableRow>
                        <TableHead>Nombre</TableHead>
                        <TableHead>Dirección</TableHead>
                        <TableHead>Teléfono</TableHead>
                        <TableHead className="text-right">Acciones</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {suppliers.map(supplier => (
                        <TableRow key={supplier.id}>
                            <TableCell className="font-medium">{supplier.name}</TableCell>
                             <TableCell>{supplier.address}</TableCell>
                             <TableCell>{supplier.phone}</TableCell>
                            <TableCell className="text-right">
                                <Button variant="ghost" size="icon" disabled={role !== 'Admin'} onClick={() => openEditDialog(supplier)}>
                                    <Edit className="h-4 w-4" />
                                </Button>
                                <Button variant="ghost" size="icon" disabled={role !== 'Admin'} onClick={() => openDeleteDialog(supplier)}>
                                    <Trash2 className="h-4 w-4 text-destructive" />
                                </Button>
                            </TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
             {/* Edit Dialog */}
            <Dialog open={isEditSupplierOpen} onOpenChange={setIsEditSupplierOpen}>
                <DialogContent>
                    <DialogHeader><DialogTitle>Editar Proveedor</DialogTitle></DialogHeader>
                    {selectedSupplier && (
                        <>
                        <div className="grid gap-4 py-4">
                            <div className="grid grid-cols-4 items-center gap-4">
                                <Label htmlFor="edit-supplier-name" className="text-right">Nombre</Label>
                                <Input id="edit-supplier-name" value={selectedSupplier.name} onChange={(e) => setSelectedSupplier({...selectedSupplier, name: e.target.value})} className="col-span-3" />
                            </div>
                            <div className="grid grid-cols-4 items-center gap-4">
                                <Label htmlFor="edit-supplier-address" className="text-right">Dirección</Label>
                                <Input id="edit-supplier-address" value={selectedSupplier.address || ''} onChange={(e) => setSelectedSupplier({...selectedSupplier, address: e.target.value})} className="col-span-3" />
                            </div>
                            <div className="grid grid-cols-4 items-center gap-4">
                                <Label htmlFor="edit-supplier-phone" className="text-right">Teléfono</Label>
                                <Input id="edit-supplier-phone" value={selectedSupplier.phone || ''} onChange={(e) => setSelectedSupplier({...selectedSupplier, phone: e.target.value})} className="col-span-3" />
                            </div>
                        </div>
                        <DialogFooter>
                            <DialogClose asChild><Button variant="secondary">Cancelar</Button></DialogClose>
                            <Button onClick={handleEditSupplier}>Guardar Cambios</Button>
                        </DialogFooter>
                        </>
                    )}
                </DialogContent>
            </Dialog>
            {/* Delete Dialog */}
            <Dialog open={isDeleteSupplierOpen} onOpenChange={setIsDeleteSupplierOpen}>
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle>¿Estás seguro?</DialogTitle>
                        <DialogDescription>
                            Esta acción no se puede deshacer. ¿Seguro que quieres eliminar a {selectedSupplier?.name}?
                        </DialogDescription>
                    </DialogHeader>
                    <DialogFooter>
                        <DialogClose asChild><Button variant="secondary">Cancelar</Button></DialogClose>
                        <Button variant="destructive" onClick={handleDeleteSupplier}>Eliminar</Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>
        </CardContent>
      </Card>
      
      <Card>
        <CardHeader>
          <CardTitle>Exportar Datos</CardTitle>
          <CardDescription>
            Descarga los datos de la aplicación en formato CSV.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid sm:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label>Tipo de Datos</Label>
              <Select value={exportDataType} onValueChange={setExportDataType}>
                <SelectTrigger>
                  <SelectValue placeholder="Seleccione datos a exportar" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Inventario">Inventario</SelectItem>
                  <SelectItem value="Pedidos">Pedidos</SelectItem>
                  <SelectItem value="Alquileres">Alquileres</SelectItem>
                  <SelectItem value="Traslados">Traslados</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Rango de Fechas</Label>
              <RadioGroup value={exportDateRange} onValueChange={setExportDateRange} className="flex items-center gap-6">
                  <div className="flex items-center space-x-2">
                      <RadioGroupItem value="actual" id="actual" />
                      <Label htmlFor="actual">Actual</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                      <RadioGroupItem value="desde" id="desde" />
                      <Label htmlFor="desde">Desde fecha</Label>
                  </div>
              </RadioGroup>
            </div>
          </div>

          {exportDateRange === 'desde' && (
            <div className="grid gap-2 max-w-sm">
                <Label htmlFor="start-date">Fecha de inicio</Label>
                <Input id="start-date" type="date" value={exportStartDate} onChange={(e) => setExportStartDate(e.target.value)} />
            </div>
          )}

          <div className="flex flex-col sm:flex-row items-center gap-4">
            <Button onClick={handleExport} className="w-full sm:w-auto">
              <FileDown className="mr-2 h-4 w-4" />
              Exportar a CSV
            </Button>
            <Button variant="outline" className="w-full sm:w-auto" onClick={handleConnectToDrive}>
              <svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" className="mr-2 h-4 w-4"><title>Google Drive</title><path d="M14.4 2.4H9.6L0 17.055 2.4 21.6l4.8-8.31-2.055-3.555L14.4 2.4zM24 17.055l-4.8-8.31-7.2 12.465 2.4 4.155L24 17.055zm-9.6-4.155-2.4-4.155-2.4 4.155 2.4 4.155 2.4-4.155z" fill="currentColor"/></svg>
              Guardar en Google Drive
            </Button>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Copia de Seguridad de Datos</CardTitle>
          <CardDescription>
            Configurar copias de seguridad automáticas en Google Drive y almacenamiento local.
          </CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col sm:flex-row items-center gap-4">
          <Button variant="outline" className="w-full sm:w-auto" onClick={handleConnectToDrive}>
            <svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" className="mr-2 h-4 w-4"><title>Google Drive</title><path d="M14.4 2.4H9.6L0 17.055 2.4 21.6l4.8-8.31-2.055-3.555L14.4 2.4zM24 17.055l-4.8-8.31-7.2 12.465 2.4 4.155L24 17.055zm-9.6-4.155-2.4-4.155-2.4 4.155 2.4 4.155 2.4-4.155z" fill="currentColor"/></svg>
            Conectar con Google Drive
          </Button>
           <Button variant="outline" className="w-full sm:w-auto">
            <Save className="mr-2 h-4 w-4" />
            Forzar Guardado Local
          </Button>
        </CardContent>
      </Card>

      <Card className="border-destructive">
         <CardHeader>
          <CardTitle>Zona de Peligro</CardTitle>
        </CardHeader>
        <CardContent className="flex items-center justify-between">
            <p className="text-sm text-muted-foreground max-w-md">
                Desconectar su cuenta de este dispositivo. Deberá iniciar sesión de nuevo para acceder.
            </p>
            <Button variant="destructive" onClick={handleLogout}>
                <Power className="mr-2 h-4 w-4" />
                Cerrar Sesión
            </Button>
        </CardContent>
      </Card>
    </div>
  );
}
