
"use client";

import React, { useState, useRef, useEffect, useCallback } from "react";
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
import { PlusCircle, Edit, Camera, RefreshCcw, Upload, Video, VideoOff, Image as ImageIcon } from "lucide-react";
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
import { useToast } from "@/components/ui/use-toast";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import Image from "next/image";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";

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
    media: undefined,
};

export default function InventoryPage() {
    const { role } = useAuth();
    const { toast } = useToast();
    const [inventory, setInventory] = useState<Machine[]>(initialInventory);
    const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
    const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
    const [selectedItem, setSelectedItem] = useState<Machine | null>(null);
    const [editedItem, setEditedItem] = useState<Machine | null>(null);
    const [newItem, setNewItem] = useState<Omit<Machine, 'id'>>(initialNewItemState);

    // Camera state and refs
    const videoRef = useRef<HTMLVideoElement>(null);
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const fileInputRef = useRef<HTMLInputElement>(null);
    const mediaRecorderRef = useRef<MediaRecorder | null>(null);

    const [hasCameraPermission, setHasCameraPermission] = useState<boolean | null>(null);
    const [capturedMedia, setCapturedMedia] = useState<{url: string, type: 'image' | 'video'} | null>(null);
    const [activeTab, setActiveTab] = useState("camera");
    const [isRecording, setIsRecording] = useState(false);
    const [recordedChunks, setRecordedChunks] = useState<Blob[]>([]);

    const stopCameraStream = useCallback(() => {
        if (videoRef.current && videoRef.current.srcObject) {
            const stream = videoRef.current.srcObject as MediaStream;
            stream.getTracks().forEach(track => track.stop());
            videoRef.current.srcObject = null;
        }
    }, []);

     const getCameraPermission = useCallback(async (isMounted: boolean) => {
        if (activeTab !== 'camera' || !isAddDialogOpen) return;
        try {
            if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
                console.error('getUserMedia not supported on this browser');
                if (isMounted) setHasCameraPermission(false);
                return;
            }
            const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: "environment" }, audio: true });
            if (isMounted) {
                setHasCameraPermission(true);
                if (videoRef.current) {
                    videoRef.current.srcObject = stream;
                    mediaRecorderRef.current = new MediaRecorder(stream);
                    mediaRecorderRef.current.ondataavailable = (event) => {
                        if (event.data.size > 0) {
                            setRecordedChunks((prev) => [...prev, event.data]);
                        }
                    };
                }
            }
        } catch (error) {
            console.error('Error accessing camera:', error);
            if (isMounted) {
                setHasCameraPermission(false);
                toast({
                    variant: 'destructive',
                    title: 'Acceso a la cámara denegado',
                    description: 'Por favor, habilita los permisos de la cámara y micrófono en la configuración de tu navegador.',
                });
            }
        }
    }, [activeTab, toast, isAddDialogOpen]);

    useEffect(() => {
        let isMounted = true;
        if (isAddDialogOpen && activeTab === 'camera') {
            getCameraPermission(isMounted);
        } else {
            stopCameraStream();
        }

        return () => {
            isMounted = false;
            stopCameraStream();
        }
    }, [isAddDialogOpen, activeTab, getCameraPermission, stopCameraStream]);


    const handleCapture = () => {
        const video = videoRef.current;
        const canvas = canvasRef.current;
        if (video && canvas) {
            canvas.width = video.videoWidth;
            canvas.height = video.videoHeight;
            const context = canvas.getContext('2d');
            context?.drawImage(video, 0, 0, video.videoWidth, video.videoHeight);
            const dataUrl = canvas.toDataURL('image/jpeg');
            setCapturedMedia({ url: dataUrl, type: 'image' });
            setNewItem(prev => ({ ...prev, media: dataUrl }));
        }
    };

    const handleStartRecording = () => {
        if (mediaRecorderRef.current && mediaRecorderRef.current.state === 'inactive') {
            setRecordedChunks([]);
            mediaRecorderRef.current.start();
            setIsRecording(true);
        }
    };

    const handleStopRecording = () => {
        if (mediaRecorderRef.current && mediaRecorderRef.current.state === 'recording') {
            mediaRecorderRef.current.stop();
            setIsRecording(false);
        }
    };

     useEffect(() => {
        if (!isRecording && recordedChunks.length > 0) {
            const blob = new Blob(recordedChunks, { type: 'video/webm' });
            const url = URL.createObjectURL(blob);
            setCapturedMedia({ url, type: 'video' });
            
            const reader = new FileReader();
            reader.readAsDataURL(blob);
            reader.onloadend = () => {
                const base64data = reader.result as string;
                setNewItem(prev => ({...prev, media: base64data}));
            };
        }
    }, [isRecording, recordedChunks]);

    const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = (e) => {
                const dataUrl = e.target?.result as string;
                const type = file.type.startsWith('image/') ? 'image' : 'video';
                setCapturedMedia({ url: dataUrl, type });
                setNewItem(prev => ({ ...prev, media: dataUrl }));
            };
            reader.readAsDataURL(file);
        }
    };

    const handleRetake = () => {
        setCapturedMedia(null);
        setRecordedChunks([]);
        setNewItem(prev => ({ ...prev, media: undefined }));
        if (fileInputRef.current) {
            fileInputRef.current.value = "";
        }
    };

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

    const handleNewItemSelectChange = (name: keyof Omit<Machine, 'id' | 'name' | 'quantity' | 'media'>) => (value: string) => {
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
        setCapturedMedia(null);
        setRecordedChunks([]);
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
            <DialogContent className="sm:max-w-4xl">
                <DialogHeader>
                    <DialogTitle>Añadir Nuevo Item</DialogTitle>
                    <DialogDescription>
                        Complete toda la información del nuevo item de inventario incluyendo imagen actual
                    </DialogDescription>
                </DialogHeader>
                <div className="grid md:grid-cols-2 gap-8 py-4">
                    <div className="space-y-4">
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
                     <div className="space-y-2">
                         <Label>Registrar Imagen o Video</Label>
                        <Card>
                            <CardContent className="p-4 space-y-4">
                                {capturedMedia ? (
                                    <div className="space-y-4">
                                        {capturedMedia.type === 'image' ? (
                                            <img src={capturedMedia.url} alt="Preview" className="rounded-md w-full" data-ai-hint="captured photo" />
                                        ) : (
                                            <video src={capturedMedia.url} controls className="rounded-md w-full" data-ai-hint="captured video" />
                                        )}
                                        <Button onClick={handleRetake} variant="outline" className="w-full">
                                            <RefreshCcw className="mr-2 h-4 w-4" />
                                            {activeTab === 'camera' ? 'Tomar de nuevo' : 'Elegir otro archivo'}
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
                                                <div className="flex gap-2">
                                                    <Button onClick={handleCapture} disabled={hasCameraPermission !== true || isRecording} className="w-full">
                                                        <Camera className="mr-2 h-4 w-4" />
                                                        Foto
                                                    </Button>
                                                    {!isRecording ? (
                                                        <Button onClick={handleStartRecording} disabled={hasCameraPermission !== true} className="w-full">
                                                            <Video className="mr-2 h-4 w-4" />
                                                            Video
                                                        </Button>
                                                    ) : (
                                                        <Button onClick={handleStopRecording} variant="destructive" className="w-full">
                                                            <VideoOff className="mr-2 h-4 w-4" />
                                                            Detener
                                                        </Button>
                                                    )}
                                                </div>
                                            </div>
                                        </TabsContent>
                                        <TabsContent value="upload" className="mt-4">
                                            <div className="flex flex-col items-center justify-center space-y-4 p-8 bg-muted/50 rounded-md">
                                                <Upload className="h-10 w-10 text-muted-foreground" />
                                                <p className="text-muted-foreground text-center">Selecciona un archivo de imagen o video</p>
                                                <Input 
                                                    ref={fileInputRef}
                                                    type="file" 
                                                    accept="image/*,video/*" 
                                                    onChange={handleFileChange}
                                                    className="w-full max-w-xs"
                                                />
                                            </div>
                                        </TabsContent>
                                    </Tabs>
                                )}
                            </CardContent>
                        </Card>
                        <canvas ref={canvasRef} className="hidden"></canvas>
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
                <TableHead>Imagen</TableHead>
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
                   <TableCell>
                    {item.media ? (
                         <Popover>
                            <PopoverTrigger asChild>
                                <Button variant="ghost" size="icon">
                                    <ImageIcon className="h-5 w-5" />
                                </Button>
                            </PopoverTrigger>
                            <PopoverContent className="w-80">
                                {item.media.startsWith('data:image') ? (
                                     <Image src={item.media} alt={item.name} width={320} height={240} className="rounded-md" />
                                ) : (
                                    <video src={item.media} controls className="rounded-md w-full" />
                                )}
                            </PopoverContent>
                        </Popover>
                    ) : (
                        <div className="w-10 h-10 flex items-center justify-center text-muted-foreground">
                            -
                        </div>
                    )}
                  </TableCell>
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
