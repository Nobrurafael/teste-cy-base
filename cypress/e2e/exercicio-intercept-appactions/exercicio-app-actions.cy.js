import loginActions from '../../appActions/loginActions'
describe('Exercício App Actions', () => {

    beforeEach(() => {
        cy.visit('login.html')
    });

    it('Deve fazer login utilizando App Actions', () => {
       loginActions.login('usuario@teste.com', 'user123')
        cy.url().should('include', 'dashboard')
    })

    it('Deve fazer login como administrador utilizando API', () => {
       loginActions.loginApi('admin@biblioteca.com', 'admin123')
       cy.setCookie('jwt_education_shown', 'true')
       cy.visit('admin-dashboard.html')
       cy.url().should('include', 'dashboard')
       cy.get('h1').should('contain', 'Painel Administrativo')
    });
})