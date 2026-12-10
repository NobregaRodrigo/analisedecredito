const novosEstudos = [
  {
    "id": "pagamentos",
    "area": "Pagamentos",
    "title": "Quais títulos ainda precisam de conferência?",
    "question": "Acompanhe um lote integrado de sessenta títulos em dois momentos da conferência de contas a pagar.",
    "meaning": "Momento do mesmo lote",
    "choices": [
      "Primeira conferência",
      "Após revisão"
    ],
    "initial": 0,
    "discussion": "Quais divergências merecem ser tratadas primeiro e quais evidências encerram a conferência?",
    "design": "O lote integrado é a base. Os títulos se distribuem entre em conferência, feitos e com divergência.",
    "label": "Conferência de títulos integrados",
    "unit": "títulos · mesmo lote de 60",
    "metrics": [
      "Em conferência",
      "Feitos",
      "Com divergência"
    ],
    "values": [
      [
        12,
        43,
        5
      ],
      [
        3,
        54,
        3
      ]
    ],
    "notes": [
      "Dos 60 títulos integrados, 43 foram conferidos sem divergência, 12 seguem em conferência e 5 têm divergência.",
      "Após a revisão do mesmo lote, 54 títulos coincidem com o extrato, 3 seguem em conferência e 3 apresentam divergência."
    ]
  },
  {
    "id": "cotacoes",
    "area": "Cotações",
    "title": "Qual cotação de perfume cabe no preço-alvo?",
    "question": "Compare preços de produto acabado com a mesma embalagem e veja o efeito do molde no custo do primeiro lote.",
    "meaning": "Base de comparação",
    "choices": [
      "Produto acabado",
      "Primeiro lote com molde"
    ],
    "initial": 0,
    "discussion": "Qual fornecedor atende ao preço-alvo após colocar as propostas na mesma moeda, quantidade e condição de entrega?",
    "design": "Mostre separadamente as solicitações, as respostas, o preço unitário e o desvio percentual em relação ao alvo.",
    "label": "Preço por frasco de perfume",
    "unit": "US$ por unidade · lote fictício",
    "metrics": [
      "Fornecedor A",
      "Fornecedor B",
      "Fornecedor C"
    ],
    "values": [
      [
        7.4,
        7.75,
        8.1
      ],
      [
        8.4,
        7.95,
        8.1
      ]
    ],
    "notes": [
      "Das cinco cotações solicitadas, três têm preço. Sem considerar o molde, A oferece US$ 7,40 por frasco, 7,5% abaixo do alvo.",
      "Ao ratear o molde, A passa a US$ 8,40. B oferece US$ 7,95 e fica 0,6% abaixo do preço-alvo de US$ 8,00."
    ]
  },
  {
    "id": "contabil",
    "area": "Contábil",
    "title": "Quais contas ainda pedem evidência?",
    "question": "Considere a mesma carteira de trinta contas em dois momentos do fechamento.",
    "meaning": "Momento da análise",
    "choices": [
      "Triagem",
      "Após revisão"
    ],
    "initial": 0,
    "discussion": "Qual saldo justifica abrir a composição antes de encerrar o período?",
    "design": "Separe as contas com evidência das que ainda dependem de documento ou explicação.",
    "label": "Cobertura da conciliação contábil",
    "unit": "contas",
    "metrics": [
      "Conciliadas",
      "Sem evidência",
      "Com diferença"
    ],
    "values": [
      [
        16,
        9,
        5
      ],
      [
        23,
        3,
        4
      ]
    ],
    "notes": [
      "Na triagem, 14 das 30 contas ainda precisam de análise.",
      "Após revisão, restam sete contas abertas. Quatro ainda apresentam diferença."
    ]
  },
  {
    "id": "regras",
    "area": "Configurações · Regras",
    "title": "O que muda ao ajustar uma tolerância?",
    "question": "Uma mesma amostra de cinquenta diferenças pode produzir filas distintas para revisão.",
    "meaning": "Tolerância ilustrativa",
    "choices": [
      "Até R$ 1",
      "Até R$ 5"
    ],
    "initial": 0,
    "discussion": "Qual materialidade a empresa aceita e quais exceções exigem revisão individual?",
    "design": "Compare o efeito de duas hipóteses antes de discutir um critério de conferência.",
    "label": "Diferenças na amostra",
    "unit": "itens",
    "metrics": [
      "Dentro da faixa",
      "Fora da faixa"
    ],
    "values": [
      [
        19,
        31
      ],
      [
        36,
        14
      ]
    ],
    "notes": [
      "Pelo primeiro critério, 31 itens ficam fora da faixa.",
      "Com a faixa de R$ 5, 14 itens ficam para revisão. A troca de cenário é apenas visual."
    ]
  },
  {
    "id": "integracoes",
    "area": "Configurações · Integrações",
    "title": "As fontes cobrem o mesmo período?",
    "question": "Compare a cobertura de três fontes fictícias em uma janela de trinta dias.",
    "meaning": "Momento do cenário",
    "choices": [
      "Primeiro recorte",
      "Recorte completo"
    ],
    "initial": 0,
    "discussion": "Quais lacunas de cobertura precisam ser conhecidas antes de comparar saldos?",
    "design": "Apresente a cobertura de cada fonte lado a lado para tornar explícitas as diferenças de período.",
    "label": "Cobertura por fonte",
    "unit": "dias de 30",
    "metrics": [
      "ERP ilustrativo",
      "Extrato ilustrativo",
      "Canal ilustrativo"
    ],
    "values": [
      [
        30,
        27,
        24
      ],
      [
        30,
        30,
        30
      ]
    ],
    "notes": [
      "O primeiro recorte simula três dias ausentes no extrato e seis no canal.",
      "No segundo cenário, as três fontes cobrem os mesmos 30 dias. Nenhuma conexão externa é utilizada."
    ]
  },
  {
    "id": "dre",
    "area": "DRE · Resultados",
    "title": "Como o resultado gerencial se compara ao contábil?",
    "question": "Compare duas empresas fictícias no mesmo trimestre e identifique quais linhas explicam a diferença entre as bases.",
    "choices": [
      "Consolidado",
      "Teste 1",
      "Teste 2"
    ],
    "initial": 0,
    "meaning": "Empresa ou grupo",
    "discussion": "Em quais linhas a diferença decorre de classificação ou competência?",
    "design": "As três visões usam o mesmo escopo. Subtotais e diferenças são recalculados a partir das linhas ilustrativas."
  }
];
