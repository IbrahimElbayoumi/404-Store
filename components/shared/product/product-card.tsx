import Link from 'next/link';
import Image from 'next/image';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import ProductPrice from './product-price';
import { Product } from '@/types';
import Rating from './rating';
import AddToCartOut from '@/components/shared/product/add-to-cart-out';
import { getMyCart } from '@/lib/actions/cart.actions';

const ProductCard = async ({ product }: { product: Product }) => {
  const cart = await getMyCart();

  return (
    /*
    <Card className='w-full max-w-sm'>
      <CardHeader className='p-0 items-center'>
        <Link href={`/product/${product.slug}`}>
          <Image
            src={product.images[0]}
            alt={product.name}
            height={300}
            width={300}
            priority={true}
          />
        </Link>
      </CardHeader>
      <CardContent className='p-4 grid gap-4'>
        <div className='text-xs'>{product.brand}</div>
        <Link href={`/product/${product.slug}`}>
          <h2 className='text-sm font-medium'>{product.name}</h2>
        </Link>
        <div className='flex-between gap-4'>
          <Rating value={Number(product.rating)} />
          {product.stock > 0 ? (
            <ProductPrice value={Number(product.price)} />
          ) : (
            <p className='text-destructive'>Out Of Stock</p>
          )}
        </div>
      </CardContent>
    </Card>
    */
    <div className="relative m- w-full max-w-xs overflow-hidden rounded-lg bg-white shadow-md">
    <a href="#">
    <Link href={`/product/${product.slug}`}>
          <Image
            src={product.images[0]}
            alt={product.name}
            height={300}
            width={300}
          />
        </Link>    </a>
    <span className="absolute top-0 left-0 w-28 translate-y-4 -translate-x-6 -rotate-45 bg-black text-center text-sm text-white">Sale</span>
    <div className="mt-4 px-5 pb-5">
      <a href="#">
        <h5 className="text-sm text-end font-semibold tracking-tight text-slate-900">{product.name}</h5>
      </a>
      <div className="mt-2.5 mb-5 flex justify-end items-end">
        {/* <span className="mr-2 rounded bg-yellow-200 px-2.5 py-0.5 text-xs font-semibold">5.0</span> */}   
        <Rating value={Number(product.rating)} />
        

      </div>
      <div className="flex flex-row-reverse items-center justify-between text-end">
        <p>
        {product.stock > 0 ? (
            <ProductPrice value={Number(product.price)} />
          ) : (
            <p className='text-destructive'>نفذت الكمية</p>
          )}
          <span className="text-sm text-slate-900 line-through ">$299</span>
        </p>
        {product.stock > 0 && (
                  <div className='flex-center'>
                    <AddToCartOut
                      cart={cart}
                      item={{
                        productId: product.id,
                        name: product.name,
                        slug: product.slug,
                        price: product.price,
                        qty: 1,
                        image: product.images![0],
                      }}
                    />
                  </div>
                )}
                {/* 
        <a href="#" className="flex items-center rounded-md bg-slate-900 px-5 py-2.5 text-center text-sm font-medium text-white hover:bg-gray-700 focus:outline-none focus:ring-4 focus:ring-blue-300">
          <svg xmlns="http://www.w3.org/2000/svg" className="mr-2 h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
            <path stroke-linecap="round" stroke-linejoin="round" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
          </svg>
          Add to cart</a>
        */}
      </div>
    </div>
  </div>
  
  );
};

export default ProductCard;
