import Grid from 'components/grid';
import { GridTileImage } from 'components/grid/tile';
import { Product } from 'lib/marello/types';
import Link from 'next/link';

export default function ProductGridItems({ products }: { products: Product[] }) {
  return (
    <>
      {products.map((product) => (
        <Grid.Item key={product.id} className="animate-fadeIn">
          <Link className="relative inline-block h-full w-full" href={`/product/${product.id}`}>
            <GridTileImage
              alt={product?.attributes?.denormalizedDefaultName}
              label={{
                title: product?.attributes?.denormalizedDefaultName,
                amount: '10',
                currencyCode: 'EUR'
              }}
              src={product?.imagePath ? process.env.MARELLO_STORE_DOMAIN + product?.imagePath : ''}
              fill
              sizes="(min-width: 768px) 33vw, (min-width: 640px) 50vw, 100vw"
            />
          </Link>
        </Grid.Item>
      ))}
    </>
  );
}
