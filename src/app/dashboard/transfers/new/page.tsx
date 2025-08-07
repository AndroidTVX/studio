
"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";

import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormDescription,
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
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { useToast } from "@/components/ui/use-toast";
import { inventory, destinations, statuses } from "@/lib/data";

const transferFormSchema = z.object({
  item: z.string({ required_error: "Debe seleccionar una máquina." }),
  destination: z.string({ required_error: "Debe seleccionar un destino." }),
  boat: z.string().min(1, "El nombre del barco es requerido."),
  responsible: z.string().min(1, "La persona responsable es requerida."),
  recipient: z.string().min(1, "La persona que recibe es requerida."),
  status: z.string({ required_error: "Debe seleccionar un estado." }),
  image: z.any().optional(),
  comments: z.string().optional(),
});

type TransferFormValues = z.infer<typeof transferFormSchema>;

export default function NewTransferPage() {
    const { toast } = useToast()

  const form = useForm<TransferFormValues>({
    resolver: zodResolver(transferFormSchema),
    defaultValues: {
      boat: "",
      responsible: "",
      recipient: "",
      comments: "",
    },
  });

  function onSubmit(data: TransferFormValues) {
    toast({
        title: "Traslado Registrado",
        description: `La máquina ${data.item} ha sido registrada con destino a ${data.destination}.`,
        className: "bg-primary text-primary-foreground",
    })
    console.log(data);
    form.reset();
  }

  return (
    <div className="flex flex-col gap-8">
        <div>
            <h1 className="text-3xl font-bold font-headline">Registrar Nuevo Traslado</h1>
            <p className="text-muted-foreground">Complete el formulario para documentar el movimiento de maquinaria.</p>
        </div>
      <Card>
        <CardContent className="pt-6">
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
                <div className="grid md:grid-cols-2 gap-8">
                    <FormField
                        control={form.control}
                        name="item"
                        render={({ field }) => (
                            <FormItem>
                            <FormLabel>Máquina o Accesorio</FormLabel>
                            <Select onValueChange={field.onChange} defaultValue={field.value}>
                                <FormControl>
                                <SelectTrigger>
                                    <SelectValue placeholder="Seleccione un item" />
                                </SelectTrigger>
                                </FormControl>
                                <SelectContent>
                                {inventory.map(item => (
                                    <SelectItem key={item.id} value={item.name}>{item.name}</SelectItem>
                                ))}
                                </SelectContent>
                            </Select>
                            <FormMessage />
                            </FormItem>
                        )}
                    />
                    <FormField
                        control={form.control}
                        name="destination"
                        render={({ field }) => (
                            <FormItem>
                            <FormLabel>Sitio de Destino</FormLabel>
                            <Select onValueChange={field.onChange} defaultValue={field.value}>
                                <FormControl>
                                <SelectTrigger>
                                    <SelectValue placeholder="Seleccione un destino" />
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
                        name="boat"
                        render={({ field }) => (
                            <FormItem>
                            <FormLabel>Barco</FormLabel>
                            <FormControl>
                                <Input placeholder="Ej: Yate 'El Veloz'" {...field} />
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
                            <FormLabel>Estado Actual del Item</FormLabel>
                            <Select onValueChange={field.onChange} defaultValue={field.value}>
                                <FormControl>
                                <SelectTrigger>
                                    <SelectValue placeholder="Seleccione un estado" />
                                </SelectTrigger>
                                </FormControl>
                                <SelectContent>
                                {statuses.map(status => (
                                    <SelectItem key={status} value={status}>{status}</SelectItem>
                                ))}
                                </SelectContent>
                            </Select>
                            <FormMessage />
                            </FormItem>
                        )}
                    />
                     <FormField
                        control={form.control}
                        name="responsible"
                        render={({ field }) => (
                            <FormItem>
                            <FormLabel>Persona Responsable del Traslado</FormLabel>
                            <FormControl>
                                <Input placeholder="Nombre de quien se hace cargo" {...field} />
                            </FormControl>
                            <FormMessage />
                            </FormItem>
                        )}
                    />
                     <FormField
                        control={form.control}
                        name="recipient"
                        render={({ field }) => (
                            <FormItem>
                            <FormLabel>Persona que Recibe</FormLabel>
                            <FormControl>
                                <Input placeholder="Nombre de quien recibe" {...field} />
                            </FormControl>
                            <FormMessage />
                            </FormItem>
                        )}
                    />
                </div>
                
                <div className="grid md:grid-cols-2 gap-8">
                     <FormField
                        control={form.control}
                        name="image"
                        render={({ field }) => (
                            <FormItem>
                            <FormLabel>Registrar Imagen (Cámara)</FormLabel>
                            <FormControl>
                                <Input type="file" accept="image/*" capture="environment" {...field} />
                            </FormControl>
                            <FormDescription>
                                Capture una imagen del estado actual del item.
                            </FormDescription>
                            <FormMessage />
                            </FormItem>
                        )}
                    />
                    <FormField
                        control={form.control}
                        name="comments"
                        render={({ field }) => (
                            <FormItem>
                            <FormLabel>Comentarios Adicionales</FormLabel>
                            <FormControl>
                                <Textarea
                                placeholder="Describa problemas, deterioros, faltantes, etc."
                                className="resize-none"
                                {...field}
                                />
                            </FormControl>
                            <FormMessage />
                            </FormItem>
                        )}
                    />
                </div>

              <Button type="submit" className="bg-accent hover:bg-accent/90">Registrar Traslado</Button>
            </form>
          </Form>
        </CardContent>
      </Card>
    </div>
  );
}
