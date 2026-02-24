"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import { ConsultaCondominio } from "./consultas/consulta-condominio";
import { ConsultaTorre } from "./consultas/consulta-torre";
import { ConsultaApartamento } from "./consultas/consulta-apartamento";
import { ConsultaLeituras } from "./consultas/consulta-leituras";
import { ConsultaConsumo } from "./consultas/consulta-consumo";
import {
  Building2,
  TowerControl,
  Home,
  FileText,
  Flame,
} from "lucide-react";

const tabs = [
  { id: "condominio", label: "Condominio", icon: Building2 },
  { id: "torre", label: "Torre", icon: TowerControl },
  { id: "apartamento", label: "Apartamento", icon: Home },
  { id: "leituras", label: "Leituras", icon: FileText },
  { id: "consumo", label: "Consumo", icon: Flame },
] as const;

type TabId = (typeof tabs)[number]["id"];

export function ConsultaTabs() {
  const [activeTab, setActiveTab] = useState<TabId>("condominio");

  return (
    <div>
      {/* Tab navigation - scrollable on mobile */}
      <div className="mb-6 overflow-x-auto">
        <div className="flex gap-1 rounded-xl border border-border bg-card p-1.5 min-w-max">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={cn(
                "flex items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-medium transition-colors whitespace-nowrap",
                activeTab === tab.id
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:bg-accent hover:text-accent-foreground"
              )}
            >
              <tab.icon className="h-4 w-4" />
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Tab content */}
      <div>
        {activeTab === "condominio" && <ConsultaCondominio />}
        {activeTab === "torre" && <ConsultaTorre />}
        {activeTab === "apartamento" && <ConsultaApartamento />}
        {activeTab === "leituras" && <ConsultaLeituras />}
        {activeTab === "consumo" && <ConsultaConsumo />}
      </div>
    </div>
  );
}
