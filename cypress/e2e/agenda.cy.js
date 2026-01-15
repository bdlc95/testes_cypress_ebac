/// <reference types="cypress" />

describe('Testes para a Agenda de Contatos', () => {
    
    beforeEach(() => {
        cy.visit('https://ebac-agenda-contatos-tan.vercel.app/')
    })

    it('Deve incluir um novo contato', () => {
        
        cy.get('input[type="text"]').type('Gian Souza')
        cy.get('input[type="email"]').type('gian@ebac.com.br')
        cy.get('input[type="tel"]').type('11912345678')
        
        cy.get('.adicionar').click()

        cy.contains('Gian Souza').should('exist')
    })

    it('Deve alterar um contato existente', () => {
        const nomeOriginal = 'Contato Para Editar'
        const nomeAlterado = 'Contato Editado'
        
        cy.get('input[type="text"]').type(nomeOriginal)
        cy.get('input[type="email"]').type('edit@teste.com')
        cy.get('input[type="tel"]').type('1199999999')
        cy.get('.adicionar').click()

        cy.get('.edit').last().click()

        cy.get('input[type="text"]').clear().type(nomeAlterado)
        cy.get('.alterar').click()

        cy.contains(nomeOriginal).should('not.exist')
        cy.contains(nomeAlterado).should('exist')
    })

    it('Deve remover um contato', () => {
        const contatoParaRemover = 'Contato Para Remover'
        
        cy.get('input[type="text"]').type(contatoParaRemover)
        cy.get('input[type="email"]').type('remover@teste.com')
        cy.get('input[type="tel"]').type('1188888888')
        cy.get('.adicionar').click()

        cy.contains(contatoParaRemover).should('exist')

        cy.get('.delete').last().click()

        cy.contains(contatoParaRemover).should('not.exist')
    })
})