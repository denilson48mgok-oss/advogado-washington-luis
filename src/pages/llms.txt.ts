import type { APIRoute } from 'astro';
import cliente from '../data/cliente.json';
import toggles from '../data/toggles.json';

export const GET: APIRoute = () => {
  const { negocio, seo, servicos_correspondencia, servicos, faq } = cliente;

  const correspondenciaLines = servicos_correspondencia.itens.map(
    (item) => `- **${item.titulo}**: ${item.descricao}`,
  );
  const areasLines = servicos.map((item) => `- **${item.titulo}**: ${item.descricao}`);

  const contatoLines = [
    `- **Endereço**: ${negocio.endereco}`,
    `- **Cidades atendidas**: ${negocio.cidades_atendidas.join(', ')}`,
    `- **Horário de atendimento**: ${negocio.horario}`,
    `- **Registro profissional**: ${negocio.registro_profissional}`,
    ...(negocio.cnpj ? [`- **CNPJ**: ${negocio.cnpj}`] : []),
    `- **Telefone**: ${negocio.telefone_exibicao}`,
    `- **WhatsApp**: https://wa.me/${negocio.whatsapp_numero}`,
  ];

  const sections = [
    `# ${negocio.nome}`,
    `> ${seo.descricao}`,
    `## Serviços / Áreas de Atuação`,
    `### ${servicos_correspondencia.titulo}`,
    ...correspondenciaLines,
    `### Áreas Jurídicas`,
    ...areasLines,
    `## Informações Locais e Contato`,
    ...contatoLines,
  ];

  if (toggles.faq && faq.length > 0) {
    sections.push(
      `## Perguntas Frequentes`,
      ...faq.map((item) => `### ${item.pergunta}\n${item.resposta}`),
    );
  }

  return new Response(`${sections.join('\n\n')}\n`, {
    headers: {
      'Content-Type': 'text/markdown; charset=utf-8',
    },
  });
};
