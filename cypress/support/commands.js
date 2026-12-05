Cypress.Commands.add('createTestUser', (user) => {
  cy.request({
    method: 'POST',
    url: `${Cypress.expose('api_url')}/usuarios`,
    headers: {
      'accept': 'application/json',
      'Content-Type': 'application/json',
    },
    body: user,
    failOnStatusCode: true,
  })
})

Cypress.Commands.add('getUser', (user_id) => {
  cy.request({
    method: 'GET',
    url: `${Cypress.expose('api_url')}/usuarios/${user_id}`,
    headers: {
      'accept': 'application/json',
    },
    failOnStatusCode: false,
  })
})

Cypress.Commands.add('logUser', (email, password) => {
  cy.request({
    method: 'POST',
    url: `${Cypress.expose('api_url')}/login/`,
    headers: {
      'accept': 'application/json',
      'Content-Type': 'application/json',
    },
    body: {
      'email': email,
      'password': password
    },
    failOnStatusCode: false
  })
})

Cypress.Commands.add('loginViaApi', (email, password, path = '/home') => {
  cy.logUser(email, password).then((response) => {
    expect(response.status).to.eq(200)
    cy.visit(path, {
      onBeforeLoad(win) {
        win.localStorage.setItem('serverest/userEmail', email)
        win.localStorage.setItem('serverest/userToken', response.body.authorization)
      },
    })
  })
})

Cypress.Commands.add('createProduct', (product, token) => {
  cy.request({
    method: 'POST',
    url: `${Cypress.expose('api_url')}/produtos`,
    headers: {
      'accept': 'application/json',
      'Content-Type': 'application/json',
      'Authorization': token,
    },
    body: product,
    failOnStatusCode: false,
  })
})

Cypress.Commands.add('deleteProduct', (product_id, token) => {
  cy.request({
    method: 'DELETE',
    url: `${Cypress.expose('api_url')}/produtos/${product_id}`,
    headers: {
      'accept': 'application/json',
      'Content-Type': 'application/json',
      'Authorization': token,
    },
    failOnStatusCode: false,
  })
})

Cypress.Commands.add('getProduct', (product_id) => {
  cy.request({
    method: 'GET',
    url: `${Cypress.expose('api_url')}/produtos/${product_id}`,
    headers: {
      'accept': 'application/json',
    },
    failOnStatusCode: false,
  })
})

Cypress.Commands.add('createCart', (produtos, token) => {
  cy.request({
    method: 'POST',
    url: `${Cypress.expose('api_url')}/carrinhos`,
    headers: {
      'accept': 'application/json',
      'Content-Type': 'application/json',
      'Authorization': token,
    },
    body: {
      'produtos': produtos
    },
    failOnStatusCode: false,
  })
})

Cypress.Commands.add('getCart', (cart_id) => {
  cy.request({
    method: 'GET',
    url: `${Cypress.expose('api_url')}/carrinhos/${cart_id}`,
    headers: {
      'accept': 'application/json',
    },
    failOnStatusCode: false,
  })
})

Cypress.Commands.add('completePurchase', (token) => {
  cy.request({
    method: 'DELETE',
    url: `${Cypress.expose('api_url')}/carrinhos/concluir-compra`,
    headers: {
      'accept': 'application/json',
      'Authorization': token,
    },
    failOnStatusCode: false,
  })
})

Cypress.Commands.add('cancelPurchase', (token) => {
  cy.request({
    method: 'DELETE',
    url: `${Cypress.expose('api_url')}/carrinhos/cancelar-compra`,
    headers: {
      'accept': 'application/json',
      'Authorization': token,
    },
    failOnStatusCode: false,
  })
})
