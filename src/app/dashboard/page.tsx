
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
import { Truck, Wrench, CheckCircle2, AlertTriangle, Clock, Ban, Repeat, ShoppingCart, Warehouse, CheckCircle, Ban as FinalizadoIcon } from "lucide-react";
import { recentTransfers, inventory, purchases, rentals, suppliers } from "@/lib/data";
import { Status, Transfer, Purchase, PurchaseStatus, Rental, RentalStatus } from "@/lib/types";
import { StatusOkIcon, StatusNotOkIcon, StatusPendingIcon, StatusDownIcon } from "@/components/icons/status-icons";
import Link from "next/link";
import { Button } from "@/components/ui/button";

function getStatusBadgeVariant(status: Status | PurchaseStatus | RentalStatus) {
  switch (status) {
    case "Estado OK":
    case "OK":
    case "Activo":
      return "default";
    case "Estado NO OK":
    case "Pendiente":
      return "destructive";
    case "Pendiente Reparar":
    case "En Tránsito":
      return "secondary";
    case "Baja":
    case "Finalizado":
      return "outline";
    default:
      return "default";
  }
}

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

function getPurchaseStatusIcon(status: PurchaseStatus) {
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

function getRentalStatusIcon(status: RentalStatus) {
    switch (status) {
      case "Activo":
          return <CheckCircle className="h-5 w-5 text-green-500" />;
      case "Pendiente":
          return <Clock className="h-5 w-5 text-orange-500" />;
      case "Finalizado":
          return <FinalizadoIcon className="h-5 w-5 text-gray-500" />;
      default:
          return null;
    }
}


const getSupplierName = (supplierId: string) => {
    return suppliers.find(s => s.id === supplierId)?.name || 'N/A';
}

export default function DashboardPage() {
  const stats = {
    inTransit: recentTransfers.length,
    needsRepair: inventory.filter(
      (item) => item.status === "Pendiente Reparar"
    ).length,
    ok: inventory.filter((item) => item.status === "Estado OK").length,
    notOk: inventory.filter((item) => item.status === "Estado NO OK").length,
  };

  const criticalInventory = inventory.filter(item => item.status === "Estado NO OK" || item.status === "Pendiente Reparar").slice(0, 5);
  const recentPurchases = purchases.filter(p => p.status !== 'OK').slice(0, 5);
  const activeRentals = rentals.filter(r => r.status === 'Activo').slice(0, 5);


  return (
    <div className="flex flex-col gap-8">
      <h1 className="text-3xl font-bold font-headline">RESUMEN</h1>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">En Tránsito</CardTitle>
            <Truck className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.inTransit}</div>
            <p className="text-xs text-muted-foreground">
              Maquinaria actualmente en traslado
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Pendiente Reparar
            </CardTitle>
            <Wrench className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.needsRepair}</div>
            <p className="text-xs text-muted-foreground">
              Items que requieren mantenimiento
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Estado OK</CardTitle>
            <CheckCircle2 className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.ok}</div>
            <p className="text-xs text-muted-foreground">
              Items en condición óptima
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Estado NO OK</CardTitle>
            <AlertTriangle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.notOk}</div>
            <p className="text-xs text-muted-foreground">Items con problemas</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-8 md:grid-cols-2">

        <Card>
            <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle>Inventario Crítico</CardTitle>
                <Button asChild variant="outline" size="sm">
                    <Link href="/dashboard/inventory">Ver todo</Link>
                </Button>
            </CardHeader>
            <CardContent>
            <Table>
                <TableHeader>
                <TableRow>
                    <TableHead>Item</TableHead>
                    <TableHead>Estado</TableHead>
                    <TableHead>Ubicación</TableHead>
                </TableRow>
                </TableHeader>
                <TableBody>
                {criticalInventory.map((item) => (
                    <TableRow key={item.id}>
                    <TableCell className="font-medium text-xs">{item.name}</TableCell>
                    <TableCell>
                        <div className="flex items-center gap-2">
                        {getStatusIcon(item.status)}
                        <span>{item.status}</span>
                        </div>
                    </TableCell>
                    <TableCell>{item.location}</TableCell>
                    </TableRow>
                ))}
                </TableBody>
            </Table>
            </CardContent>
        </Card>

        <Card>
            <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle>Seguimiento de Traslados</CardTitle>
                 <Button asChild variant="outline" size="sm">
                    <Link href="/dashboard/transfers/new">Nuevo Traslado</Link>
                </Button>
            </CardHeader>
            <CardContent>
            <Table>
                <TableHeader>
                <TableRow>
                    <TableHead>Máquina</TableHead>
                    <TableHead>Destino</TableHead>
                    <TableHead>Responsable</TableHead>
                </TableRow>
                </TableHeader>
                <TableBody>
                {recentTransfers.slice(0, 5).map((transfer: Transfer) => (
                    <TableRow key={transfer.id}>
                    <TableCell className="font-medium text-xs">{transfer.item}</TableCell>
                    <TableCell>{transfer.destination}</TableCell>
                    <TableCell>{transfer.responsible}</TableCell>
                    </TableRow>
                ))}
                </TableBody>
            </Table>
            </CardContent>
        </Card>

        <Card>
            <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle>Pedidos Recientes</CardTitle>
                <Button asChild variant="outline" size="sm">
                    <Link href="/dashboard/purchases">Ver todos</Link>
                </Button>
            </CardHeader>
            <CardContent>
            <Table>
                <TableHeader>
                <TableRow>
                    <TableHead>Pieza</TableHead>
                    <TableHead>Proveedor</TableHead>
                    <TableHead>Estado</TableHead>
                </TableRow>
                </TableHeader>
                <TableBody>
                {recentPurchases.map((item: Purchase) => (
                    <TableRow key={item.id}>
                    <TableCell className="font-medium text-xs">{item.part}</TableCell>
                    <TableCell>{getSupplierName(item.supplierId)}</TableCell>
                    <TableCell>
                        <div className="flex items-center gap-2">
                            {getPurchaseStatusIcon(item.status)}
                            <Badge variant={getStatusBadgeVariant(item.status)}>{item.status}</Badge>
                        </div>
                    </TableCell>
                    </TableRow>
                ))}
                </TableBody>
            </Table>
            </CardContent>
        </Card>

        <Card>
            <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle>Alquileres Activos</CardTitle>
                <Button asChild variant="outline" size="sm">
                    <Link href="/dashboard/rentals">Ver todos</Link>
                </Button>
            </CardHeader>
            <CardContent>
            <Table>
                <TableHeader>
                <TableRow>
                    <TableHead>Item</TableHead>
                    <TableHead>Proveedor</TableHead>
                    <TableHead>Devolución</TableHead>
                </TableRow>
                </TableHeader>
                <TableBody>
                {activeRentals.map((item: Rental) => (
                    <TableRow key={item.id}>
                    <TableCell className="font-medium text-xs">{item.item}</TableCell>
                    <TableCell>{item.supplier}</TableCell>
                    <TableCell>{item.endDate}</TableCell>
                    </TableRow>
                ))}
                </TableBody>
            </Table>
            </CardContent>
        </Card>

      </div>
    </div>
  );
}
