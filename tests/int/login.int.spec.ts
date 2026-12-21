import config from '@payload-config'
import { getPayload, type Payload } from 'payload'
import { afterAll, beforeAll, describe, expect, it } from 'vitest'

let payload: Payload
const owner = { email: 'lock-test@example.test', password: 'a-long-test-password-only' }

const login = (password: string) =>
  payload.login({ collection: 'users', data: { email: owner.email, password } })
const removeOwner = () => payload.delete({ collection: 'users', where: { email: { equals: owner.email } } })

describe('Studio login', () => {
  beforeAll(async () => {
    payload = await getPayload({ config: await config })
    await removeOwner()
    await payload.create({ collection: 'users', data: owner })
  })

  afterAll(removeOwner)

  it('refuses a password shorter than 14 characters', async () => {
    await expect(
      payload.create({
        collection: 'users',
        data: { email: 'short@example.test', password: 'short-pass-13' },
      }),
    ).rejects.toThrow()
  })

  it('locks the account after 5 wrong tries, even for the right password', async () => {
    for (let i = 0; i < 5; i++) await expect(login('wrong-password-attempt')).rejects.toThrow()
    await expect(login(owner.password)).rejects.toThrow(/locked/i)
  })
})
