"use client";

import { AppShell } from "@/components/app-shell";
import { PageHeader } from "@/components/page-header";
import { StatCard } from "@/components/stat-card";
import {
  Building2,
  TowerControl,
  Home,
  Gauge,
  FileText,
  Users,
  ArrowRight,
  Flame,
} from "lucide-react";
import Link from "next/link";

const quickActions = [
  {
    label: "Novo Condominio",
    href: "/cadastros/condominio",
    icon: Building2,
    description: "Cadastrar um novo condominio no sistema",
  },
  {
    label: "Nova Torre",
    href: "/cadastros/torre",
    icon: TowerControl,
    description: "Adicionar uma torre a um condominio",
  },
  {
    label: "Novo Apartamento",
    href: "/cadastros/apartamento",
    icon: Home,
    description: "Registrar um apartamento em uma torre",
  },
  {
    label: "Nova Pessoa",
    href: "/cadastros/pessoa",
    icon: Users,
    description: "Cadastrar morador, dono ou inquilino",
  },
  {
    label: "Novo Hidrometro",
    href: "/cadastros/hidrometro",
    icon: Gauge,
    description: "Vincular hidrometro a um apartamento",
  },
  {
    label: "Nova Leitura",
    href: "/cadastros/leitura",
    icon: FileText,
    description: "Registrar leitura de consumo de gas",
  },
];

export default function DashboardPage() {
  return (
    <AppShell>
      <PageHeader
        title="Dashboard"
        description="Visao geral do sistema de gerenciamento de gas"
      />

      {/* Stats */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <StatCard
          title="Condominios"
          value="--"
          description="Total cadastrado"
          icon={Building2}
        />
        <StatCard
          title="Torres"
          value="--"
          description="Total cadastrado"
          icon={TowerControl}
        />
        <StatCard
          title="Apartamentos"
          value="--"
          description="Total cadastrado"
          icon={Home}
        />
      </div>

      {/* Quick actions */}
      <div className="mt-10">
        <h2 className="mb-4 text-lg font-semibold text-foreground">
          Acoes Rapidas
        </h2>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {quickActions.map((action) => (
            <Link
              key={action.href}
              href={action.href}
              className="group flex items-start gap-4 rounded-xl border border-border bg-card p-5 transition-colors hover:border-primary/40 hover:bg-accent"
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 transition-colors group-hover:bg-primary/20">
                <action.icon className="h-5 w-5 text-primary" />
              </div>
              <div className="flex-1">
                <div className="flex items-center justify-between">
                  <p className="text-sm font-semibold text-foreground">
                    {action.label}
                  </p>
                  <ArrowRight className="h-4 w-4 text-muted-foreground opacity-0 transition-opacity group-hover:opacity-100" />
                </div>
                <p className="mt-0.5 text-xs text-muted-foreground leading-relaxed">
                  {action.description}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* Consultas link */}
      <div className="mt-10">
        <Link
          href="/consultas"
          className="flex items-center gap-3 rounded-xl border border-border bg-card p-5 transition-colors hover:border-primary/40 hover:bg-accent"
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
            <Flame className="h-5 w-5 text-primary" />
          </div>
          <div className="flex-1">
            <p className="text-sm font-semibold text-foreground">
              Consultar Dados
            </p>
            <p className="mt-0.5 text-xs text-muted-foreground">
              Buscar condominios, torres, apartamentos, pessoas, hidrometros e leituras
            </p>
          </div>
          <ArrowRight className="h-5 w-5 text-muted-foreground" />
        </Link>
      </div>
    </AppShell>
  );
}
