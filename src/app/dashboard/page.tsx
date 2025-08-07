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
import { Truck, Wrench, CheckCircle2, AlertTriangle, Clock, XCircle } from "lucide-react";
import { recentTransfers, inventory } from "@/lib/data";
import { Status, Transfer } from "@/lib/types";
import { StatusOkIcon, StatusNotOkIcon, StatusPendingIcon, StatusDownIcon } from "@/components/icons/status-icons";

function getStatusBadgeVariant(status: Status) {
  switch (status) {
    case "Estado OK":
      return "default";
    case "Estado NO OK":
      return "destructive";
    case "Pendiente Reparar":
      return "secondary";
    case "Baja":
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
        return <StatusPendingIcon className="h-5 w-5 text-yellow-500" />;
      case 'Baja':
        return <StatusDownIcon className="h-5 w-5 text-gray-500" />;
      default:
        return null;
    }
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

  return (
    <div className="flex flex-col gap-8">
      <h1 className="text-3xl font-bold font-headline">Dashboard</h1>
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

      <Card>
        <CardHeader>
          <CardTitle>Seguimiento de Traslados Recientes</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Máquina/Accesorio</TableHead>
                <TableHead>Estado</TableHead>
                <TableHead>Destino</TableHead>
                <TableHead>Barco</TableHead>
                <TableHead>Responsable</TableHead>
                <TableHead>Fecha</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {recentTransfers.map((transfer: Transfer) => (
                <TableRow key={transfer.id}>
                  <TableCell className="font-medium">{transfer.item}</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                        {getStatusIcon(transfer.status)}
                        <span className="hidden md:inline">{transfer.status}</span>
                    </div>
                  </TableCell>
                  <TableCell>{transfer.destination}</TableCell>
                  <TableCell>{transfer.boat}</TableCell>
                  <TableCell>{transfer.responsible}</TableCell>
                  <TableCell>{transfer.date}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
