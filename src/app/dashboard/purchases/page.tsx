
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
import { CheckCircle, Clock, Truck } from "lucide-react";
import { useAuth } from "@/context/AuthContext";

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
    const [purchases, setPurchases] = useState<Purchase[]>(initialPurchases);
    const [suppliers, setSuppliers] = useState<Supplier[]>(initialSuppliers);

    const getSupplierName = (supplierId: string) => {
        return suppliers.find(s => s.id === supplierId)?.name || 'N/A';
    }

  return (
    <div className="flex flex-col gap-8">
      <div className="flex items-center justify-between">
          <div>
              <h1 className="text-3xl font-bold font-headline">Seguimiento de Pedidos</h1>
              <p className="text-muted-foreground">Listado de pedidos a proveedores.</p>
          </div>
        <div className="flex gap-2">
            <Button>
            <PlusCircle className="mr-2 h-4 w-4" />
            Añadir Pedido
            </Button>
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
