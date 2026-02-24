"use client";

import { AppShell } from "@/components/app-shell";
import { PageHeader } from "@/components/page-header";
import { FormCard } from "@/components/form-card";
import { FormField, FormSelect } from "@/components/form-field";
import { criarPessoa } from "@/lib/api";

export default function CadastroPessoaPage() {
  async function handleSubmit(fd: FormData) {
    const apartamentoId = Number(fd.get("apartamentoId"));
    const data = {
      nome: fd.get("nome") as string,
      email: (fd.get("email") as string) || undefined,
      telefone: (fd.get("telefone") as string) || undefined,
      tipo: fd.get("tipo") as string,
    };
    const result: any = await criarPessoa(apartamentoId, data);
    return `Pessoa cadastrada com sucesso! ID: ${result.id}`;
  }

  return (
    <AppShell>
      <PageHeader
        title="Cadastro de Pessoa"
        description="Registre um morador, dono ou inquilino de um apartamento"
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
          label="Nome"
          name="nome"
          required
          placeholder="Nome completo"
        />
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <FormField
            label="Email"
            name="email"
            type="email"
            placeholder="email@exemplo.com"
          />
          <FormField
            label="Telefone"
            name="telefone"
            placeholder="(11) 99999-9999"
          />
        </div>
        <FormSelect
          label="Tipo"
          name="tipo"
          required
          options={[
            { value: "DONO", label: "Dono" },
            { value: "INQUILINO", label: "Inquilino" },
            { value: "MORADOR", label: "Morador" },
          ]}
        />
      </FormCard>
    </AppShell>
  );
}
