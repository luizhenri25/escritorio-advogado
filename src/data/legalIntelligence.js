export const legalIntelligence = {
  "Aposentadoria por idade": {
    documentos: [
      "RG e CPF",
      "Comprovante de residência",
      "CNIS",
      "Carteira de trabalho",
    ],
    prazo: "Acompanhamento mensal do pedido.",
    honorarios: "Entrada + percentual sobre atrasados.",
    passos: [
      "Reunir documentação",
      "Protocolar no INSS",
      "Acompanhar análise",
      "Recurso se negado",
    ],
  },

  "Aposentadoria por tempo": {
    documentos: [
      "RG e CPF",
      "Comprovante de residência",
      "CNIS",
      "Carteira de trabalho",
      "Documentos de contribuição",
    ],
    prazo: "Acompanhamento de 30 a 60 dias.",
    honorarios: "Entrada + percentual sobre atrasados.",
    passos: [
      "Verificar tempo de contribuição",
      "Protocolar pedido",
      "Acompanhar processamento",
      "Receber benefício",
    ],
  },

  "Aposentadoria especial": {
    documentos: [
      "RG e CPF",
      "CNIS",
      "Laudo de insalubridade/periculosidade",
      "Carteira de trabalho",
      "Documentos de contribuição",
    ],
    prazo: "Análise de 45 a 90 dias.",
    honorarios: "Entrada + percentual sobre atrasados.",
    passos: [
      "Comprovar atividade especial",
      "Juntar comprovantes",
      "Protocolar pedido",
      "Acompanhar resultado",
    ],
  },

  "Auxílio-doença": {
    documentos: [
      "RG e CPF",
      "Comprovante de residência",
      "Laudos médicos",
      "Exames",
      "CNIS",
    ],
    prazo: "Perícia e acompanhamento do resultado.",
    honorarios: "Valor fixo ou êxito.",
    passos: [
      "Reunir laudos médicos",
      "Protocolar pedido",
      "Realizar perícia",
      "Acompanhar decisão",
    ],
  },

  "Aposentadoria por invalidez": {
    documentos: [
      "RG e CPF",
      "Laudos médicos",
      "Exames atualizados",
      "CNIS",
      "Carteira de trabalho",
    ],
    prazo: "Perícia e análise de 60 a 90 dias.",
    honorarios: "Entrada + percentual sobre atrasados.",
    passos: [
      "Comprovar incapacidade",
      "Reunir documentação médica",
      "Protocolar pedido",
      "Realizar perícia INSS",
      "Acompanhar decisão",
    ],
  },

  "Salário maternidade": {
    documentos: [
      "RG e CPF",
      "Atestado médico de gestação",
      "CNIS",
      "Comprovante de filiação",
    ],
    prazo: "Análise de 15 a 30 dias.",
    honorarios: "Valor fixo ou percentual pequeno.",
    passos: [
      "Protocolar com atestado",
      "Acompanhar processamento",
      "Receber benefício",
    ],
  },

  "Pensão por morte": {
    documentos: [
      "RG e CPF",
      "Certidão de óbito",
      "CNIS do falecido",
      "Documentos de dependência",
    ],
    prazo: "Processamento de 30 a 60 dias.",
    honorarios: "Valor fixo + êxito.",
    passos: [
      "Comprovar dependência",
      "Juntar documentação",
      "Protocolar pedido",
      "Acompanhar análise",
    ],
  },

  "BPC / LOAS": {
    documentos: [
      "RG e CPF",
      "Comprovante de residência",
      "Comprovante de renda familiar",
      "Laudo médico (deficiência)",
    ],
    prazo: "Análise de 45 a 90 dias.",
    honorarios: "Entrada + percentual em caso de êxito.",
    passos: [
      "Verificar critérios de renda",
      "Reunir comprovantes",
      "Protocolar pedido",
      "Acompanhar resultado",
    ],
  },

  "Concessão de benefício": {
    documentos: [
      "RG e CPF",
      "Documentos comprobatórios",
      "CNIS",
    ],
    prazo: "Varia conforme o benefício.",
    honorarios: "Entrada + êxito.",
    passos: [
      "Analisar direito",
      "Preparar documentação",
      "Protocolar ação",
      "Acompanhar processo",
    ],
  },

  "Reclamação trabalhista": {
    documentos: [
      "RG e CPF",
      "Carteira de trabalho",
      "Holerites",
      "Contrato de trabalho",
      "Provas do dano (mensagens, testemunhas)",
      "Comprovante de comunicação",
    ],
    prazo: "Audiência inicial em média 30 a 90 dias.",
    honorarios: "Percentual sobre condenação (15-20%).",
    passos: [
      "Protocolar reclamação",
      "Audiência de conciliação",
      "Audiência de instrução",
      "Sentença",
      "Recurso se necessário",
      "Execução da sentença",
    ],
  },

  "Horas extras": {
    documentos: [
      "RG e CPF",
      "Contracheques",
      "Registro de ponto",
      "Testemunhas",
    ],
    prazo: "Processo de 1 a 3 anos.",
    honorarios: "Percentual sobre condenação.",
    passos: [
      "Comprovar jornada excedida",
      "Reunir documentação",
      "Protocolar ação",
      "Instrução processual",
      "Execução se condenado",
    ],
  },

  "Verbas rescisórias": {
    documentos: [
      "RG e CPF",
      "Carteira de trabalho",
      "Holerites finais",
      "Contrato",
      "Cálculos de verbas",
    ],
    prazo: "Processo rápido de 6 a 12 meses.",
    honorarios: "Percentual sobre condenação (10-15%).",
    passos: [
      "Calcular verbas devidas",
      "Protocolar ação",
      "Audiência de conciliação",
      "Sentença",
      "Execução",
    ],
  },

  "Vínculo empregatício": {
    documentos: [
      "RG e CPF",
      "Provas de subordinação",
      "Registros de pagamento",
      "Testemunhas",
      "Comunicações",
    ],
    prazo: "Processo de 1 a 2 anos.",
    honorarios: "Percentual sobre condenação.",
    passos: [
      "Comprovar relação de emprego",
      "Juntar evidências",
      "Protocolar ação",
      "Instrução (provas)",
      "Sentença",
    ],
  },

  "Indenização": {
    documentos: [
      "RG e CPF",
      "Documentos do dano",
      "Orçamentos",
      "Comprovantes de despesa",
      "Laudo pericial (se necessário)",
      "Comprovantes de perda",
    ],
    prazo: "Processo de 1 a 3 anos.",
    honorarios: "Percentual sobre condenação (15-20%).",
    passos: [
      "Quantificar dano",
      "Reunir comprovantes",
      "Protocolar ação",
      "Perícia",
      "Sentença",
      "Execução",
    ],
  },

  "Danos morais": {
    documentos: [
      "RG e CPF",
      "Provas do constrangimento",
      "Testemunhas",
      "Registros (boletim, mensagens)",
      "Laudos psicológicos (se relevante)",
    ],
    prazo: "Processo de 1 a 2 anos.",
    honorarios: "Percentual sobre condenação (20-30%).",
    passos: [
      "Documentar ofensa",
      "Reunir provas",
      "Protocolar ação",
      "Instrução",
      "Sentença",
      "Execução",
    ],
  },

  "Divórcio": {
    documentos: [
      "RG e CPF",
      "Certidão de casamento",
      "Documentos dos bens",
      "Comprovante de renda",
      "Documentos dos filhos (se houver)",
    ],
    prazo: "Sem filhos: 1-2 meses. Com filhos: 6-12 meses.",
    honorarios: "Valor fixo de R$ 1.500 a R$ 5.000.",
    passos: [
      "Consenso ou contencioso",
      "Protocolar petição",
      "Mediação/conciliação",
      "Sentença",
      "Escritura pública (se consensual)",
    ],
  },

  "Pensão alimentícia": {
    documentos: [
      "RG e CPF",
      "Comprovante de renda",
      "Documentos dos filhos",
      "Sentença de divórcio",
    ],
    prazo: "Processamento rápido 1-3 meses.",
    honorarios: "Percentual sobre pensão (10-15%) ou fixo.",
    passos: [
      "Definir valor",
      "Protocolar ação",
      "Audiência de conciliação",
      "Sentença",
      "Execução se necessário",
    ],
  },

  "Guarda": {
    documentos: [
      "RG e CPF",
      "Certidão de nascimento dos filhos",
      "Comprovante de residência",
      "Documentos de estabilidade",
    ],
    prazo: "Processo de 3-6 meses.",
    honorarios: "Valor fixo de R$ 2.000 a R$ 5.000.",
    passos: [
      "Preparar documentação",
      "Protocolar ação",
      "Perícia social (se necessário)",
      "Audiência",
      "Sentença",
    ],
  },

  "Divórcio em cartório": {
    documentos: [
      "RG e CPF",
      "Certidão de casamento",
      "Acordo assinado",
    ],
    prazo: "5-15 dias úteis.",
    honorarios: "Valor fixo de R$ 500 a R$ 1.500.",
    passos: [
      "Preparo do acordo",
      "Assinatura em cartório",
      "Protocolo",
      "Escritura pronta",
    ],
  },

  "Produto com defeito": {
    documentos: [
      "RG e CPF",
      "Nota fiscal",
      "Fotos do defeito",
      "Comprovante de reclamação anterior",
    ],
    prazo: "Processo rápido 2-6 meses.",
    honorarios: "Percentual ou fixo.",
    passos: [
      "Documentar defeito",
      "Enviar notificação",
      "Protocolar ação se não resolvido",
      "Sentença",
    ],
  },

  "Negativação indevida": {
    documentos: [
      "RG e CPF",
      "Comprovante de negativação",
      "Comprovantes de pagamento",
      "Comunicações",
    ],
    prazo: "Processo rápido 3-6 meses.",
    honorarios: "Valor fixo + percentual.",
    passos: [
      "Comprovar pagamento",
      "Protocolar ação",
      "Liminar para retirada",
      "Sentença",
      "Execução",
    ],
  },

  "Acordo": {
    documentos: [
      "RG e CPF",
      "Documentos da lide",
      "Proposta escrita",
    ],
    prazo: "Imediato (15-30 dias para formalizar).",
    honorarios: "Percentual pequeno ou fixo.",
    passos: [
      "Negociar termos",
      "Redigir acordo",
      "Assinatura",
      "Cumprimento",
    ],
  },
};
