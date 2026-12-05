import { faker } from '@faker-js/faker'

export const buildUser = (admin = false) => ({
  nome: faker.person.fullName(),
  email: faker.internet.email(),
  password: faker.internet.password(),
  administrador: String(admin),
})

export const buildProduct = () => ({
  nome: `${faker.commerce.productName()}-${Date.now()}`,
  preco: faker.number.int({ min: 10, max: 999 }),
  descricao: faker.commerce.productDescription(),
  quantidade: faker.number.int({ min: 10, max: 100 }),
})
