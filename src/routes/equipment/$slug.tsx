import { createFileRoute, notFound } from '@tanstack/react-router'
import { findProduct } from '../../data/products'
import { site } from '../../data/site'
import { ProductPage } from '../../components/ProductPage'

export const Route = createFileRoute('/equipment/$slug')({
  loader: ({ params }) => {
    const product = findProduct(params.slug)
    if (!product) throw notFound()
    return product
  },
  head: ({ loaderData }) =>
    loaderData
      ? {
          meta: [
            { title: `${loaderData.name} on rent | ${site.name}` },
            { name: 'description', content: loaderData.shortDescription },
            {
              property: 'og:title',
              content: `${loaderData.name} on rent | ${site.name}`,
            },
            {
              property: 'og:description',
              content: loaderData.shortDescription,
            },
            { property: 'og:image', content: loaderData.image },
          ],
        }
      : {},
  component: ProductRoute,
})

function ProductRoute() {
  const product = Route.useLoaderData()
  return <ProductPage key={product.slug} product={product} />
}
