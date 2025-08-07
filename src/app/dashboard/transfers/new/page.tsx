
"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import React, { useState, useRef, useEffect } from 'react';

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
import { Card, CardContent } from "@/components/ui/card";
import { useToast } from "@/components/ui/use-toast";
import { inventory, destinations, statuses } from "@/lib/data";
import { Camera, RefreshCcw, Upload } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const transferFormSchema = z.object({
  item: z.string({ required_error: "Debe seleccionar una máquina." }),
  destination: z.string({ required_error: "Debe seleccionar un destino." }),
  boat: z.string().min(1, "El nombre del barco es requerido."),
  responsible: z.string().min(1, "La persona responsable es requerida."),
  recipient: z.string().min(1, "La persona que recibe es requerida."),
  status: z.string({ required_error: "Debe seleccionar un estado." }),
  image: z.string().optional(),
  comments: z.string().optional(),
});

type TransferFormValues = z.infer<typeof transferFormSchema>;

export default function NewTransferPage() {
    const { toast } = useToast();
    const videoRef = useRef<HTMLVideoElement>(null);
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const fileInputRef = useRef<HTMLInputElement>(null);
    const [hasCameraPermission, setHasCameraPermission] = useState<boolean | null>(null);
    const [capturedImage, setCapturedImage] = useState<string | null>(null);
    const [activeTab, setActiveTab] = useState("camera");


    const form = useForm<TransferFormValues>({
        resolver: zodResolver(transferFormSchema),
        defaultValues: {
            boat: "",
            responsible: "",
            recipient: "",
            comments: "",
        },
    });

    useEffect(() => {
        const getCameraPermission = async () => {
          try {
            if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
                console.error('getUserMedia not supported on this browser');
                setHasCameraPermission(false);
                return;
            }
            const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: "environment" } });
            setHasCameraPermission(true);
    
            if (videoRef.current) {
              videoRef.current.srcObject = stream;
            }
          } catch (error) {
            console.error('Error accessing camera:', error);
            setHasCameraPermission(false);
            if (activeTab === 'camera') {
              toast({
                variant: 'destructive',
                title: 'Acceso a la cámara denegado',
                description: 'Por favor, habilita los permisos de la cámara en la configuración de tu navegador.',
              });
            }
          }
        };
    
        if (activeTab === 'camera') {
            getCameraPermission();
        }

        return () => {
            if (videoRef.current && videoRef.current.srcObject) {
                const stream = videoRef.current.srcObject as MediaStream;
                stream.getTracks().forEach(track => track.stop());
            }
        }
    }, [toast, activeTab]);

    const handleCapture = () => {
        const video = videoRef.current;
        const canvas = canvasRef.current;
        if (video && canvas) {
            canvas.width = video.videoWidth;
            canvas.height = video.videoHeight;
            const context = canvas.getContext('2d');
            context?.drawImage(video, 0, 0, video.videoWidth, video.videoHeight);
            const dataUrl = canvas.toDataURL('image/jpeg');
            setCapturedImage(dataUrl);
            form.setValue('image', dataUrl);
        }
    };

    const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = (e) => {
                const dataUrl = e.target?.result as string;
                setCapturedImage(dataUrl);
                form.setValue('image', dataUrl);
            };
            reader.readAsDataURL(file);
        }
    };

    const handleRetake = () => {
        setCapturedImage(null);
        form.setValue('image', undefined);
        if (fileInputRef.current) {
            fileInputRef.current.value = "";
        }
    };


    function onSubmit(data: TransferFormValues) {
        toast({
            title: "Traslado Registrado",
            description: `La máquina ${data.item} ha sido registrada con destino a ${data.destination}.`,
            className: "bg-primary text-primary-foreground",
        })
        console.log(data);
        form.reset();
        setCapturedImage(null);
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
                            <FormLabel>Persona Responsable (quien se hace cargo)</FormLabel>
                            <FormControl>
                                <Input placeholder="Nombre de quien transporta el item" {...field} />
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
                        render={() => (
                            <FormItem>
                                <FormLabel>Registrar Imagen</FormLabel>
                                <FormControl>
                                    <Card>
                                        <CardContent className="p-4 space-y-4">
                                            {capturedImage ? (
                                                <div className="space-y-4">
                                                    <img src={capturedImage} alt="Preview" className="rounded-md w-full" data-ai-hint="captured photo" />
                                                    <Button onClick={handleRetake} variant="outline" className="w-full">
                                                        <RefreshCcw className="mr-2 h-4 w-4" />
                                                        {activeTab === 'camera' ? 'Tomar de nuevo' : 'Elegir otra imagen'}
                                                    </Button>
                                                </div>
                                            ) : (
                                                <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
                                                    <TabsList className="grid w-full grid-cols-2">
                                                        <TabsTrigger value="camera">Cámara</TabsTrigger>
                                                        <TabsTrigger value="upload">Subir Archivo</TabsTrigger>
                                                    </TabsList>
                                                    <TabsContent value="camera" className="mt-4">
                                                        <div className="space-y-4">
                                                            <div className="relative w-full aspect-video bg-muted rounded-md overflow-hidden">
                                                                <video ref={videoRef} className="w-full h-full object-cover" autoPlay playsInline muted />
                                                                {hasCameraPermission === false && (
                                                                <div className="absolute inset-0 flex items-center justify-center p-4">
                                                                    <Alert variant="destructive">
                                                                        <AlertTitle>Cámara no disponible</AlertTitle>
                                                                        <AlertDescription>
                                                                            No se pudo acceder a la cámara. Por favor, revisa los permisos.
                                                                        </AlertDescription>
                                                                    </Alert>
                                                                </div>
                                                                )}
                                                            </div>
                                                            <Button onClick={handleCapture} disabled={hasCameraPermission !== true} className="w-full">
                                                                <Camera className="mr-2 h-4 w-4" />
                                                                Capturar Foto
                                                            </Button>
                                                        </div>
                                                    </TabsContent>
                                                    <TabsContent value="upload" className="mt-4">
                                                        <div className="flex flex-col items-center justify-center space-y-4 p-8 bg-muted/50 rounded-md">
                                                            <Upload className="h-10 w-10 text-muted-foreground" />
                                                            <p className="text-muted-foreground text-center">Selecciona un archivo de imagen</p>
                                                            <Input 
                                                                ref={fileInputRef}
                                                                type="file" 
                                                                accept="image/*" 
                                                                onChange={handleFileChange}
                                                                className="w-full max-w-xs"
                                                            />
                                                        </div>
                                                    </TabsContent>
                                                </Tabs>
                                            )}
                                        </CardContent>
                                    </Card>
                                </FormControl>
                                <FormDescription>
                                    Capture o suba una imagen del estado actual del item.
                                </FormDescription>
                                <FormMessage />
                                <canvas ref={canvasRef} className="hidden"></canvas>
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
