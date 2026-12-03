import { httpClient } from '../../../shared/api/httpClient'
import type { AlteracaoSenhaRequest, AtualizacaoContaRequest, MinhaConta } from '../types'

export async function obterMinhaConta() {
  const { data } = await httpClient.get<MinhaConta>('/usuarios/me')
  return data
}

export async function atualizarMinhaConta(dados: AtualizacaoContaRequest) {
  const { data } = await httpClient.put<MinhaConta>('/usuarios/me', dados)
  return data
}

export async function alterarSenha(dados: AlteracaoSenhaRequest) {
  await httpClient.patch('/usuarios/me/senha', dados)
}

export async function enviarFoto(arquivo: File) {
  const formulario = new FormData()
  formulario.append('arquivo', arquivo)
  const { data } = await httpClient.put<MinhaConta>('/usuarios/me/foto', formulario)
  return data
}

export async function removerFoto() {
  await httpClient.delete('/usuarios/me/foto')
}

export async function excluirConta() {
  await httpClient.delete('/usuarios/me')
}
