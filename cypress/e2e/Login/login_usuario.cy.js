///<reference types = 'Cypress'/>
const defaultInfo = require('../../support/data/defaultInfo.json');
const { criarUsuario } = require('../../support/data/userFactory');

const cadastrarUsuarioParaLogin = () => {
  const usuarioCadastro = criarUsuario(defaultInfo.cadastro.usuarioValido);
  const usuarioLogin = {
    email: usuarioCadastro.email,
    senha: usuarioCadastro.senha,
  };

  cy.abrirFormularioCadastro();
  cy.preencherDadosCadastro(usuarioCadastro);
  cy.submeterCadastro();
  cy.validarEMFecharModalCadastro('foi criada com sucesso');

  return cy.wrap(usuarioLogin);
};

describe('Login de usuario', () => {
  beforeEach(() => {
    cy.visitBase('/');

    cy.getExpectedBaseUrl().then((expected) => {
      cy.url().should('eq', expected);
    });
  });

  it('preenche os campos do formulario de login com sucesso', () => {
    const usuario = defaultInfo.login.usuarioValido;

    cy.getBotaoAcessar()
      .should('be.visible')
      .and('not.be.disabled')
      .and('contain.text', 'Acessar');

    cy.getInputEmailLogin()
      .should('have.length', 1);

    cy.getInputSenhaLogin()
      .should('have.length', 1);

    cy.preencherDadosLogin(usuario);

    cy.getInputEmailLogin()
      .should('have.value', usuario.email);

    cy.getInputSenhaLogin()
      .should('have.value', usuario.senha);
  });

  it('realiza login com credenciais validas', () => {
    cadastrarUsuarioParaLogin().then((usuario) => {
      cy.preencherDadosLogin(usuario);
      cy.submeterLogin();

      cy.getExpectedBaseUrl().then((expected) => {
        cy.url().should('not.eq', expected);
      });
    });
  });

  it('nao permite login com credenciais invalidas', () => {
    cadastrarUsuarioParaLogin().then((usuarioValido) => {
      const usuario = {
        email: usuarioValido.email,
        senha: defaultInfo.login.usuarioSenhaInvalida.senha,
      };

      cy.preencherDadosLogin(usuario);
      cy.submeterLogin();

      cy.validarEMFecharModalCadastro('Usuário ou senha inválido');
    });
  });

  it('nao permite login com email nao cadastrado', () => {
    const usuario = criarUsuario(defaultInfo.login.usuarioEmailNaoCadastrado);

    cy.preencherDadosLogin(usuario);
    cy.submeterLogin();

    cy.validarEMFecharModalCadastro('Usuário ou senha inválido');
  });

  it('nao permite login com email em formato invalido', () => {
    const usuario = defaultInfo.login.usuarioEmailInvalido;

    cy.preencherDadosLogin(usuario);

    cy.getInputEmailLogin()
      .should('have.value', usuario.email)
      .then(($input) => {
        expect($input[0].checkValidity()).to.equal(false);
        expect($input[0].validationMessage).not.to.equal('');
      });

    cy.submeterLogin();

    cy.getTextoModalCadastro().should('not.exist');
  });

  it('nao permite login com campos obrigatorios vazios', () => {
    const usuario = defaultInfo.login.usuarioCamposVazios;

    cy.preencherDadosLogin(usuario);

    cy.getInputEmailLogin()
      .should('have.value', '');

    cy.getInputSenhaLogin()
      .should('have.value', '');

    cy.submeterLogin();

    cy.getTextoModalCadastro().should('not.exist');
    cy.getExpectedBaseUrl().then((expected) => {
      cy.url().should('eq', expected);
    });
  });

  it('nao permite login sem informar a senha', () => {
    const usuario = criarUsuario(defaultInfo.login.usuarioSemSenha);

    cy.preencherDadosLogin(usuario);

    cy.getInputEmailLogin()
      .should('have.value', usuario.email);

    cy.getInputSenhaLogin()
      .should('have.value', '');

    cy.submeterLogin();

    cy.getTextoModalCadastro().should('not.exist');
    cy.getExpectedBaseUrl().then((expected) => {
      cy.url().should('eq', expected);
    });
  });
});
