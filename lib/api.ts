const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3000/api";

async function request<T>(
  endpoint: string,
  options?: RequestInit
): Promise<T> {
  const res = await fetch(`${API_URL}${endpoint}`, {
    headers: { "Content-Type": "application/json", ...options?.headers },
    ...options,
  });

  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    throw new Error(body.error || `Erro ${res.status}`);
  }

  return res.json();
}

// ---- Condominios ----
export async function criarCondominio(data: {
  nome: string;
  cep?: string;
  logradouro?: string;
  numero?: string;
  bairro?: string;
  estado?: string;
  uf?: string;
}) {
  return request("/condominios", {
    method: "POST",
    body: JSON.stringify(data),
  });
}

export async function buscarCondominio(id: number) {
  return request<any>(`/condominios/${id}`);
}

export async function consumoCondominio(id: number) {
  return request<{ condominioId: number; totalM3: number }>(
    `/consumo/condominio/${id}`
  );
}

// ---- Torres ----
export async function criarTorre(condominioId: number, identificacao: string) {
  return request(`/condominios/${condominioId}/torres`, {
    method: "POST",
    body: JSON.stringify({ identificacao }),
  });
}

export async function buscarTorre(id: number) {
  return request<any>(`/torres/${id}`);
}

export async function consumoTorre(id: number) {
  return request<{ torreId: number; totalM3: number }>(
    `/consumo/torre/${id}`
  );
}

// ---- Apartamentos ----
export async function criarApartamento(torreId: number, numero: string) {
  return request(`/torres/${torreId}/apartamentos`, {
    method: "POST",
    body: JSON.stringify({ numero }),
  });
}

export async function buscarApartamento(id: number) {
  return request<any>(`/apartamentos/${id}`);
}

export async function consumoApartamento(id: number) {
  return request<{ apartamentoId: number; totalM3: number }>(
    `/consumo/apartamento/${id}`
  );
}

// ---- Pessoas ----
export async function criarPessoa(
  apartamentoId: number,
  data: { nome: string; email?: string; telefone?: string; tipo: string }
) {
  return request(`/apartamentos/${apartamentoId}/pessoas`, {
    method: "POST",
    body: JSON.stringify(data),
  });
}

// ---- Hidrometros ----
export async function criarHidrometro(apartamentoId: number, codigo: string) {
  return request(`/apartamentos/${apartamentoId}/hidrometros`, {
    method: "POST",
    body: JSON.stringify({ codigo }),
  });
}

// ---- Leituras ----
export async function registrarLeitura(
  hidrometroId: number,
  data: { dataLeitura: string; valorM3: number; periodicidade: string }
) {
  return request(`/hidrometros/${hidrometroId}/leituras`, {
    method: "POST",
    body: JSON.stringify(data),
  });
}

export async function listarLeituras(params: Record<string, string>) {
  const query = new URLSearchParams(params).toString();
  return request<{
    page: number;
    limit: number;
    count: number;
    data: any[];
  }>(`/leituras?${query}`);
}
