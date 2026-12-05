import { ELEMENTS as el } from './elements'

class ShoppingList {
  visit() {
    cy.visit('/minhaListaDeProdutos')
  }

  getHeader() {
    return cy.get(el.header)
  }

  getProductNames() {
    return cy.get(el.productName)
  }

  getProductQuantities() {
    return cy.get(el.productQuantity)
  }

  getEmptyMessage() {
    return cy.get(el.emptyMessage)
  }

  clickClearList() {
    cy.get(el.buttonClearList).click()
  }

}

export default ShoppingList
