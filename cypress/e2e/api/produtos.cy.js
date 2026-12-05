import { buildUser, buildProduct } from '../../support/factories'

describe('/produtos', () => {

  beforeEach(() => {
    cy.wrap(buildUser(true)).as('admin')
    cy.get('@admin').then((adminUser) => {
      cy.createTestUser(adminUser)
      cy.logUser(adminUser.email, adminUser.password).its('body.authorization').as('adminToken')
    })
  })

  it('API-02 - new product created successfully', function () {
    cy.wrap(buildProduct()).as('product')
    cy.get('@product').then((product) => {
      cy.createProduct(product, this.adminToken).then((response) => {
        expect(response.status).to.eq(201)
        expect(response.body).to.have.property('message').and.to.eq('Cadastro realizado com sucesso')
        expect(response.body).to.have.property('_id').and.to.not.be.empty
        cy.wrap(response.body._id).as('productId')
        cy.get('@productId').then((productId) => {
          cy.getProduct(productId).then((productResponse) => {
            expect(productResponse.body).to.have.property('nome').and.to.eq(product.nome)
            expect(productResponse.body).to.have.property('descricao').and.to.eq(product.descricao)
            expect(productResponse.body).to.have.property('quantidade').and.to.eq(product.quantidade)
            expect(productResponse.body).to.have.property('preco').and.to.eq(product.preco)
            expect(productResponse.body).to.have.property('_id').and.to.eq(productId)
          })
        })
      })
    })
  })

  it('API-03 - remove existing product successfully', function () {
    cy.wrap(buildProduct()).as('product')
    cy.get('@product').then((product) => {
      cy.createProduct(product, this.adminToken).its('body._id').then((productId) => {
        cy.deleteProduct(productId, this.adminToken).then((response) => {
          expect(response.status).to.eq(200)
          expect(response.body).to.have.property('message').and.to.eq('Registro excluído com sucesso')
          cy.getProduct(productId).its('status').should('eq', 400)
        })
      })
    })
  })
})
