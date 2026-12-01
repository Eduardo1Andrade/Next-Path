# NextPath — protótipo de MVP (ideathon)

Protótipo web navegável (React + TypeScript + Vite). Tudo é demonstração: conteúdo fictício, perfis simulados, dados salvos apenas no `localStorage` do navegador.

## Como executar

```bash
npm install
npm run dev        # abre em http://localhost:5173
npm run build      # build de produção (pasta dist/)
npm run preview    # serve o build
```

Antes de apresentar, clique em **Restaurar demonstração** (barra azul no topo) para voltar aos dados iniciais.

## Roteiro de apresentação (2–3 min)

1. **Início**: frase de valor e CTA "Começar a explorar".
2. **Teste de interesses** (4 perguntas, dá para pular) ou **Explorar** por área, interesse ou busca (ex.: "UX").
3. Abra um curso (ex.: Engenharia de Software): rotina universitária ilustrativa e 4 caminhos. Abra um caminho para ver rotina, ambientes, tarefas e habilidades.
4. Clique em **Salvar** como Visitante → convite para o modo Usuário → entre, salve e abra **Jornada**.
5. Como **Usuário**, envie um depoimento de exemplo num curso. Ele não aparece publicamente (fica pendente).
6. Troque para **Moderador**, abra **Moderação** e aprove. Volte ao curso: o depoimento agora aparece.
7. Fechamento: o protótipo valida descoberta e clareza de próximos passos; backend, autenticação real e IA são etapas futuras.

Perfis (seletor no canto superior direito): Visitante, Usuário, Moderador, Administrador (este também vê **Catálogo**, com edição leve de cursos e caminhos).

## O que foi implementado

- Home responsiva, busca textual + filtros (área, interesse, ordenação), detalhe de curso (5 cursos, 4 caminhos cada, 20 no total), detalhe de caminho.
- Rotina universitária ilustrativa (matérias por semestre, projetos, provas, estágio, carga horária) para Engenharia de Software, Direito e Psicologia.
- Teste de interesses com regras locais e explicação em cada sugestão ("aparece porque você marcou…").
- Minha Jornada: salvos, próximos passos, histórico demonstrativo (com ação de limpar).
- Depoimentos fictícios com moderação (pendente → aprovado/rejeitado); só os aprovados são públicos. Honeypot antispam no formulário.
- Perfis simulados com aviso permanente; restrições só visuais.
- Dados tipados em `src/data`, acesso centralizado em `src/store.tsx` (trocar por backend significa reescrever só esse arquivo).

## Fora do escopo (não implementado)

Autenticação/autorização reais, banco de dados, IA (NextAI), pagamentos, notificações, analytics, importação de catálogo, app nativo, funcionamento offline, tela de Configurações e preferências de perfil.

## Critérios de teste com usuários (planejados, não medidos)

Com 3–5 jovens de 16–25 anos, sem ajuda: (1) achar um curso por interesse, (2) explicar um caminho profissional, (3) salvar algo. Promissor se ≥ 4 de 5 concluírem as três tarefas e disserem com as próprias palavras qual o próximo passo. A meta de carregamento (≤ 2 s em 4G) ainda não foi medida.

## Observações

- Informações sobre cursos, rotinas e mercado são ilustrativas e não foram verificadas com instituições.
- As sugestões são inspiração para explorar, não diagnóstico nem garantia de carreira.
