"use client";

import { AppShell } from "@/components/app-shell";
import { PageHeader } from "@/components/page-header";
import { FormCard } from "@/components/form-card";
import { FormField, FormSelect } from "@/components/form-field";
import { registrarLeitura } from "@/lib/api";

export default function CadastroLeituraPage() {
  async function handleSubmit(fd: FormData) {
    const hidrometroId = Number(fd.get("hidrometroId"));
    const data = {
      dataLeitura: fd.get("dataLeitura") as string,
      valorM3: Number(fd.get("valorM3")),
      periodicidade: fd.get("periodicidade") as string,
    };
    const result: any = await registrarLeitura(hidrometroId, data);
    return `Leitura registrada com sucesso! ID: ${result.id}`;
  }

  return (
    <AppShell>
      <PageHeader
        title="Registrar Leitura"
        description="Registre uma nova leitura de consumo de gas"
      />
      <FormCard onSubmit={handleSubmit} submitLabel="Registrar Leitura">
        <FormField
          label="ID do Hidrometro"
          name="hidrometroId"
          type="number"
          required
          placeholder="Ex: 1"
        />
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <FormField
            label="Data da Leitura"
            name="dataLeitura"
            type="date"
            required
          />
          <FormField
            label="Valor (m3)"
            name="valorM3"
            type="number"
            step="0.01"
            required
            placeholder="Ex: 15.50"
          />
        </div>
        <FormSelect
          label="Periodicidade"
          name="periodicidade"
          required
          options={[
            { value: "MENSAL", label: "Mensal" },
            { value: "SEMANAL", label: "Semanal" },
            { value: "BIMESTRAL", label: "Bimestral" },
            { value: "SEMESTRAL", label: "Semestral" },
            { value: "ANUAL", label: "Anual" },
          ]}
        />
      </FormCard>
    </AppShell>
  );
}
