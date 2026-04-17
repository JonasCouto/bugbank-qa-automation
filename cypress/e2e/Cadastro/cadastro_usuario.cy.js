///<reference types = 'Cypress'/>
const defaultInfo = require('../../support/data/defaultInfo.json');

const criarUsuario = (massa) => {
  if (!massa.email || !massa.email.includes('@')) {
    return massa;
  }

  const sufixo = Date.now();
  const [localPart, domain] = massa.email.split('@');

  return {
    ...massa,
    email: `${localPart}+${sufixo}@${domain}`,
  };
};

const abrirFormularioCadastro = () => {
  cy.getBotaoRegistrar()
    .should('be.visible')
    .and('not.be.disabled')
    .and('contain.text', 'Registrar')
    .click();
};

const submeterCadastro = () => {
  cy.getBotaoCadastrar()
    .and('not.be.disabled')
    .and('contain.text', 'Cadastrar')
    .click({ force: true });
};

const validarEMFecharModalCadastro = (mensagem) => {
  cy.getTextoModalCadastro()
    .should('be.visible')
    .and('contain.text', mensagem);

  cy.getBotaoFecharModalCadastro()
    .should('be.visible')
    .and('contain.text', 'Fechar')
    .click();
};

describe('Cadastro de usuario', () => {
  beforeEach(() => {
    cy.visitBase('/');

    cy.getExpectedBaseUrl().then((expected) => {
      cy.url().should('eq', expected);
    });
  });

  it('preenche os campos do formulario de cadastro com sucesso', () => {
    const usuario = criarUsuario(defaultInfo.cadastro.usuarioValido);

    abrirFormularioCadastro();

    cy.getInputEmailCadastro()
      .should('have.length.at.least', 2);

    cy.getInputNomeCadastro()
      .should('have.length.at.least', 1);

    cy.getInputSenhaCadastro()
      .should('have.length.at.least', 2);

    cy.getInputConfirmacaoSenhaCadastro()
      .should('have.length.at.least', 1);

    cy.preencherDadosCadastro(usuario);

    cy.getInputEmailCadastro()
      .eq(1)
      .should('have.value', usuario.email);

    cy.getInputNomeCadastro()
      .should('have.value', usuario.nome);

    cy.getInputSenhaCadastro()
      .eq(1)
      .should('have.value', usuario.senha);

    cy.getInputConfirmacaoSenhaCadastro()
      .should('have.value', usuario.senha);
  });

  it('realiza o cadastro de usuario com sucesso', () => {
    const usuario = criarUsuario(defaultInfo.cadastro.usuarioValido);

    abrirFormularioCadastro();
    cy.preencherDadosCadastro(usuario);
    submeterCadastro();

    validarEMFecharModalCadastro('foi criada com sucesso');
  });

  it('nao permite cadastrar com email invalido', () => {
    const usuario = defaultInfo.cadastro.usuarioEmailInvalido;

    abrirFormularioCadastro();
    cy.preencherDadosCadastro(usuario);

    cy.getInputEmailCadastro()
      .eq(1)
      .should('have.value', usuario.email)
      .then(($input) => {
        expect($input[0].checkValidity()).to.equal(false);
        expect($input[0].validationMessage).not.to.equal('');
      });

    submeterCadastro();

    cy.getTextoModalCadastro().should('not.exist');
  });

  it('nao permite cadastrar sem informar o nome', () => {
    const usuario = criarUsuario(defaultInfo.cadastro.usuarioSemNome);

    abrirFormularioCadastro();
    cy.preencherDadosCadastro(usuario);

    cy.getInputNomeCadastro()
      .should('have.value', '');

    submeterCadastro();

    validarEMFecharModalCadastro('Nome não pode ser vazio.');
  });

  it('nao permite cadastrar com senhas diferentes', () => {
    const usuario = criarUsuario(defaultInfo.cadastro.usuarioSenhasDiferentes);

    abrirFormularioCadastro();
    cy.preencherDadosCadastro(usuario);

    cy.getInputSenhaCadastro()
      .eq(1)
      .should('have.value', usuario.senha);

    cy.getInputConfirmacaoSenhaCadastro()
      .should('have.value', usuario.confirmacaoSenha);

    submeterCadastro();

    validarEMFecharModalCadastro('As senhas não são iguais.');
  });

  it('nao permite cadastrar com campos obrigatorios vazios', () => {
    const usuario = defaultInfo.cadastro.usuarioCamposVazios;

    abrirFormularioCadastro();
    cy.preencherDadosCadastro(usuario);

    cy.getInputEmailCadastro()
      .eq(1)
      .should('have.value', '');

    cy.getInputNomeCadastro()
      .should('have.value', '');

    cy.getInputSenhaCadastro()
      .eq(1)
      .should('have.value', '');

    cy.getInputConfirmacaoSenhaCadastro()
      .should('have.value', '');

    submeterCadastro();

    cy.getTextoModalCadastro().should('not.exist');
  });
});
