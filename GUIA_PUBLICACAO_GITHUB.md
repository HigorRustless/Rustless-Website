# Guia para publicar o website Rustless no GitHub Pages

Este projeto já contém a configuração necessária. Não é preciso editar código nem executar comandos no computador para a primeira publicação.

## 1. Criar uma conta no GitHub

1. Aceda a `https://github.com`.
2. Clique em **Sign up**.
3. Crie a sua conta e confirme o endereço de email.
4. Se já possui conta, clique em **Sign in** e entre normalmente.

## 2. Criar o repositório

1. Com a sessão iniciada, clique no símbolo **+**, no canto superior direito.
2. Escolha **New repository**.
3. Em **Repository name**, escreva exatamente: `rustless-website`.
4. Em **Description**, pode escrever: `Novo website institucional da Rustless Technology`.
5. Selecione **Public**. O GitHub Pages funciona de forma mais simples nesta modalidade.
6. Não selecione `Add a README file`, `.gitignore` ou licença. O pacote já possui os ficheiros necessários.
7. Clique em **Create repository**.

## 3. Carregar os ficheiros

1. Extraia o ficheiro `Rustless_Website_Moderno_2026.zip` no seu computador.
2. Volte ao repositório vazio no GitHub.
3. Clique em **uploading an existing file**. Se essa ligação não aparecer, use **Add file** → **Upload files**.
4. Abra a pasta extraída.
5. Selecione todo o conteúdo que está dentro da pasta — `app`, `components`, `data`, `public`, `.github`, `package.json` e os restantes ficheiros.
6. Arraste os itens selecionados para a área de carregamento do GitHub.
7. Confirme que os ficheiros aparecem na lista.
8. No campo da mensagem, escreva: `Publicação inicial do website Rustless`.
9. Selecione **Commit directly to the main branch**.
10. Clique em **Commit changes**.

> Importante: deve carregar o conteúdo da pasta, e não o ficheiro ZIP fechado. A pasta oculta `.github` contém a publicação automática. No Windows, pode ser necessário ativar **Ver → Mostrar → Itens ocultos** no Explorador de Ficheiros.

## 4. Ativar o GitHub Pages

1. Dentro do repositório, clique no separador **Settings**.
2. No menu lateral esquerdo, procure **Pages**, dentro da área **Code and automation**.
3. Em **Build and deployment**, localize **Source**.
4. Selecione **GitHub Actions**.
5. Não é necessário escolher um tema nem criar outro workflow.

## 5. Acompanhar a publicação

1. Volte ao topo do repositório.
2. Abra o separador **Actions**.
3. Clique no processo chamado **Publicar website no GitHub Pages**.
4. Aguarde até aparecer uma marca verde. A primeira publicação pode demorar alguns minutos.
5. Volte a **Settings → Pages**.
6. No topo deverá aparecer a mensagem **Your site is live at** acompanhada do endereço.

O endereço terá este formato:

```text
https://SEU-UTILIZADOR.github.io/rustless-website/
```

Substitua `SEU-UTILIZADOR` pelo nome da sua conta no GitHub.

## 6. Se a publicação não iniciar

Verifique estes quatro pontos:

1. O repositório está definido como **Public**.
2. Em **Settings → Pages → Source** está selecionado **GitHub Actions**.
3. A pasta `.github/workflows` foi carregada e contém `deploy-pages.yml`.
4. Os ficheiros `package.json`, `app`, `components`, `data` e `public` aparecem na página principal do repositório, e não dentro de uma pasta adicional.

Se o processo apresentar uma cruz vermelha, abra **Actions**, clique na execução com erro e copie a mensagem apresentada. Essa mensagem permite identificar precisamente o que precisa de ser corrigido.

## 7. Atualizações futuras

Sempre que os ficheiros do website forem alterados na branch `main`, o GitHub executará novamente a construção e atualizará o endereço automaticamente.

## Nota sobre o formulário

O formulário apresenta a experiência completa de preenchimento e confirmação, mas ainda não envia os dados para o CRM. Essa ligação deverá ser realizada antes da publicação comercial definitiva.
