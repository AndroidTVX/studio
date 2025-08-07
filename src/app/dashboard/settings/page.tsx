
"use client";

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
import { UserPlus, Save, Power } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { useRouter } from "next/navigation";

export default function SettingsPage() {
  const { role, logout } = useAuth();
  const router = useRouter();

  const handleLogout = () => {
    logout();
    router.push('/login');
  }

  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="text-3xl font-bold font-headline">Configuración</h1>
        <p className="text-muted-foreground">
          Gestionar usuarios, datos y preferencias de la aplicación.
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
              <Label htmlFor="new-user-email">Email del Nuevo Usuario</Label>
              <Input id="new-user-email" placeholder="usuario@ejemplo.com" disabled={role !== 'Admin'} />
            </div>
            <Button disabled={role !== 'Admin'}>
              <UserPlus className="mr-2 h-4 w-4" />
              Crear Usuario
            </Button>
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
          <CardTitle>Copia de Seguridad de Datos</CardTitle>
          <CardDescription>
            Configurar copias de seguridad automáticas en Google Drive y almacenamiento local.
          </CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col sm:flex-row items-center gap-4">
          <Button variant="outline" className="w-full sm:w-auto">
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
