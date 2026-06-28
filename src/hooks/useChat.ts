"use client";

import { useState, useCallback } from "react";
import type { Category } from "@/types";

interface Message {
  role: "user" | "assistant";
  content: string;
  error?: boolean;
}

interface FormData {
  nombre: string;
  empresa: string;
  contacto: string;
  tipo_usuario: string;
}

interface ChatState {
  formData: FormData | null;
  categoria: Category;
  messages: Message[];
  loading: boolean;
  error: string | null;
  consultaId: string | null;
}

export function useChat(initialCategory: Category = "servicios") {
  const [state, setState] = useState<ChatState>({
    formData: null,
    categoria: initialCategory,
    messages: [],
    loading: false,
    error: null,
    consultaId: null,
  });

  const setFormData = useCallback((data: FormData) => {
    setState((prev) => ({ ...prev, formData: data }));
  }, []);

  const setCategoria = useCallback((cat: Category) => {
    setState((prev) => ({ ...prev, categoria: cat }));
  }, []);

  const sendMessage = useCallback(async (text: string) => {
    if (!state.formData) return;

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
        body: JSON.stringify({
          consulta: text,
          categoria: state.categoria,
          ...state.formData,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        const errorMessage: Message = {
          role: "assistant",
          content: data.error || "Ocurrió un error. Intente nuevamente.",
          error: true,
        };
        setState((prev) => ({
          ...prev,
          messages: [...prev.messages, errorMessage],
          loading: false,
        }));
        return;
      }

      const assistantMessage: Message = { role: "assistant", content: data.respuesta };

      setState((prev) => ({
        ...prev,
        messages: [...prev.messages, assistantMessage],
        loading: false,
        categoria: data.categoria,
        consultaId: data.id,
        error: data.estado === "derivado" ? "Su consulta ha sido derivada a un asesor especializado." : null,
      }));
    } catch {
      const errorMessage: Message = {
        role: "assistant",
        content: "Error de conexión. Verifica tu conexión a internet.",
        error: true,
      };
      setState((prev) => ({
        ...prev,
        messages: [...prev.messages, errorMessage],
        loading: false,
      }));
    }
  }, [state.formData, state.categoria]);

  const reset = useCallback(() => {
    setState({
      formData: null,
      categoria: initialCategory,
      messages: [],
      loading: false,
      error: null,
      consultaId: null,
    });
  }, [initialCategory]);

  return { ...state, setFormData, setCategoria, sendMessage, reset };
}
