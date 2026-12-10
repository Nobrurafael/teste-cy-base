/// <reference types= "cypress"/>

describe('Login no hub de leitura', () => {

    beforeEach(() => {
        cy.visit('login.html')
    });

    it('Deve fazer login usando app actions', () => {
        cy.request({
            method: 'POST',
            url: 'api/login',
            body: {
                "email": "usuario@teste.com",
                "password": "user123"
            }
        }).then((response) => {
            expect(response.status).to.equal(200)
            window.localStorage.setItem('authToken', response.body.token)
            window.localStorage.setItem('isAdmin', false)
            window.localStorage.setItem('userEmail', response.body.email)
            window.localStorage.setItem('userId', response.body.id)
            window.localStorage.setItem('userName', response.body.name)
            cy.visit('dashboard.html')
            cy.get('h4').should('contain', 'Olá')
        })
    });

    it ('Deve fazer login com sucesso com usuário admin', () => {
        cy.setCookie('jwt_education_shown', 'true')
        cy.login('admin@biblioteca.com', 'admin123')
        cy.get('h1').should('contain', 'Painel Administrativo')
        /* cy.wait(10000)
         cy.clearCookie('jwt_education_shown')
         cy.reload()*/
    });

    it.skip('Deve mudar o idioma do site da EBAC via cookie', () => {
        cy.visit('https://lms.ebaconline.com.br/')
        cy.setCookie('i18n_redirected', 'en')
        cy.reload()
    });

    
    it('Deve fazer login com sucesso com usuário comom - setando token', () => {
        let token = "Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6MSwiZW1haWwiOiJ1c3VhcmlvQHRlc3RlLmNvbSIsImlzQWRtaW4iOmZhbHNlLCJpYXQiOjE3OTY4MzA3MTIsImV4cCI6MTc5Njg1OTUxMn0.DaDEDZmkgVBQe3TceDqZgiV4V7YStZoL4vCb4dfsl2s"
        window.localStorage.setItem('authToken', token)
        cy.visit('dashboard.html')
        cy.get('h4').should('contain', 'Olá')

    });
})