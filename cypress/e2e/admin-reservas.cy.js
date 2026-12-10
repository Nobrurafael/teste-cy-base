describe('Funcionalidade: Administrar Reservas de livros', () => {

    beforeEach(() => {
        //cy.loginApp('usuario@teste.com', 'user123')
        cy.loginToken("Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6MSwiZW1haWwiOiJ1c3VhcmlvQHRlc3RlLmNvbSIsImlzQWRtaW4iOmZhbHNlLCJpYXQiOjE3OTYzMTE2MDAsImV4cCI6MTc5NjM0MDQwMH0.WeWXCypTEYTzvN_LIWKCJ01E6HzHTzgC72lY-h-KRTs")
    });

    it('Deve exibir as reservas via intercept', () => {
        cy.fixture('reservas').then((dadosReserva) => {
            cy.intercept('GET', 'api/reservations', {
                statusCode: 200,
                body: dadosReserva
            }).as('listarReservas')
            cy.visit('dashboard.html')
            cy.wait('@listarReservas')
        })

    });
});