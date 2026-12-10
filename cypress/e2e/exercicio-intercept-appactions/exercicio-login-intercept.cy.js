/// <reference types="cypress" />
import login from '../../appActions/loginActions'

describe('Login com intercept', () => {

    beforeEach(() => {
        cy.visit('login.html')
    });

    it('Deve fazer login usando intercept', () => {
        cy.intercept('POST', '**/api/login',
            {
                statusCode: 200,
                body: {
                    "id": 1,
                    "name": "Usuário Padrão",
                    "email": "usuario@teste.com",
                    "isAdmin": false,
                    "token": "Bearer token-teste-123"

                }
            }).as('loginInterceptado')

        login('usuario@teste.com', 'user123')
        cy.wait('@loginInterceptado').then((res) => {
            expect(res.response.statusCode).to.equal(200)
            cy.url().should('include', 'dashboard')
            cy.get('h4').should('contain', 'Olá, Usuário Padrão!')
        })
    })

    it('Deve rejeitar login com credenciais inválidas usando intercept', () => {
        cy.intercept('POST', '**/api/login', {
            statusCode: 401,
            body: {
                "message": "Email ou senha incorretos.",
                "error": "INVALID_CREDENTIALS",
                "hint": "Verifique suas credenciais. Para testes, use: admin@biblioteca.com/admin123 ou usuario@teste.com/user123"

            }
        }).as('loginNegativo')

        cy.loginEx('usuarioteste@gmail.com', 'senhateste123')
        cy.wait('@loginNegativo').then((res) => {
            expect(res.response.statusCode).to.equal(401)
            cy.url().should('include', 'login')
            cy.get('#alert-container').should('contain', ' Email ou senha incorretos.')
        })

    });

    

})
