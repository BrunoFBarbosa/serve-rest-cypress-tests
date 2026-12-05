import { ELEMENTS as el } from './elements'

class Login {
  visit() {
    cy.visit('/login')
  }

  inputEmail(text) {
    return cy.get(el.inputEmail).type(text)
  }

  inputPassword(text) {
    return cy.get(el.inputPassword).type(text)
  }

  clickEntrar() {
    cy.get(el.buttonEntrar).click()
  }

  clickCadastrar() {
    cy.get(el.buttonCadastrar).click()
  }

  login(email, password) {
    this.inputEmail(email)
    this.inputPassword(password)
    this.clickEntrar()
  }

  getErrorBadge() {
    return cy.get(el.alertBadge)
  }

}

export default Login