import { buildUser } from '../../support/factories'

describe('/usuarios', () => {

  beforeEach(() => {
    cy.wrap(buildUser()).as('user')
  })

  it('API-01 - user created successfully', () => {
    cy.get('@user').then((createdUser) => {
      cy.createTestUser(createdUser).then((response) => {
        expect(response.status).to.eq(201)
        expect(response.body).to.have.property('_id').to.not.be.empty
        expect(response.body).to.have.property('message').and.to.eq('Cadastro realizado com sucesso')
        cy.wrap(response.body._id).as('userId')
        cy.get('@userId').then((userId) => {
          cy.getUser(userId).then((userResponse) => {
            expect(userResponse.status).to.eq(200)
            expect(userResponse.body).to.have.property('nome').and.to.eq(createdUser.nome)
            expect(userResponse.body).to.have.property('email').and.to.eq(createdUser.email)
            expect(userResponse.body).to.have.property('password').and.to.eq(createdUser.password)
            expect(userResponse.body).to.have.property('administrador').and.to.eq(createdUser.administrador)
            expect(userResponse.body).to.have.property('_id').and.to.eq(userId)
          })
        })
      })
    })
  })
})