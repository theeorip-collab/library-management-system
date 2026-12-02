import { calculateFine } from './fine-calculator'

describe('calculateFine', () => {
  const dueDate = new Date('2026-12-01T00:00:00')

  it('returns zero when a book is returned on time', () => {
    const returnDate = new Date('2026-12-01T00:00:00')

    expect(calculateFine(dueDate, returnDate, 5)).toBe(0)
  })

  it('calculates a fine when a book is returned late', () => {
    const returnDate = new Date('2026-12-04T00:00:00')

    expect(calculateFine(dueDate, returnDate, 5)).toBe(15)
  })
})