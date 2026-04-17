// Reusable command: visita a raiz (ou caminho passado)
Cypress.Commands.add('visitBase', (path = '/') => {
  cy.visit(path);
});

// Retorna o `baseUrl` esperado (com '/' no final) como um chainable
Cypress.Commands.add('getExpectedBaseUrl', () => {
  const base = Cypress.config('baseUrl') || '';
  const expected = base.endsWith('/') ? base : `${base}/`;
  return cy.wrap(expected);
});

Cypress.Commands.add('getBotaoRegistrar', () => {
  return cy.contains('button', 'Registrar');
});

Cypress.Commands.add('getBotaoAcessar', () => {
  return cy.get('button[type="submit"]')
    .filter((_, button) => button.innerText.trim() === 'Acessar')
    .first();
});

Cypress.Commands.add('getBotaoCadastrar', () => {
  return cy.get('button[type="submit"]')
    .filter((_, button) => button.innerText.trim() === 'Cadastrar')
    .last();
});

Cypress.Commands.add('getTextoModalCadastro', () => {
  return cy.get('#modalText');
});

Cypress.Commands.add('getBotaoFecharModalCadastro', () => {
  return cy.get('#btnCloseModal');
});

Cypress.Commands.add('getInputEmailCadastro', () => {
  return cy.get('input[name="email"]');
});

Cypress.Commands.add('getInputEmailLogin', () => {
  return cy.get('input[name="email"]').first();
});

Cypress.Commands.add('getInputNomeCadastro', () => {
  return cy.get('input[name="name"]');
});

Cypress.Commands.add('getInputSenhaCadastro', () => {
  return cy.get('input[name="password"]');
});

Cypress.Commands.add('getInputSenhaLogin', () => {
  return cy.get('input[name="password"]').first();
});

Cypress.Commands.add('getInputConfirmacaoSenhaCadastro', () => {
  return cy.get('input[name="passwordConfirmation"]');
});

Cypress.Commands.add('abrirFormularioCadastro', () => {
  cy.getBotaoRegistrar()
    .should('be.visible')
    .and('not.be.disabled')
    .click();
});

Cypress.Commands.add('submeterCadastro', () => {
  cy.getBotaoCadastrar()
    .and('not.be.disabled')
    .and('contain.text', 'Cadastrar')
    .click({ force: true });
});

Cypress.Commands.add('submeterLogin', () => {
  cy.getBotaoAcessar()
    .should('be.visible')
    .and('not.be.disabled')
    .and('contain.text', 'Acessar')
    .click({ force: true });
});

Cypress.Commands.add('validarEMFecharModalCadastro', (mensagem) => {
  cy.getTextoModalCadastro()
    .should('be.visible')
    .and('contain.text', mensagem);

  cy.getBotaoFecharModalCadastro()
    .should('be.visible')
    .and('contain.text', 'Fechar')
    .click();
});

Cypress.Commands.add('preencherDadosCadastro', ({ email, nome, senha, confirmacaoSenha }) => {
  const senhaConfirmacao = confirmacaoSenha ?? senha;

  if (email) {
    cy.getInputEmailCadastro().eq(1).type(email, { force: true });
  }

  if (nome) {
    cy.getInputNomeCadastro().type(nome, { force: true });
  }

  if (senha) {
    cy.getInputSenhaCadastro().eq(1).type(senha, { force: true });
  }

  if (senhaConfirmacao) {
    cy.getInputConfirmacaoSenhaCadastro().type(senhaConfirmacao, { force: true });
  }
});

Cypress.Commands.add('preencherDadosLogin', ({ email, senha }) => {
  if (email) {
    cy.getInputEmailLogin().type(email, { force: true });
  }

  if (senha) {
    cy.getInputSenhaLogin().type(senha, { force: true });
  }
});
