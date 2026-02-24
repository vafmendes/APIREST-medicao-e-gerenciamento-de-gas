"use client";

import { useState } from "react";
import { buscarApartamento } from "@/lib/api";
import { FormFeedback } from "@/components/form-feedback";
import { Loader2, Search, Home, TowerControl, Users, Gauge } from "lucide-react";

export function ConsultaApartamento() {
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
      const result = await buscarApartamento(Number(id));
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
          <label htmlFor="apt-id" className="text-sm font-medium text-foreground">
            ID do Apartamento
          </label>
          <input
            id="apt-id"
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
          {/* Apartment info */}
          <div className="rounded-xl border border-border bg-card p-5">
            <div className="flex items-center gap-3 mb-4">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10">
                <Home className="h-4 w-4 text-primary" />
              </div>
              <div>
                <h3 className="text-base font-semibold text-foreground">Apartamento {data.numero}</h3>
                <p className="text-xs text-muted-foreground">ID: {data.id}</p>
              </div>
            </div>

            {data.torre && (
              <div className="flex items-center gap-2 rounded-lg bg-accent/50 px-3 py-2 text-sm">
                <TowerControl className="h-4 w-4 text-muted-foreground" />
                <span className="text-muted-foreground">Torre:</span>
                <span className="font-medium text-foreground">{data.torre.identificacao}</span>
              </div>
            )}
          </div>

          {/* Pessoas */}
          {data.pessoas && data.pessoas.length > 0 && (
            <div className="rounded-xl border border-border bg-card p-5">
              <h4 className="mb-3 text-sm font-semibold text-foreground flex items-center gap-2">
                <Users className="h-4 w-4 text-primary" />
                Pessoas ({data.pessoas.length})
              </h4>
              <div className="flex flex-col gap-2">
                {data.pessoas.map((p: any) => (
                  <div
                    key={p.id}
                    className="flex flex-col gap-1 rounded-lg border border-border bg-background p-3 sm:flex-row sm:items-center sm:justify-between"
                  >
                    <div>
                      <p className="text-sm font-medium text-foreground">{p.nome}</p>
                      <p className="text-xs text-muted-foreground">
                        {p.email || "--"} | {p.telefone || "--"}
                      </p>
                    </div>
                    <span className="inline-flex w-fit items-center rounded-md bg-primary/10 px-2.5 py-1 text-xs font-medium text-primary">
                      {p.tipo}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Hidrometro */}
          {data.hidrometro && (
            <div className="rounded-xl border border-border bg-card p-5">
              <h4 className="mb-3 text-sm font-semibold text-foreground flex items-center gap-2">
                <Gauge className="h-4 w-4 text-primary" />
                Hidrometro
              </h4>
              <div className="rounded-lg border border-border bg-background p-3">
                <p className="text-sm font-medium text-foreground">Codigo: {data.hidrometro.codigo}</p>
                <p className="text-xs text-muted-foreground">ID: {data.hidrometro.id}</p>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
