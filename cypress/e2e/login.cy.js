describe('Funcionalidade de Autenticação (Login)', () => {

  beforeEach(() => {
    // Visita a página index.html
    cy.visit('/index.html')
  })

  it('Cenário 1: Deve realizar login com sucesso usando credenciais válidas', () => {
    cy.get('#email-input').type('usuario.teste@email.com')
    cy.get('#password-input').type('SenhaSegura123')
    cy.get('#btn-entrar').click()
    
    // Valida se a URL mudou ou contém o caminho da dashboard
    cy.url().should('include', '/dashboard')
    cy.get('#mensagem-boas-vindas').should('contain', 'Olá, usuário')
  })

  it('Cenário 2: Deve exibir mensagem de erro ao inserir senha incorreta', () => {
    cy.get('#email-input').type('usuario.teste@email.com')
    cy.get('#password-input').type('SenhaIncorreta')
    cy.get('#btn-entrar').click()
    
    // Valida se a mensagem de erro ficou visível
    cy.get('#erro-mensagem')
      .should('be.visible')
      .and('contain', 'Credenciais inválidas. Tente novamente.')
  })
})