let login = (email,senha) => {
    cy.get('#email').type(email)
    cy.get('#password').type(senha)
    cy.get('#login-btn').click()
}

const loginApi = (email, senha) => {
    cy.request({
        method: 'POST',
        url: 'api/login',
        body: {
            email: email,
            password: senha
        }
    }).then((response) => {
        expect(response.status).to.equal(200)
        window.localStorage.setItem('authToken', response.body.token)
        window.localStorage.setItem('isAdmin', response.body.isAdmin)
        window.localStorage.setItem('userEmail', response.body.email)
        window.localStorage.setItem('userId', response.body.id)
        window.localStorage.setItem('userName', response.body.name)
    })
}

export default {login, loginApi}