"use client";

import { AppShell } from "@/components/app-shell";
import { PageHeader } from "@/components/page-header";
import { FormCard } from "@/components/form-card";
import { FormField } from "@/components/form-field";
import { criarCondominio } from "@/lib/api";

export default function CadastroCondominioPage() {
  async function handleSubmit(fd: FormData) {
    const data = {
      nome: fd.get("nome") as string,
      cep: (fd.get("cep") as string) || undefined,
      logradouro: (fd.get("logradouro") as string) || undefined,
      numero: (fd.get("numero") as string) || undefined,
      bairro: (fd.get("bairro") as string) || undefined,
      estado: (fd.get("estado") as string) || undefined,
      uf: (fd.get("uf") as string) || undefined,
    };
    const result: any = await criarCondominio(data);
    return `Condominio cadastrado com sucesso! ID: ${result.id}`;
  }

  return (
    <AppShell>
      <PageHeader
        title="Cadastro de Condominio"
        description="Preencha os dados abaixo para registrar um novo condominio"
      />
      <FormCard onSubmit={handleSubmit}>
        <FormField label="Nome" name="nome" required placeholder="Ex: Residencial Parque Verde" />
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <FormField label="CEP" name="cep" placeholder="00000-000" />
          <FormField label="UF" name="uf" placeholder="SP" />
        </div>
        <FormField label="Logradouro" name="logradouro" placeholder="Rua das Flores" />
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
          <FormField label="Numero" name="numero" placeholder="123" />
          <FormField label="Bairro" name="bairro" placeholder="Centro" />
          <FormField label="Estado" name="estado" placeholder="Sao Paulo" />
        </div>
      </FormCard>
    </AppShell>
  );
}
