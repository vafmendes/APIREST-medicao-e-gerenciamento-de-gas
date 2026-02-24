"use client";

import { useState } from "react";
import {
  consumoCondominio,
  consumoTorre,
  consumoApartamento,
} from "@/lib/api";
import { FormFeedback } from "@/components/form-feedback";
import { Loader2, Flame } from "lucide-react";
import { cn } from "@/lib/utils";

const levels = [
  { id: "condominio", label: "Condominio" },
  { id: "torre", label: "Torre" },
  { id: "apartamento", label: "Apartamento" },
] as const;

type Level = (typeof levels)[number]["id"];

export function ConsultaConsumo() {
  const [level, setLevel] = useState<Level>("condominio");
  const [id, setId] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<number | null>(null);
  const [error, setError] = useState("");

  async function handleSearch() {
    if (!id) return;
    setLoading(true);
    setError("");
    setResult(null);
    try {
      let data: any;
      if (level === "condominio") data = await consumoCondominio(Number(id));
      else if (level === "torre") data = await consumoTorre(Number(id));
      else data = await consumoApartamento(Number(id));
      setResult(data.totalM3);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="rounded-xl border border-border bg-card p-5">
        <p className="mb-4 text-sm font-semibold text-foreground">Consultar Consumo</p>

        {/* Level selector */}
        <div className="mb-5 flex gap-1 rounded-lg bg-background p-1">
          {levels.map((l) => (
            <button
              key={l.id}
              onClick={() => {
                setLevel(l.id);
                setResult(null);
              }}
              className={cn(
                "flex-1 rounded-md px-3 py-2 text-sm font-medium transition-colors",
                level === l.id
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              {l.label}
            </button>
          ))}
        </div>

        <div className="flex flex-col gap-3 sm:flex-row sm:items-end">
          <div className="flex flex-1 flex-col gap-1.5">
            <label className="text-sm font-medium text-foreground">
              ID do {level === "condominio" ? "Condominio" : level === "torre" ? "Torre" : "Apartamento"}
            </label>
            <input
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
            {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Flame className="h-4 w-4" />}
            Consultar
          </button>
        </div>
      </div>

      {error && <FormFeedback type="error" message={error} />}

      {result !== null && (
        <div className="rounded-xl border border-primary/30 bg-primary/5 p-8 text-center">
          <Flame className="mx-auto mb-3 h-8 w-8 text-primary" />
          <p className="text-sm text-muted-foreground mb-1">Consumo Total</p>
          <p className="text-4xl font-bold text-foreground">
            {result.toFixed(2)}
          </p>
          <p className="mt-1 text-sm text-muted-foreground">metros cubicos (m3)</p>
        </div>
      )}
    </div>
  );
}
