"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

interface FormFields {
  nombre: string;
  empresa: string;
  contacto: string;
  tipo_usuario: string;
}

interface UserFormProps {
  onSubmit: (data: FormFields) => void;
}

export function UserForm({ onSubmit }: UserFormProps) {
  const [form, setForm] = useState<FormFields>({
    nombre: "",
    empresa: "",
    contacto: "",
    tipo_usuario: "emprendedor",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.nombre || !form.contacto) return;
    onSubmit(form);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor="nombre">Nombre completo</Label>
        <Input
          id="nombre"
          value={form.nombre}
          onChange={(e) => setForm({ ...form, nombre: e.target.value })}
          placeholder="Juan Pérez"
          required
        />
      </div>
      <div className="space-y-2">
        <Label htmlFor="empresa">Empresa / Emprendimiento</Label>
        <Input
          id="empresa"
          value={form.empresa}
          onChange={(e) => setForm({ ...form, empresa: e.target.value })}
          placeholder="Mi Empresa SRL"
        />
      </div>
      <div className="space-y-2">
        <Label htmlFor="contacto">Email o teléfono</Label>
        <Input
          id="contacto"
          type="text"
          value={form.contacto}
          onChange={(e) => setForm({ ...form, contacto: e.target.value })}
          placeholder="juan@email.com"
          required
        />
      </div>
      <div className="space-y-2">
        <Label htmlFor="tipo">Tipo de usuario</Label>
        <Select value={form.tipo_usuario} onValueChange={(v) => setForm({ ...form, tipo_usuario: v })}>
          <SelectTrigger className="w-full">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="emprendedor">Emprendedor</SelectItem>
            <SelectItem value="pyme">PYME</SelectItem>
            <SelectItem value="asesor">Asesor / Abogado</SelectItem>
            <SelectItem value="otro">Otro</SelectItem>
          </SelectContent>
        </Select>
      </div>
      <Button type="submit" className="w-full">Comenzar consulta</Button>
    </form>
  );
}
