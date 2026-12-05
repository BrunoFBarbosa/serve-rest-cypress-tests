import { buildUser, buildProduct } from '../../support/factories'
import Home from '../../pages/home'
import ShoppingList from '../../pages/shopping_list'

describe('Shopping List', () => {

  const homePage = new Home()
  const shoppingListPage = new ShoppingList()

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
      cy.loginViaApi(user.email, user.password)
    })
  })

  it('UI-04 - add a product to shopping list', function () {
    homePage.searchProduct(this.product.nome)
    homePage.getProductCards().should('have.length', 1)
    homePage.getProductCard(this.product.nome).should('be.visible')
    homePage.addProductToList(this.product.nome)
    cy.location('pathname').should('eq', '/minhaListaDeProdutos')
    shoppingListPage.getHeader().should('contain.text', 'Lista de Compras')
    shoppingListPage.getProductNames()
      .should('have.length', 1)
      .and('contain.text', this.product.nome)
    shoppingListPage.getProductQuantities().should('contain.text', 'Total: 1')
  })

  it('UI-05 - search for an inexistent product', () => {
    homePage.searchProduct(`produto-inexistente-${Date.now()}`)
    homePage.getProductsList().should('be.visible').and('contain.text', 'Nenhum produto foi encontrado')
    homePage.getProductCards().should('not.exist')
  })
})
