
"use client";

import React, { useState, useRef, useEffect } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Send } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { ScrollArea } from '@/components/ui/scroll-area';
import { cn } from '@/lib/utils';
import { useAuth } from '@/context/AuthContext';
import { sendMessage, getMessages } from '@/lib/chatService';
import type { Message } from '@/lib/types';

export default function ChatPage() {
    const { role } = useAuth();
    const [messages, setMessages] = useState<Message[]>([]);
    const [newMessage, setNewMessage] = useState('');
    const scrollAreaRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const unsubscribe = getMessages((newMessages) => {
            const processedMessages = newMessages.map(msg => ({
                ...msg,
                isCurrentUser: msg.sender === role,
            }));
            setMessages(processedMessages);
        });

        return () => unsubscribe();
    }, [role]);


    const handleSendMessage = async (e: React.FormEvent) => {
        e.preventDefault();
        if (newMessage.trim() === '') return;

        const messageData = {
            text: newMessage,
            sender: role,
            avatar: 'https://placehold.co/100x100.png',
        };

        await sendMessage(messageData);
        setNewMessage('');
    };

    useEffect(() => {
        const viewport = scrollAreaRef.current?.querySelector('div[data-radix-scroll-area-viewport]');
        if (viewport) {
            viewport.scrollTop = viewport.scrollHeight;
        }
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
                                            <AvatarFallback>{role.charAt(0)}</Fallback>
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
