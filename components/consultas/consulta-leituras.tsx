"use client";

import { useState } from "react";
import { listarLeituras } from "@/lib/api";
import { FormFeedback } from "@/components/form-feedback";
import { Loader2, Search, FileText } from "lucide-react";

export function ConsultaLeituras() {
  const [filters, setFilters] = useState({
    apartamentoId: "",
    torreId: "",
    condominioId: "",
    from: "",
    to: "",
  });
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState<any>(null);
  const [error, setError] = useState("");

  function updateFilter(key: string, value: string) {
    setFilters((prev) => ({ ...prev, [key]: value }));
  }

  async function handleSearch() {
    setLoading(true);
    setError("");
    setData(null);
    try {
      const params: Record<string, string> = {};
      Object.entries(filters).forEach(([k, v]) => {
        if (v) params[k] = v;
      });
      const result = await listarLeituras(params);
      setData(result);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex flex-col gap-6">
      {/* Filters */}
      <div className="rounded-xl border border-border bg-card p-5">
        <p className="mb-4 text-sm font-semibold text-foreground">Filtros</p>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <FilterInput
            label="ID Apartamento"
            value={filters.apartamentoId}
            onChange={(v) => updateFilter("apartamentoId", v)}
            type="number"
          />
          <FilterInput
            label="ID Torre"
            value={filters.torreId}
            onChange={(v) => updateFilter("torreId", v)}
            type="number"
          />
          <FilterInput
            label="ID Condominio"
            value={filters.condominioId}
            onChange={(v) => updateFilter("condominioId", v)}
            type="number"
          />
          <FilterInput
            label="Data Inicial"
            value={filters.from}
            onChange={(v) => updateFilter("from", v)}
            type="date"
          />
          <FilterInput
            label="Data Final"
            value={filters.to}
            onChange={(v) => updateFilter("to", v)}
            type="date"
          />
        </div>
        <button
          onClick={handleSearch}
          disabled={loading}
          className="mt-5 flex items-center justify-center gap-2 rounded-lg bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90 disabled:opacity-60"
        >
          {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Search className="h-4 w-4" />}
          Buscar Leituras
        </button>
      </div>

      {error && <FormFeedback type="error" message={error} />}

      {/* Results */}
      {data && (
        <div className="rounded-xl border border-border bg-card p-5">
          <div className="mb-4 flex items-center justify-between">
            <h4 className="text-sm font-semibold text-foreground flex items-center gap-2">
              <FileText className="h-4 w-4 text-primary" />
              Resultados
            </h4>
            <span className="text-xs text-muted-foreground">
              {data.count} registro(s) - Pagina {data.page}
            </span>
          </div>

          {data.data.length === 0 ? (
            <p className="text-sm text-muted-foreground">Nenhuma leitura encontrada.</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-border">
                    <th className="pb-3 pr-4 text-xs font-medium text-muted-foreground">ID</th>
                    <th className="pb-3 pr-4 text-xs font-medium text-muted-foreground">Data</th>
                    <th className="pb-3 pr-4 text-xs font-medium text-muted-foreground">Valor (m3)</th>
                    <th className="pb-3 pr-4 text-xs font-medium text-muted-foreground">Periodicidade</th>
                    <th className="pb-3 pr-4 text-xs font-medium text-muted-foreground">Hidrometro</th>
                    <th className="pb-3 text-xs font-medium text-muted-foreground">Apto</th>
                  </tr>
                </thead>
                <tbody>
                  {data.data.map((leitura: any) => (
                    <tr key={leitura.id} className="border-b border-border/50 last:border-0">
                      <td className="py-3 pr-4 font-mono text-xs text-muted-foreground">{leitura.id}</td>
                      <td className="py-3 pr-4 text-foreground">
                        {new Date(leitura.dataLeitura).toLocaleDateString("pt-BR")}
                      </td>
                      <td className="py-3 pr-4 font-semibold text-primary">
                        {Number(leitura.valorM3).toFixed(2)}
                      </td>
                      <td className="py-3 pr-4">
                        <span className="rounded-md bg-accent px-2 py-1 text-xs font-medium text-accent-foreground">
                          {leitura.periodicidade}
                        </span>
                      </td>
                      <td className="py-3 pr-4 text-foreground">{leitura.hidrometro?.codigo || "--"}</td>
                      <td className="py-3 text-foreground">{leitura.hidrometro?.apartamento?.numero || "--"}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

function FilterInput({
  label,
  value,
  onChange,
  type = "text",
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  type?: string;
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-xs font-medium text-muted-foreground">{label}</label>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="rounded-lg border border-input bg-background px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring/40"
      />
    </div>
  );
}
