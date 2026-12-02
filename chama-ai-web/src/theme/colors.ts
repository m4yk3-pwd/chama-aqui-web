
export const colors = {

  terracota: '#B5452A',
  terracotaEscura: '#8F3520',
  terracotaClara: '#D9785F',
  terracotaSuave: '#F6E3DB', 

  petroleo: '#12404D',
  petroleoEscuro: '#0B2B34',
  petroleoClaro: '#3D6773',
  petroleoSuave: '#DCE8EB',

  mostarda: '#F2B544',
  mostardaEscura: '#C98E1F',
  mostardaSuave: '#FCEFD4',

  areia: '#FAF5F0', 
  branco: '#FFFFFF',
  borda: '#EDE3DA',
  texto: '#2A1C17',
  textoSuave: '#6F5D55',
  textoDesabilitado: '#A89A93',


  sucesso: '#2F7D4F',
  sucessoSuave: '#E3F1E7',
  erro: '#B3261E',
  erroSuave: '#F8E1DF',
} as const;

export type ColorToken = keyof typeof colors;
