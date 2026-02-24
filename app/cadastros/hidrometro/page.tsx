"use client";

import { AppShell } from "@/components/app-shell";
import { PageHeader } from "@/components/page-header";
import { FormCard } from "@/components/form-card";
import { FormField } from "@/components/form-field";
import { criarHidrometro } from "@/lib/api";

export default function CadastroHidrometroPage() {
  async function handleSubmit(fd: FormData) {
    const apartamentoId = Number(fd.get("apartamentoId"));
    const codigo = fd.get("codigo") as string;
    const result: any = await criarHidrometro(apartamentoId, codigo);
    return `Hidrometro cadastrado com sucesso! ID: ${result.id}`;
  }

  return (
    <AppShell>
      <PageHeader
        title="Cadastro de Hidrometro"
        description="Vincule um hidrometro a um apartamento"
      />
      <FormCard onSubmit={handleSubmit}>
        <FormField
          label="ID do Apartamento"
          name="apartamentoId"
          type="number"
          required
          placeholder="Ex: 1"
        />
        <FormField
          label="Codigo do Hidrometro"
          name="codigo"
          required
          placeholder="Ex: HID-001"
        />
      </FormCard>
    </AppShell>
  );
}
