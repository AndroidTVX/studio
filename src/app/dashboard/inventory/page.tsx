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
  import { PlusCircle } from "lucide-react";
  import { inventory } from "@/lib/data";
  import { Machine, Status } from "@/lib/types";
  import { StatusOkIcon, StatusNotOkIcon, StatusPendingIcon, StatusDownIcon } from "@/components/icons/status-icons";

  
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
  
  export default function InventoryPage() {
    return (
      <div className="flex flex-col gap-8">
        <div className="flex items-center justify-between">
            <div>
                <h1 className="text-3xl font-bold font-headline">Inventario de Maquinaria</h1>
                <p className="text-muted-foreground">Listado completo de maquinaria y accesorios.</p>
            </div>
          <Button>
            <PlusCircle className="mr-2 h-4 w-4" />
            Añadir Item
          </Button>
        </div>
  
        <Card>
          <CardContent className="pt-6">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>ID</TableHead>
                  <TableHead>Nombre del Item</TableHead>
                  <TableHead>Cantidad Total</TableHead>
                  <TableHead>Estado Actual</TableHead>
                  <TableHead>Ubicación Actual</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {inventory.map((item: Machine) => (
                  <TableRow key={item.id}>
                    <TableCell className="font-mono text-sm">{item.id}</TableCell>
                    <TableCell className="font-medium">{item.name}</TableCell>
                    <TableCell>{item.quantity}</TableCell>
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
      </div>
    );
  }
  