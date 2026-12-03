import { z } from 'zod'
import { apenasDigitos } from '../../../shared/utils/validacao'
import { DIAS_SEMANA, type PerfilPrestador, type PerfilPrestadorRequest } from '../types'

export const LIMITES_PERFIL = {
  categorias: 10,
  regioes: 50,
  contatos: 10,
  servicos: 30,
  disponibilidades: 21,
  descricao: 2000,
  descricaoServico: 1000,
  fotos: 10,
} as const

const HORA = /^([01]\d|2[0-3]):[0-5]\d$/
const DECIMAL = /^\d+([.,]\d+)?$/
const PRECO = /^\d{1,8}([.,]\d{1,2})?$/
const USUARIO_INSTAGRAM = /^[A-Za-z0-9._]{1,30}$/
const PREFIXO_INSTAGRAM = /^(https?:\/\/)?(www\.)?instagram\.com\//i

export function paraNumero(texto: string) {
  return Number(texto.replace(',', '.'))
}

function deNumero(valor: number | null) {
  return valor === null ? '' : String(valor).replace('.', ',')
}

function telefoneValido(valor: string) {
  let digitos = apenasDigitos(valor)
  if (digitos.startsWith('55') && (digitos.length === 12 || digitos.length === 13)) {
    digitos = digitos.slice(2)
  }
  return digitos.length === 10 || digitos.length === 11
}

function instagramValido(valor: string) {
  const usuario = valor.replace(PREFIXO_INSTAGRAM, '').replace(/^@/, '').replace(/\/+$/, '')
  return USUARIO_INSTAGRAM.test(usuario)
}

function siteValido(valor: string) {
  try {
    const url = new URL(/^https?:\/\//i.test(valor) ? valor : `https://${valor}`)
    return url.hostname.includes('.')
  } catch {
    return false
  }
}

const MENSAGEM_CONTATO_INVALIDO: Record<string, string> = {
  WHATSAPP: 'Informe o número com DDD, ex.: (31) 99999-9999.',
  TELEFONE: 'Informe o número com DDD, ex.: (31) 3333-4444.',
  EMAIL: 'E-mail de contato inválido.',
  INSTAGRAM: 'Informe o usuário do Instagram, ex.: @seuperfil.',
  SITE: 'Endereço do site inválido.',
}

function contatoValido(tipo: string, valor: string) {
  switch (tipo) {
    case 'WHATSAPP':
    case 'TELEFONE':
      return telefoneValido(valor)
    case 'EMAIL':
      return z.email().safeParse(valor).success
    case 'INSTAGRAM':
      return instagramValido(valor)
    case 'SITE':
      return siteValido(valor)
    default:
      return true
  }
}

const cidadeSchema = z.object({ id: z.string(), nome: z.string(), uf: z.string() })

const contatoSchema = z
  .object({
    tipo: z.string().min(1, 'Escolha o tipo de contato.'),
    valor: z
      .string()
      .trim()
      .min(1, 'Informe o contato.')
      .max(255, 'O contato deve ter no máximo 255 caracteres.'),
    principal: z.boolean(),
  })
  .superRefine((contato, contexto) => {
    if (contato.tipo && contato.valor && !contatoValido(contato.tipo, contato.valor)) {
      contexto.addIssue({
        code: 'custom',
        path: ['valor'],
        message: MENSAGEM_CONTATO_INVALIDO[contato.tipo] ?? 'Contato inválido.',
      })
    }
  })

const servicoSchema = z.object({
  categoriaId: z.string().min(1, 'Escolha a categoria do serviço.'),
  titulo: z
    .string()
    .trim()
    .min(1, 'Informe o nome do serviço.')
    .max(150, 'O nome do serviço deve ter no máximo 150 caracteres.'),
  descricao: z
    .string()
    .trim()
    .max(LIMITES_PERFIL.descricaoServico, 'A descrição do serviço deve ter no máximo 1000 caracteres.'),
  precoAPartirDe: z
    .string()
    .trim()
    .refine((preco) => preco === '' || PRECO.test(preco), 'Informe um valor como 80 ou 80,50.'),
  unidadePreco: z.string().trim().max(50, 'A unidade deve ter no máximo 50 caracteres.'),
})

const disponibilidadeSchema = z
  .object({
    dia: z.enum(DIAS_SEMANA, 'Escolha o dia.'),
    horaInicio: z.string().regex(HORA, 'Informe a hora de início.'),
    horaFim: z.string().regex(HORA, 'Informe a hora de fim.'),
  })
  .refine((faixa) => !HORA.test(faixa.horaInicio) || !HORA.test(faixa.horaFim) || faixa.horaFim > faixa.horaInicio, {
    path: ['horaFim'],
    message: 'O fim deve ser depois do início.',
  })

export const perfilPrestadorSchema = z
  .object({
    nomeProfissional: z
      .string()
      .trim()
      .min(1, 'Informe o nome que aparece no seu perfil.')
      .max(150, 'O nome profissional deve ter no máximo 150 caracteres.'),
    descricao: z
      .string()
      .trim()
      .max(LIMITES_PERFIL.descricao, 'A apresentação deve ter no máximo 2000 caracteres.'),
    anosExperiencia: z
      .string()
      .trim()
      .refine(
        (anos) => anos === '' || (/^\d{1,2}$/.test(anos) && Number(anos) <= 80),
        'Informe um número de 0 a 80.',
      ),
    cidade: cidadeSchema.nullable().refine((cidade) => cidade !== null, 'Escolha a cidade onde você trabalha.'),
    localizacao: z.object({ latitude: z.number(), longitude: z.number() }).nullable(),
    raioAtendimentoKm: z
      .string()
      .trim()
      .refine(
        (raio) => raio === '' || (DECIMAL.test(raio) && paraNumero(raio) >= 0.1 && paraNumero(raio) <= 9999.9),
        'Informe um raio entre 0,1 e 9999,9 km.',
      ),
    categoriaIds: z
      .array(z.string())
      .min(1, 'Escolha ao menos uma categoria.')
      .max(LIMITES_PERFIL.categorias, 'Escolha no máximo 10 categorias.'),
    regioes: z
      .array(cidadeSchema)
      .min(1, 'Adicione ao menos uma cidade onde você atende.')
      .max(LIMITES_PERFIL.regioes, 'Adicione no máximo 50 cidades.'),
    contatos: z
      .array(contatoSchema)
      .min(1, 'Adicione ao menos uma forma de contato.')
      .max(LIMITES_PERFIL.contatos, 'Adicione no máximo 10 contatos.'),
    servicos: z.array(servicoSchema).max(LIMITES_PERFIL.servicos, 'Adicione no máximo 30 serviços.'),
    disponibilidades: z
      .array(disponibilidadeSchema)
      .max(LIMITES_PERFIL.disponibilidades, 'Adicione no máximo 21 faixas de horário.'),
  })
  .superRefine((perfil, contexto) => {
    perfil.servicos.forEach((servico, indice) => {
      if (servico.categoriaId && !perfil.categoriaIds.includes(servico.categoriaId)) {
        contexto.addIssue({
          code: 'custom',
          path: ['servicos', indice, 'categoriaId'],
          message: 'Escolha uma das categorias marcadas no perfil.',
        })
      }
    })

    const vistos = new Set<string>()
    perfil.contatos.forEach((contato, indice) => {
      const chave = `${contato.tipo}:${contato.valor.toLowerCase()}`
      if (contato.valor && vistos.has(chave)) {
        contexto.addIssue({ code: 'custom', path: ['contatos', indice, 'valor'], message: 'Este contato está repetido.' })
      }
      vistos.add(chave)
    })

    perfil.disponibilidades.forEach((faixa, indice) => {
      const sobrepoe = perfil.disponibilidades.some(
        (outra, outroIndice) =>
          outroIndice < indice &&
          outra.dia === faixa.dia &&
          faixa.horaInicio < outra.horaFim &&
          outra.horaInicio < faixa.horaFim,
      )
      if (sobrepoe) {
        contexto.addIssue({
          code: 'custom',
          path: ['disponibilidades', indice, 'horaInicio'],
          message: 'Este horário se sobrepõe a outro do mesmo dia.',
        })
      }
    })
  })

export type PerfilPrestadorFormulario = z.input<typeof perfilPrestadorSchema>
export type PerfilPrestadorValidado = z.output<typeof perfilPrestadorSchema>
export type ContatoFormulario = PerfilPrestadorFormulario['contatos'][number]
export type ServicoFormulario = PerfilPrestadorFormulario['servicos'][number]
export type DisponibilidadeFormulario = PerfilPrestadorFormulario['disponibilidades'][number]

export const NOVO_CONTATO: ContatoFormulario = { tipo: 'WHATSAPP', valor: '', principal: false }
export const NOVO_SERVICO: ServicoFormulario = {
  categoriaId: '',
  titulo: '',
  descricao: '',
  precoAPartirDe: '',
  unidadePreco: '',
}
export const NOVA_DISPONIBILIDADE: DisponibilidadeFormulario = {
  dia: 'SEGUNDA',
  horaInicio: '08:00',
  horaFim: '18:00',
}

export function valoresDoPerfil(perfil: PerfilPrestador | null, nomeSugerido: string): PerfilPrestadorFormulario {
  if (!perfil) {
    return {
      nomeProfissional: nomeSugerido,
      descricao: '',
      anosExperiencia: '',
      cidade: null,
      localizacao: null,
      raioAtendimentoKm: '',
      categoriaIds: [],
      regioes: [],
      contatos: [{ ...NOVO_CONTATO, principal: true }],
      servicos: [],
      disponibilidades: [],
    }
  }

  return {
    nomeProfissional: perfil.nomeProfissional,
    descricao: perfil.descricao ?? '',
    anosExperiencia: perfil.anosExperiencia === null ? '' : String(perfil.anosExperiencia),
    cidade: { id: perfil.cidade.id, nome: perfil.cidade.nome, uf: perfil.cidade.uf },
    localizacao:
      perfil.latitude !== null && perfil.longitude !== null
        ? { latitude: perfil.latitude, longitude: perfil.longitude }
        : null,
    raioAtendimentoKm: deNumero(perfil.raioAtendimentoKm),
    categoriaIds: perfil.categorias.map((categoria) => categoria.id),
    regioes: perfil.regioesAtuacao.map((cidade) => ({ id: cidade.id, nome: cidade.nome, uf: cidade.uf })),
    contatos: perfil.contatos.map((contato) => ({
      tipo: contato.tipo,
      valor: contato.valor,
      principal: contato.principal,
    })),
    servicos: perfil.servicos.map((servico) => ({
      categoriaId: servico.categoriaId,
      titulo: servico.titulo,
      descricao: servico.descricao ?? '',
      precoAPartirDe: deNumero(servico.precoAPartirDe),
      unidadePreco: servico.unidadePreco ?? '',
    })),
    disponibilidades: perfil.disponibilidades.map(({ dia, horaInicio, horaFim }) => ({ dia, horaInicio, horaFim })),
  }
}

export function paraPerfilRequest(dados: PerfilPrestadorValidado): PerfilPrestadorRequest {
  return {
    nomeProfissional: dados.nomeProfissional,
    descricao: dados.descricao || null,
    anosExperiencia: dados.anosExperiencia === '' ? null : Number(dados.anosExperiencia),
    cidadeId: dados.cidade.id,
    latitude: dados.localizacao?.latitude ?? null,
    longitude: dados.localizacao?.longitude ?? null,
    raioAtendimentoKm: dados.raioAtendimentoKm === '' ? null : paraNumero(dados.raioAtendimentoKm),
    categoriaIds: dados.categoriaIds,
    regiaoCidadeIds: dados.regioes.map((cidade) => cidade.id),
    contatos: dados.contatos,
    servicos: dados.servicos.map((servico) => ({
      categoriaId: servico.categoriaId,
      titulo: servico.titulo,
      descricao: servico.descricao || null,
      precoAPartirDe: servico.precoAPartirDe === '' ? null : paraNumero(servico.precoAPartirDe),
      unidadePreco: servico.unidadePreco || null,
    })),
    disponibilidades: dados.disponibilidades,
  }
}
