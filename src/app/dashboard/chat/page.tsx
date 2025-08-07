
"use client";

import React, { useState, useRef, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Send } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { ScrollArea } from '@/components/ui/scroll-area';
import { cn } from '@/lib/utils';

interface Message {
  id: number;
  text: string;
  sender: 'Admin' | 'Juan Pérez' | 'Ana Gómez';
  avatar: string;
  isCurrentUser: boolean;
}

const initialMessages: Message[] = [
  { id: 1, text: "Hola equipo, ¿cómo va el proyecto del Yate 'Sirena'?", sender: 'Admin', avatar: 'https://placehold.co/100x100.png', isCurrentUser: true },
  { id: 2, text: "¡Hola! Todo en orden por aquí. La Hidrolavadora Kärcher ya está en STP.", sender: 'Juan Pérez', avatar: 'https://placehold.co/100x100.png', isCurrentUser: false },
  { id: 3, text: "Recibido. Yo estoy coordinando el traslado de la aspiradora a Vilanova.", sender: 'Ana Gómez', avatar: 'https://placehold.co/100x100.png', isCurrentUser: false },
  { id: 4, text: "Perfecto, gracias por la actualización. Manténganme informado.", sender: 'Admin', avatar: 'https://placehold.co/100x100.png', isCurrentUser: true },
];


export default function ChatPage() {
    const [messages, setMessages] = useState<Message[]>(initialMessages);
    const [newMessage, setNewMessage] = useState('');
    const scrollAreaRef = useRef<HTMLDivElement>(null);

    const handleSendMessage = (e: React.FormEvent) => {
        e.preventDefault();
        if (newMessage.trim() === '') return;

        const message: Message = {
            id: messages.length + 1,
            text: newMessage,
            sender: 'Admin',
            avatar: 'https://placehold.co/100x100.png',
            isCurrentUser: true,
        };

        setMessages([...messages, message]);
        setNewMessage('');
    };

    useEffect(() => {
        // TODO: This is a temp fix to scroll to bottom.
        // A better solution would be to use a proper scroll-to-bottom implementation
        setTimeout(() => {
            const viewport = scrollAreaRef.current?.querySelector('div');
            if (viewport) {
                viewport.scrollTop = viewport.scrollHeight;
            }
        }, 100)
    }, [messages]);

    return (
        <div className="flex flex-col h-[calc(100vh-150px)]">
            <div className="mb-8">
                <h1 className="text-3xl font-bold font-headline">Chat Interno</h1>
                <p className="text-muted-foreground">Comunicación directa con el equipo.</p>
            </div>
            <Card className="flex-1 flex flex-col">
                <CardContent className="flex-1 flex flex-col p-6">
                    <ScrollArea className="flex-1 pr-4" ref={scrollAreaRef}>
                        <div className="space-y-4">
                            {messages.map((msg) => (
                                <div key={msg.id} className={cn("flex items-end gap-2", msg.isCurrentUser && "justify-end")}>
                                     {!msg.isCurrentUser && (
                                        <Avatar className="h-8 w-8">
                                            <AvatarImage src={msg.avatar} alt={msg.sender} data-ai-hint="user avatar" />
                                            <AvatarFallback>{msg.sender.charAt(0)}</AvatarFallback>
                                        </Avatar>
                                     )}
                                    <div className={cn(
                                        "rounded-lg p-3 max-w-xs md:max-w-md",
                                        msg.isCurrentUser ? "bg-primary text-primary-foreground" : "bg-muted"
                                    )}>
                                        <p className="text-sm font-medium text-foreground/60">{!msg.isCurrentUser && msg.sender}</p>
                                        <p className="text-sm">{msg.text}</p>
                                    </div>
                                    {msg.isCurrentUser && (
                                        <Avatar className="h-8 w-8">
                                            <AvatarImage src={msg.avatar} alt={msg.sender} data-ai-hint="user avatar" />
                                            <AvatarFallback>{msg.sender.charAt(0)}</AvatarFallback>
                                        </Avatar>
                                     )}
                                </div>
                            ))}
                        </div>
                    </ScrollArea>
                    <form onSubmit={handleSendMessage} className="mt-4 flex gap-2">
                        <Input
                            value={newMessage}
                            onChange={(e) => setNewMessage(e.target.value)}
                            placeholder="Escribe un mensaje..."
                            className="flex-1"
                        />
                        <Button type="submit" size="icon">
                            <Send className="h-4 w-4" />
                            <span className="sr-only">Enviar</span>
                        </Button>
                    </form>
                </CardContent>
            </Card>
        </div>
    );
}
