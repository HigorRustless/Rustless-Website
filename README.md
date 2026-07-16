# Website Rustless Technology

Homepage técnico-comercial criada a partir do **Rustless Website Master Strategy**.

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

- `app/` — página, metadados e sistema visual global.
- `components/` — navegação, diagramas e elementos interactivos.
- `data/site.ts` — copy, navegação, ambientes, casos e FAQ editáveis.
- `public/images/` — activos visuais oficiais já utilizados pela Rustless.

## Integrações pendentes

O formulário implementa toda a experiência de preenchimento e confirmação no frontend. Antes da publicação, o evento de submissão deverá ser ligado ao CRM ou endpoint escolhido pela Rustless, incluindo o armazenamento seguro de anexos, consentimento RGPD e mensagens transaccionais.

Os links de Privacidade e Compliance apontam para os documentos actualmente publicados pela Rustless. A estrutura está preparada para expansão futura em páginas internas e idiomas adicionais.
