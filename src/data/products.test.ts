import { describe, expect, it } from 'vitest'
import products, { categories, findProduct, productsIn } from './products'

describe('equipment catalogue', () => {
  it('looks up exact slugs', () => {
    for (const product of products)
      expect(findProduct(product.slug)).toBe(product)
  })

  it.each(['missing', 'Column-Box', 'column-box/', ''])(
    'rejects unknown slug %s',
    (slug) => expect(findProduct(slug)).toBeUndefined(),
  )

  it('has unique slugs and codes, and every item belongs to a category', () => {
    expect(new Set(products.map((p) => p.slug)).size).toBe(products.length)
    expect(new Set(products.map((p) => p.code)).size).toBe(products.length)
    const total = categories.reduce(
      (sum, category) => sum + productsIn(category.id).length,
      0,
    )
    expect(total).toBe(products.length)
  })
})
