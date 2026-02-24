"use client";

import { useState } from "react";
import { buscarTorre } from "@/lib/api";
import { FormFeedback } from "@/components/form-feedback";
import { Loader2, Search, TowerControl, Building2, Home } from "lucide-react";

export function ConsultaTorre() {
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
      const result = await buscarTorre(Number(id));
      setData(result);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-3 rounded-xl border border-border bg-card p-5 sm:flex-row sm:items-end">
        <div className="flex flex-1 flex-col gap-1.5">
          <label htmlFor="torre-id" className="text-sm font-medium text-foreground">
            ID da Torre
          </label>
          <input
            id="torre-id"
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

      {data && (
        <div className="flex flex-col gap-4">
          <div className="rounded-xl border border-border bg-card p-5">
            <div className="flex items-center gap-3 mb-4">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10">
                <TowerControl className="h-4 w-4 text-primary" />
              </div>
              <div>
                <h3 className="text-base font-semibold text-foreground">{data.identificacao}</h3>
                <p className="text-xs text-muted-foreground">ID: {data.id}</p>
              </div>
            </div>

            {data.condominio && (
              <div className="flex items-center gap-2 rounded-lg bg-accent/50 px-3 py-2 text-sm">
                <Building2 className="h-4 w-4 text-muted-foreground" />
                <span className="text-muted-foreground">Condominio:</span>
                <span className="font-medium text-foreground">{data.condominio.nome}</span>
              </div>
            )}
          </div>

          {data.apartamentos && data.apartamentos.length > 0 && (
            <div className="rounded-xl border border-border bg-card p-5">
              <h4 className="mb-3 text-sm font-semibold text-foreground flex items-center gap-2">
                <Home className="h-4 w-4 text-primary" />
                Apartamentos ({data.apartamentos.length})
              </h4>
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-4">
                {data.apartamentos.map((apt: any) => (
                  <div
                    key={apt.id}
                    className="flex flex-col items-center justify-center rounded-lg border border-border bg-background p-3"
                  >
                    <p className="text-lg font-bold text-foreground">{apt.numero}</p>
                    <p className="text-xs text-muted-foreground">ID: {apt.id}</p>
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
