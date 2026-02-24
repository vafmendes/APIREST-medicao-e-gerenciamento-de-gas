"use client";

import { AppShell } from "@/components/app-shell";
import { PageHeader } from "@/components/page-header";
import { FormCard } from "@/components/form-card";
import { FormField } from "@/components/form-field";
import { criarApartamento } from "@/lib/api";

export default function CadastroApartamentoPage() {
  async function handleSubmit(fd: FormData) {
    const torreId = Number(fd.get("torreId"));
    const numero = fd.get("numero") as string;
    const result: any = await criarApartamento(torreId, numero);
    return `Apartamento cadastrado com sucesso! ID: ${result.id}`;
  }

  return (
    <AppShell>
      <PageHeader
        title="Cadastro de Apartamento"
        description="Registre um apartamento vinculado a uma torre"
      />
      <FormCard onSubmit={handleSubmit}>
        <FormField
          label="ID da Torre"
          name="torreId"
          type="number"
          required
          placeholder="Ex: 1"
        />
        <FormField
          label="Numero do Apartamento"
          name="numero"
          required
          placeholder="Ex: 101"
        />
      </FormCard>
    </AppShell>
  );
}
