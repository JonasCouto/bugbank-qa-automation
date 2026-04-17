# BugBank - Automação E2E com Cypress

Este projeto contém testes end-to-end da aplicação BugBank utilizando Cypress com JavaScript.

O objetivo da automação é validar os principais fluxos da aplicação com foco em:

- cadastro de usuário
- login de usuário
- organização de massa de dados
- reutilização de comandos customizados
- clareza de leitura dos cenários

## Tecnologias

- Node.js
- npm
- Cypress `15.14.0`

## Pré-requisitos

Antes de executar o projeto, garanta que você possui:

- Node.js instalado
- npm disponível no ambiente

## Instalação

No diretório do projeto, execute:

```powershell
npm install
```

Se necessário, você também pode instalar os binários do Cypress:

```powershell
npx cypress install
```

## Execução dos testes

Abrir o Cypress em modo interativo:

```powershell
npm run cypress:open
```

Executar todos os testes em modo headless:

```powershell
npm run cypress:run
```

Executar apenas a suíte de cadastro:

```powershell
npx cypress run --spec "cypress/e2e/Cadastro/cadastro_usuario.cy.js"
```

Executar apenas a suíte de login:

```powershell
npx cypress run --spec "cypress/e2e/Login/login_usuario.cy.js"
```

## Base URL da aplicação

O projeto usa `baseUrl` configurada no arquivo [cypress.config.js](/d:/BugBank/cypress.config.js:1).

Por padrão, a automação aponta para:

```text
https://bugbank.netlify.app/
```

Se necessário, essa URL pode ser alterada em:

[baseUrl.json](/d:/BugBank/cypress/test-data/baseUrl.json:1)

Exemplo:

```json
{
  "baseUrl": "https://bugbank.netlify.app/"
}
```

## Estrutura do projeto

```text
BugBank
├── cypress
│   ├── e2e
│   │   ├── Cadastro
│   │   │   └── cadastro_usuario.cy.js
│   │   ├── Login
│   │   │   └── login_usuario.cy.js
│   │   ├── 1-getting-started
│   │   └── 2-advanced-examples
│   ├── support
│   │   ├── commands.js
│   │   ├── e2e.js
│   │   └── data
│   │       ├── defaultInfo.json
│   │       └── userFactory.js
│   ├── fixtures
│   └── test-data
├── cypress.config.js
├── package.json
└── README.md
```

## Padrão adotado no projeto

O projeto foi organizado para evitar duplicidade e melhorar manutenção.

### 1. `commands.js`

Arquivo responsável por comandos customizados do Cypress.

Exemplos:

- capturar botões
- capturar inputs
- preencher formulários
- submeter ações
- validar e fechar modais

Exemplo de responsabilidades presentes em [commands.js](/d:/BugBank/cypress/support/commands.js:1):

- `getBotaoRegistrar()`
- `getBotaoCadastrar()`
- `getBotaoAcessar()`
- `getInputEmailCadastro()`
- `getInputSenhaLogin()`
- `preencherDadosCadastro(...)`
- `preencherDadosLogin(...)`
- `abrirFormularioCadastro()`
- `submeterCadastro()`
- `submeterLogin()`
- `validarEMFecharModalCadastro(...)`

### 2. Arquivos de teste `*.cy.js`

Os arquivos de teste contêm:

- fluxo do cenário
- asserts
- regras específicas da suíte

Ou seja:

- `commands.js` diz como interagir
- o `spec` diz o que validar

### 3. Massa de dados

Os dados de entrada ficam centralizados em:

[defaultInfo.json](/d:/BugBank/cypress/support/data/defaultInfo.json:1)

Isso permite reaproveitar informações em vários testes sem repetir valores diretamente nos cenários.

### 4. Funções auxiliares puras

Funções que não usam `cy` ficam separadas em utilitários.

Exemplo:

[userFactory.js](/d:/BugBank/cypress/support/data/userFactory.js:1)

Atualmente ele contém a função `criarUsuario(...)`, utilizada para gerar e-mails únicos em cenários que exigem novo cadastro.

## Suíte de Cadastro

Arquivo:

[cadastro_usuario.cy.js](/d:/BugBank/cypress/e2e/Cadastro/cadastro_usuario.cy.js:1)

### O que é testado

- preenchimento do formulário de cadastro
- cadastro com sucesso
- validação de e-mail inválido
- validação de nome vazio
- validação de senhas diferentes
- validação de campos obrigatórios vazios

### Estratégia utilizada

- geração de usuário dinâmico para evitar conflito de e-mail já cadastrado
- reaproveitamento de massa de dados via JSON
- uso de modal para validar sucesso e erros de negócio

## Suíte de Login

Arquivo:

[login_usuario.cy.js](/d:/BugBank/cypress/e2e/Login/login_usuario.cy.js:1)

### O que é testado

- preenchimento do formulário de login
- login com credenciais válidas
- login com credenciais inválidas
- login com senha incorreta
- login com e-mail não cadastrado
- login com e-mail em formato inválido
- login com campos vazios
- login sem senha

### Estratégia utilizada

- o teste de login válido cria um usuário antes de autenticar
- isso evita depender de massa fixa previamente cadastrada
- as mensagens de erro são validadas via modal quando aplicável

## Arquivos importantes

[commands.js](/d:/BugBank/cypress/support/commands.js:1)
Arquivo principal de comandos customizados.

[e2e.js](/d:/BugBank/cypress/support/e2e.js:1)
Carrega os comandos globais antes da execução dos testes.

[defaultInfo.json](/d:/BugBank/cypress/support/data/defaultInfo.json:1)
Massa de dados centralizada para cadastro e login.

[userFactory.js](/d:/BugBank/cypress/support/data/userFactory.js:1)
Função auxiliar para criação de usuários dinâmicos.

[cypress.config.js](/d:/BugBank/cypress.config.js:1)
Configuração principal do Cypress, incluindo `baseUrl`.

## Convenções usadas no projeto

- comandos `get...` para capturar elementos
- comandos `preencher...` para digitação de dados
- comandos `submeter...` para ações finais de envio
- asserts preferencialmente dentro dos arquivos de teste
- dados fixos centralizados em JSON
- funções sem `cy` separadas em utilitários

## Boas práticas adotadas

- evitar repetição de seletores
- evitar duplicidade de massa de dados
- separar ações reutilizáveis de validações
- manter os testes legíveis
- criar cenários positivos e negativos
- usar dados dinâmicos quando necessário

## Observações importantes

- alguns cliques usam `{ force: true }` por causa do comportamento visual do BugBank, especialmente em botões afetados por rotação/backface no DOM
- isso foi aplicado apenas em pontos específicos onde a interface exige esse tratamento
- os testes de exemplo nativos do Cypress ainda existem no projeto e podem ser removidos se não forem necessários

## Próximos passos sugeridos

- tipar comandos customizados do Cypress para melhorar autocomplete
- separar ainda mais helpers específicos por domínio, como `cadastroHelpers` e `loginHelpers`
- adicionar cobertura de saldo, extrato ou transferência, caso esses fluxos façam parte do escopo

## Scripts disponíveis

Os scripts atuais estão definidos em [package.json](/d:/BugBank/package.json:1):

```json
{
  "scripts": {
    "cypress:open": "cypress open",
    "cypress:run": "cypress run"
  }
}
```

## Observação final

Este repositório está organizado para facilitar evolução gradual.

Se uma nova pessoa entrar no projeto, a recomendação é:

1. ler este README
2. entender `commands.js`
3. revisar `defaultInfo.json`
4. começar pelos arquivos de `Cadastro` e `Login`

Isso já entrega uma boa visão do padrão adotado na automação.
