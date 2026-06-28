"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { useChat } from "@/hooks/useChat";
import { UserForm } from "./UserForm";
import { ChatMessage } from "./ChatMessage";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import type { Category } from "@/types";

interface ChatBotProps {
  initialCategory?: Category;
}

export function ChatBot({ initialCategory }: ChatBotProps) {
  const { formData, messages, loading, error, setFormData, sendMessage } = useChat(initialCategory);
  const [input, setInput] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || loading) return;
    const text = input;
    setInput("");
    await sendMessage(text);
  };

  if (!formData) {
    return (
      <div className="mx-auto max-w-md py-12">
        <h2 className="mb-6 text-xl font-semibold text-center">
          {initialCategory
            ? `Consulta sobre ${initialCategory}`
            : "Completa tus datos para comenzar"}
        </h2>
        <UserForm onSubmit={setFormData} />
      </div>
    );
  }

  return (
    <div className="mx-auto flex h-[600px] max-w-2xl flex-col rounded-xl border bg-card">
      <div className="w-full max-w-2xl mb-4 px-4 pt-4">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Volver al inicio
        </Link>
      </div>
      <div className="flex-1 space-y-4 overflow-y-auto p-4">
        {messages.length === 0 && (
          <p className="py-8 text-center text-sm text-muted-foreground">
            Escribe tu consulta legal o de negocio. Te responderemos con la mejor información disponible.
          </p>
        )}
        {messages.map((msg, i) => (
          <ChatMessage key={i} role={msg.role} content={msg.content} />
        ))}
        {loading && (
          <div className="flex justify-start">
            <div className="rounded-xl bg-muted px-4 py-2 text-sm text-muted-foreground">
              Escribiendo respuesta...
            </div>
          </div>
        )}
        {error && (
          <div className="rounded-lg bg-destructive/10 px-4 py-2 text-sm text-destructive">
            {error}
          </div>
        )}
      </div>
      <form onSubmit={handleSubmit} className="flex gap-2 border-t p-4">
        <Input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Escribe tu consulta..."
          disabled={loading}
        />
        <Button type="submit" disabled={loading || !input.trim()}>
          Enviar
        </Button>
      </form>
    </div>
  );
}
