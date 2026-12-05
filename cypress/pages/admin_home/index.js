import { ELEMENTS as el} from './elements'

class AdminHome {
  visit() {
    cy.visit('/admin/home')
  }

  getGreetingsMessage() {
    return cy.get(el.headerGreetings)
  }

  getInfoMessage() {
    return cy.get(el.infoMessage)
  }

  getLogoutButton() {
    return cy.get(el.buttonLogout)
  }

}

export default AdminHome