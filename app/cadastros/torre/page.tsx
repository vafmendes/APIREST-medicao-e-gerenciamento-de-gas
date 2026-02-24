"use client";

import { AppShell } from "@/components/app-shell";
import { PageHeader } from "@/components/page-header";
import { FormCard } from "@/components/form-card";
import { FormField } from "@/components/form-field";
import { criarTorre } from "@/lib/api";

export default function CadastroTorrePage() {
  async function handleSubmit(fd: FormData) {
    const condominioId = Number(fd.get("condominioId"));
    const identificacao = fd.get("identificacao") as string;
    const result: any = await criarTorre(condominioId, identificacao);
    return `Torre cadastrada com sucesso! ID: ${result.id}`;
  }

  return (
    <AppShell>
      <PageHeader
        title="Cadastro de Torre"
        description="Vincule uma nova torre a um condominio existente"
      />
      <FormCard onSubmit={handleSubmit}>
        <FormField
          label="ID do Condominio"
          name="condominioId"
          type="number"
          required
          placeholder="Ex: 1"
        />
        <FormField
          label="Identificacao"
          name="identificacao"
          required
          placeholder="Ex: Torre A"
        />
      </FormCard>
    </AppShell>
  );
}
