import { ELEMENTS as el } from './elements'

class Home {
  visit() {
    cy.visit('/home')
  }

  getStoreName() {
    return cy.get(el.headerStoreName)
  }

  getLogoutButton() {
    return cy.get(el.buttonLogout)
  }

  searchProduct(name) {
    cy.get(el.inputSearch).clear()
    cy.get(el.inputSearch).type(name)
    cy.get(el.buttonSearch).click()
  }

  getProductCards() {
    return cy.get(el.productCard)
  }

  getProductCard(name) {
    return cy.contains(el.productName, name).parents(el.productCard)
  }

  addProductToList(name) {
    this.getProductCard(name).find(el.buttonAddToList).click()
  }

  getProductsList() {
    return cy.get(el.productList)
  }

}

export default Home
