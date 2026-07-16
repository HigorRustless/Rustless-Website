# Website Rustless Technology

Plataforma técnico-comercial multipágina criada a partir do **Rustless Website Master Strategy**.

## Executar localmente

```bash
npm install
npm run dev
```

Abrir `http://localhost:3000`.

## Validar produção

```bash
npm run lint
npm run build
```

O resultado estático é criado na pasta `out/`.

## Publicar no GitHub Pages

O projeto já inclui a automação em `.github/workflows/deploy-pages.yml`. Consulte `GUIA_PUBLICACAO_GITHUB.md` para seguir a publicação sem utilizar o terminal.

## Estrutura

- `app/` — 25 páginas estáticas, metadados e sistema visual global.
- `components/` — navegação, diagramas e elementos interactivos.
- `data/platform.ts` — copy estruturada para ambientes, sectores, projetos e recursos.
- `public/images/` — fotografias reais de campo e ativos oficiais da Rustless.

## Arquitetura publicada

- `/` — entrada técnico-comercial;
- `/tecnologia` — princípio, arquitetura, componentes, comparação e monitorização;
- `/solucoes-por-ambiente` — visão geral e quatro páginas de detalhe;
- `/solucoes-por-sector` — visão geral e seis páginas industriais;
- `/projectos-resultados` — visão geral e quatro casos documentados;
- `/empresa`, `/recursos` e `/contactos`.

A tipografia é incorporada no projeto: Archivo para hierarquia, Manrope para leitura e IBM Plex Mono para dados técnicos.

## Integrações pendentes

O formulário implementa toda a experiência de preenchimento e confirmação no frontend. Antes da publicação, o evento de submissão deverá ser ligado ao CRM ou endpoint escolhido pela Rustless, incluindo o armazenamento seguro de anexos, consentimento RGPD e mensagens transaccionais.

Os links de Privacidade e Compliance apontam para os documentos actualmente publicados pela Rustless. A estrutura está preparada para expansão futura em páginas internas e idiomas adicionais.
