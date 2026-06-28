"use client";

import { useState, useCallback } from "react";
import type { UserData, Category } from "@/types";

interface Message {
  role: "user" | "assistant";
  content: string;
}

interface ChatState {
  userData: UserData | null;
  messages: Message[];
  loading: boolean;
  error: string | null;
  categoria: Category | null;
  consultaId: string | null;
}

export function useChat() {
  const [state, setState] = useState<ChatState>({
    userData: null,
    messages: [],
    loading: false,
    error: null,
    categoria: null,
    consultaId: null,
  });

  const setUserData = useCallback((data: UserData) => {
    setState((prev) => ({ ...prev, userData: data }));
  }, []);

  const sendMessage = useCallback(async (text: string) => {
    if (!state.userData) return;

    const userMessage: Message = { role: "user", content: text };
    setState((prev) => ({
      ...prev,
      messages: [...prev.messages, userMessage],
      loading: true,
      error: null,
    }));

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ consulta: text, usuario: state.userData }),
      });

      if (!res.ok) throw new Error("Error al enviar la consulta");

      const data = await res.json();
      const assistantMessage: Message = { role: "assistant", content: data.respuesta };

      setState((prev) => ({
        ...prev,
        messages: [...prev.messages, assistantMessage],
        loading: false,
        categoria: data.categoria,
        consultaId: data.consultaId,
        error: data.derivado ? "Su consulta ha sido derivada a un asesor especializado." : null,
      }));
    } catch {
      setState((prev) => ({
        ...prev,
        loading: false,
        error: "Ocurrió un error. Intente nuevamente.",
      }));
    }
  }, [state.userData]);

  const reset = useCallback(() => {
    setState({
      userData: null,
      messages: [],
      loading: false,
      error: null,
      categoria: null,
      consultaId: null,
    });
  }, []);

  return { ...state, setUserData, sendMessage, reset };
}
