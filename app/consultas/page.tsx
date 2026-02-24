"use client";

import { AppShell } from "@/components/app-shell";
import { PageHeader } from "@/components/page-header";
import { ConsultaTabs } from "@/components/consulta-tabs";

export default function ConsultasPage() {
  return (
    <AppShell>
      <PageHeader
        title="Consultas"
        description="Busque informacoes sobre condominios, torres, apartamentos, pessoas, hidrometros e leituras"
      />
      <ConsultaTabs />
    </AppShell>
  );
}
