import { buildUser, buildProduct } from '../../support/factories'

describe('/carrinhos', () => {

  beforeEach(() => {
    cy.wrap(buildProduct()).as('product')
    cy.wrap(buildUser()).as('user')
    cy.wrap(buildUser(true)).as('admin')
    cy.get('@admin').then((adminUser) => {
      cy.createTestUser(adminUser)
      cy.logUser(adminUser.email, adminUser.password).its('body.authorization').as('adminToken')
    })
    cy.get('@product').then((product) => {
      cy.get('@adminToken').then((adminToken) => {
        cy.createProduct(product, adminToken).its('body._id').as('productId')
      })
    })
    cy.get('@user').then((user) => {
      cy.createTestUser(user)
      cy.logUser(user.email, user.password).its('body.authorization').as('userToken')
    })

  })

  it('API-04 - purchase completed successfully', function () {
    const cart = [{ idProduto: this.productId, quantidade: 1 }]
    cy.createCart(cart, this.userToken).then((response) => {
      expect(response.status).to.eq(201)
      cy.wrap(response.body._id).as('cartId')
      cy.completePurchase(this.userToken).then((purchaseResponse) => {
        expect(purchaseResponse.status).to.eq(200)
        expect(purchaseResponse.body).to.have.property('message').and.to.eq('Registro excluído com sucesso')
      })
      cy.get('@cartId').then((cartId) => {
        cy.getCart(cartId).then((cartResponse) => {
          expect(cartResponse.status).to.eq(400)
          expect(cartResponse.body).to.have.property('message').and.to.eq('Carrinho não encontrado')
        })
      })
      cy.getProduct(this.productId).then((response) => {
        expect(response.body).to.have.property('quantidade').and.to.eq(this.product.quantidade - 1)
      })
    })
  })

  it('API-05 - purchase cancelled successfully', function () {
    const cart = [{ idProduto: this.productId, quantidade: 1 }]
    cy.createCart(cart, this.userToken).then((response) => {
      expect(response.status).to.eq(201)
    })
    cy.cancelPurchase(this.userToken).then((purchaseResponse) => {
      expect(purchaseResponse.status).to.eq(200)
      expect(purchaseResponse.body).to.have.property('message').and.to.eq('Registro excluído com sucesso. Estoque dos produtos reabastecido')
    })
    cy.getProduct(this.productId).then((response) => {
      expect(response.body).to.have.property('quantidade').and.to.eq(this.product.quantidade)
    })
  })
})
