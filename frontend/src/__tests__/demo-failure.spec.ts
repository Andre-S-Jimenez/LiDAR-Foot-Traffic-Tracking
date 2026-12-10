import { it, expect } from 'vitest'

it('deliberate failure to demo the CI gate', () => {
  expect(1 + 1).toBe(3)
})
