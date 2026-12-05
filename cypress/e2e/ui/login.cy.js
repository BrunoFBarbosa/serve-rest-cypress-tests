import { faker } from '@faker-js/faker'
import { buildUser } from '../../support/factories'
import Login from '../../pages/login'
import Home from '../../pages/home'
import AdminHome from '../../pages/admin_home'

describe('Login', () => {

  const loginPage = new Login()
  const homePage = new Home()
  const adminHomePage = new AdminHome()

  beforeEach(() => {
    cy.wrap(buildUser()).as('user')
    cy.wrap(buildUser(true)).as('admin')
    cy.get('@admin').then((adminUser) => {
      cy.createTestUser(adminUser)
    })
    cy.get('@user').then((user) => {
      cy.createTestUser(user)
    })
    loginPage.visit()
  })

  it('UI-01 - login successfully', function () {
    loginPage.login(this.user.email, this.user.password)
    cy.location('pathname').should('eq', '/home')
    homePage.getStoreName().should('contain.text', 'Serverest Store')
    homePage.getLogoutButton().should('be.visible')
  })

  it('UI-02 - do not login with invalid credentials', () => {
    loginPage.login(faker.internet.email(), faker.internet.password())
    loginPage.getErrorBadge()
      .should('be.visible')
      .and('contain.text', 'Email e/ou senha inválidos')
    cy.location('pathname').should('eq', '/login')
  })

  it('UI-03 - login admin successfully', function () {
    loginPage.login(this.admin.email, this.admin.password)
    cy.location('pathname').should('eq', '/admin/home')
    adminHomePage.getGreetingsMessage().invoke('prop', 'innerText').should('eq', `Bem Vindo ${this.admin.nome}`)
    adminHomePage.getInfoMessage().should('contain.text', 'Este é seu sistema para administrar seu ecommerce.')
    adminHomePage.getLogoutButton().should('be.visible')
  })
})
