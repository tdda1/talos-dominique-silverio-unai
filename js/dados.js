/* Página de links · DADOS PUBLICADOS (Dominique Silvério)
   Tudo o que aparece na página sai daqui. O painel edita uma cópia destes dados; publicar gera de novo o HTML.
   - Os blocos do meio aparecem na ordem da lista "blocos". Um bloco com visivel em false some da página, mas o
     texto dele continua neste arquivo: o que não pode ir ao ar sai daqui, não se esconde.
   - Nos títulos, a palavra entre asteriscos sai em itálico: "Onde eu *atuo.*".
   - Imagens: caminho relativo à página, com largura e altura reais.
   - Blocos disponíveis: frentes, sobre, cursos, videos, escritorio, servicos, agenda e redes.
   - Só o que é público e conferido: nome e inscrição como ela publica no Linktree, áreas da bio do Instagram,
     o escritório e o endereço da ficha do Google, o WhatsApp do ícone do Linktree (com o 55).
   - Advocacia (Provimento 205/2021): nome e inscrição sempre; sem promessa, sem valores, sem cargo e sem números
     de reputação. */
window.LK_DADOS = {
  versao: 1,
  chaves: { modo: 'l06-modo', vinheta: 'l06-vinheta', rascunho: 'l06-rascunho', entrou: 'l06-painel' },
  conselho: {"sigla":"OAB","simbolo":"§","aviso":"Publicidade da advocacia (OAB): sem promessa de resultado, sem valores e sem gratuidade.","rotuloRegistro":"Registro na OAB","dicaRegistro":"Obrigatório na publicidade do advogado.","nomeCartao":"Cartão do escritório"},
  meta: { descricao: 'Dominique Silvério, advogada em Unaí (MG): Direito Médico e da Saúde e Direito Público, atendimento pelo WhatsApp, escritório e redes.' },
  perfil: {
    nome: 'Dominique Silvério',
    profissao: 'Advogada',
    linha: 'Direito Médico e da Saúde · Direito Público',
    local: 'Unaí · MG',
    registro: 'OAB/MG 211.493',
    retrato: { src: 'assets/retrato.webp', largura: 780, altura: 1120, enquadramento: 'meio-corpo', alt: 'Dominique Silvério de frente, olhando para a câmera, de blazer preto e colar dourado, sentada à mesa do escritório.' }
  },
  principal: {
    visivel: true,
    texto: 'Atendimento jurídico',
    numero: '5538999318022',
    mensagem: 'Olá, Dra. Dominique! Vim pela sua página e gostaria de falar sobre um atendimento jurídico.'
  },
  blocos: [
    {
      id: 'atuacao', tipo: 'frentes', visivel: true,
      etiqueta: 'Atuação', titulo: 'Onde eu *atuo.*',
      itens: ['Direito Médico e da Saúde', 'Direito Público']
    },
    {
      id: 'escritorio', tipo: 'escritorio', visivel: true, indice: 'Escritório',
      etiqueta: 'Escritório', nome: 'Fontanelli Advocacia', complemento: 'Unaí · MG',
      texto: 'R. Pref. João Costa, 145, salas 1 e 2 · Centro, Unaí (MG)',
      foto: { src: 'assets/escritorio.webp', largura: 1100, altura: 1100, alt: 'O painel de madeira ripada da recepção do escritório, com o logo dourado da Fontanelli Advocacia.' },
      botao: 'Como chegar',
      link: 'https://www.google.com/maps/place/?q=place_id:ChIJUSqbAO2pV5MRVK48RTso0fw'
    },
    {
      id: 'redes', tipo: 'redes', visivel: true,
      etiqueta: 'Redes', titulo: 'Onde me *acompanhar.*',
      itens: [
        { rede: 'Instagram', endereco: '@dominiquesilverio', seguidores: '', link: 'https://www.instagram.com/dominiquesilverio/' },
        { rede: 'LinkedIn', endereco: 'Dominique Silvério', seguidores: '', link: 'https://www.linkedin.com/in/dominiquesilverio/' }
      ]
    }
  ],
  chamada: {
    visivel: true,
    titulo: 'Fale *comigo.*',
    botao: 'Enviar mensagem'
  },
  rodape: { nota: 'Página de apresentação. Só vira oficial com a aprovação da Dra. Dominique.' }
};
