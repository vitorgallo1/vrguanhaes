// Loja de Patos de Minas/MG. Tudo que é específico da loja mora aqui; a página não repete
// endereço, telefone nem nome de cidade em nenhum outro arquivo.
//
// Mesma base das LPs de Biguaçu, João Pessoa, Tijucas e Taubaté. Este projeto tem uma
// loja só, então o build sempre sai como Patos de Minas (VITE_UNIDADE não é necessária).
//
// PENDENTE: razão social, CNPJ, endereço, WhatsApp e horário de Patos de Minas. Enquanto o
// WhatsApp estiver vazio, os botões abrem o WhatsApp sem destinatário e o diagnóstico
// de SEO do painel aponta o que falta.

export type UnidadeId = "patos";

type DiaDaSemana =
  | "Monday"
  | "Tuesday"
  | "Wednesday"
  | "Thursday"
  | "Friday"
  | "Saturday"
  | "Sunday";

type Unidade = {
  id: UnidadeId;
  nome: string;
  nomeCurto: string;
  cidade: string;
  uf: string;
  /** Razão social e CNPJ, para o rodapé e os dados estruturados. */
  razaoSocial: string;
  cnpj: string;
  endereco: {
    /** Rua, número e complemento — vai para os dados estruturados. */
    rua: string;
    bairro: string;
    cep: string;
    linha1: string;
    linha2: string;
    /** Uma linha só, para o rodapé. */
    curto: string;
    /** Consulta do embed do Google Maps. */
    busca: string;
  };
  whatsapp: {
    /** Só dígitos, com 55 e DDD. Vazio = ainda não informado. */
    e164: string;
    exibicao: string;
  };
  horario: string[];
  /** O mesmo horário em formato de máquina, para os dados estruturados (schema.org). */
  funcionamento?: { dias: DiaDaSemana[]; abre: string; fecha: string }[];
  /** Endereço público do site. Alimenta canônica, og:image, robots e sitemap. */
  siteUrl: string;
};

export const UNIDADES: Record<UnidadeId, Unidade> = {
  patos: {
    id: "patos",
    nome: "VR Multimarcas Patos de Minas",
    nomeCurto: "VR Patos de Minas",
    cidade: "Patos de Minas",
    uf: "MG",
    // CNPJ passado pelo cliente em 17/12; razão social e endereço são os da Receita
    // Federal (consultado em 17/12, situação ativa).
    razaoSocial: "Alves Teixeira Apoio Administrativo Ltda.",
    cnpj: "65.492.542/0001-74",
    // PENDENTE: confirmar com a loja que o endereço do CNPJ é o do showroom.
    endereco: {
      rua: "Avenida Paranaíba, 451, loja 101",
      bairro: "Centro",
      cep: "38700-190",
      linha1: "Avenida Paranaíba, 451, loja 101 — Centro",
      linha2: "Patos de Minas / MG, 38700-190",
      curto: "Av. Paranaíba, 451, loja 101, Centro, Patos de Minas/MG",
      busca: "Avenida Paranaíba, 451, Centro, Patos de Minas - MG, 38700-190",
    },
    // PENDENTE: WhatsApp da loja (só dígitos, com 55 e DDD — ex.: 5534999999999).
    whatsapp: { e164: "", exibicao: "" },
    // PENDENTE: confirmar horário com a loja.
    horario: ["Segunda a sexta: 09:00 às 18:00", "Sábado: 09:00 às 13:00"],
    funcionamento: [
      {
        dias: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        abre: "09:00",
        fecha: "18:00",
      },
      { dias: ["Saturday"], abre: "09:00", fecha: "13:00" },
    ],
    // Site do Netlify renomeado para vrmultimarcaspatosdeminas. PENDENTE: domínio próprio
    // — quando apontar, troque aqui (canônica, sitemap e robots saem disto).
    siteUrl: "https://vrmultimarcaspatosdeminas.netlify.app",
  },
};

export const UNIDADE_ID: UnidadeId = "patos";
export const UNIDADE = UNIDADES[UNIDADE_ID];

export const SITE_URL = UNIDADE.siteUrl;

export const MAPS_EMBED_URL = `https://www.google.com/maps?q=${encodeURIComponent(
  UNIDADE.endereco.busca,
)}&output=embed`;

export const TEM_WHATSAPP = UNIDADE.whatsapp.e164.length > 0;

export const TELEFONE_HREF = TEM_WHATSAPP ? `tel:+${UNIDADE.whatsapp.e164}` : "";

// Link de WhatsApp com mensagem pronta. Sem argumento, usa a mensagem geral da LP.
export function whatsappUrl(mensagem?: string) {
  const texto = mensagem ?? `Olá! Gostaria de conhecer as motos da ${UNIDADE.nome}.`;
  const destino = TEM_WHATSAPP ? UNIDADE.whatsapp.e164 : "";
  return `https://wa.me/${destino}?text=${encodeURIComponent(texto)}`;
}
