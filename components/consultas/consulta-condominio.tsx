"use client";

import { useState } from "react";
import { buscarCondominio } from "@/lib/api";
import { FormFeedback } from "@/components/form-feedback";
import { Loader2, Search, Building2, TowerControl, Home } from "lucide-react";
import { cn } from "@/lib/utils";

export function ConsultaCondominio() {
  const [id, setId] = useState("");
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState<any>(null);
  const [error, setError] = useState("");

  async function handleSearch() {
    if (!id) return;
    setLoading(true);
    setError("");
    setData(null);
    try {
      const result = await buscarCondominio(Number(id));
      setData(result);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex flex-col gap-6">
      {/* Search bar */}
      <div className="flex flex-col gap-3 rounded-xl border border-border bg-card p-5 sm:flex-row sm:items-end">
        <div className="flex flex-1 flex-col gap-1.5">
          <label htmlFor="condo-id" className="text-sm font-medium text-foreground">
            ID do Condominio
          </label>
          <input
            id="condo-id"
            type="number"
            value={id}
            onChange={(e) => setId(e.target.value)}
            placeholder="Digite o ID"
            className="rounded-lg border border-input bg-background px-3.5 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring/40"
          />
        </div>
        <button
          onClick={handleSearch}
          disabled={loading || !id}
          className="flex items-center justify-center gap-2 rounded-lg bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90 disabled:opacity-60"
        >
          {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Search className="h-4 w-4" />}
          Buscar
        </button>
      </div>

      {error && <FormFeedback type="error" message={error} />}

      {/* Results */}
      {data && (
        <div className="flex flex-col gap-4">
          {/* Condominio info */}
          <div className="rounded-xl border border-border bg-card p-5">
            <div className="flex items-center gap-3 mb-4">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10">
                <Building2 className="h-4 w-4 text-primary" />
              </div>
              <div>
                <h3 className="text-base font-semibold text-foreground">{data.nome}</h3>
                <p className="text-xs text-muted-foreground">ID: {data.id}</p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
              <InfoItem label="CEP" value={data.cep} />
              <InfoItem label="Logradouro" value={data.logradouro} />
              <InfoItem label="Numero" value={data.numero} />
              <InfoItem label="Bairro" value={data.bairro} />
              <InfoItem label="Estado" value={data.estado} />
              <InfoItem label="UF" value={data.uf} />
            </div>
          </div>

          {/* Torres */}
          {data.torres && data.torres.length > 0 && (
            <div className="rounded-xl border border-border bg-card p-5">
              <h4 className="mb-3 text-sm font-semibold text-foreground flex items-center gap-2">
                <TowerControl className="h-4 w-4 text-primary" />
                Torres ({data.torres.length})
              </h4>
              <div className="flex flex-col gap-3">
                {data.torres.map((torre: any) => (
                  <div key={torre.id} className="rounded-lg border border-border bg-background p-4">
                    <div className="flex items-center justify-between mb-2">
                      <p className="text-sm font-medium text-foreground">{torre.identificacao}</p>
                      <span className="text-xs text-muted-foreground">ID: {torre.id}</span>
                    </div>
                    {torre.apartamentos && torre.apartamentos.length > 0 && (
                      <div className="flex flex-wrap gap-2 mt-2">
                        {torre.apartamentos.map((apt: any) => (
                          <span
                            key={apt.id}
                            className="inline-flex items-center gap-1.5 rounded-md bg-accent px-2.5 py-1 text-xs font-medium text-accent-foreground"
                          >
                            <Home className="h-3 w-3" />
                            Apto {apt.numero}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

function InfoItem({ label, value }: { label: string; value?: string | null }) {
  return (
    <div>
      <p className="text-xs text-muted-foreground">{label}</p>
      <p className="text-sm font-medium text-foreground">{value || "--"}</p>
    </div>
  );
}
