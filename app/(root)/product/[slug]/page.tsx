import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { getProductBySlug } from '@/lib/actions/product.actions';
import { notFound } from 'next/navigation';
import ProductPrice from '@/components/shared/product/product-price';
import ProductImages from '@/components/shared/product/product-images';
import AddToCart from '@/components/shared/product/add-to-cart';
import { getMyCart } from '@/lib/actions/cart.actions';
import ReviewList from './review-list';
import { auth } from '@/auth';
import Rating from '@/components/shared/product/rating';
import Crump from './bread'
import Image from 'next/image';
import getFilterUrl from '@/app/(root)/search/page'

const ProductDetailsPage = async (props: {
  params: Promise<{ slug: string }>;
}) => {
  const { slug } = await props.params;

  const product = await getProductBySlug(slug);
  if (!product) notFound();

  const session = await auth();
  const userId = session?.user?.id;

  const cart = await getMyCart();

  return (
    
    <>
      <section >
        <div className='flex flex-col gap-16'>
        {/* breadcrumb */}
        <div className='w-full h- flex flex-wrap justify-end p-5 bg-white bg-opacity-5 border-2 border-second rounded-md'>
            <nav aria-label="Breadcrumb">
              <ol className="flex flex-wrap-reverse justify-end items-center gap-1 md:text-sm po:text-xs text-gray-700">
              

                <li>
                  <a href="" className="block transition-colors hover:text-gray-900"> {product.name} </a>
                </li>

                <li className="rotate-180">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="size-4"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                  >
                    <path
                      fill-rule="evenodd"
                      d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z"
                      clip-rule="evenodd"
                    />
                  </svg>
                </li>
                

                <li>
                  <a href={`/search?category=${product.category}`} className="block transition-colors hover:text-gray-900"> {product.category}</a>
                </li>

                <li className="rotate-180">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="size-4"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                  >
                    <path
                      fill-rule="evenodd"
                      d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z"
                      clip-rule="evenodd"
                    />
                  </svg>
                </li>

                <li>
                  <a href="/" className="block transition-colors hover:text-gray-900"> الرئيسية </a>
                </li>

                
              </ol>
            </nav>
        </div>

        <div className='flex flex-row-reverse w-full justify-between'>
            {/* Images Column */}
            <Image
            src={product.images[0]}
            alt={product.name}
            height={500}
            width={500}
            priority={true}
            className='w-[500px] h-[500px]'
          />
          {/* Details Column */}
          <div className='flex flex-col w-7/12 p-5'>
            <div className='flex flex-col gap-6 justify-end items-end justify-items-end'>
              <p>
                {product.brand} {product.category}
              </p>
              <h1 className='h3-bold'>{product.name}</h1>
              <Rating value={Number(product.rating)} />
              <p>({product.numReviews}) عدد التقييمات</p>
              <div className='flex flex-col sm:flex-row sm:items-center gap-3'>
                <ProductPrice
                  value={Number(product.price)}
                  className='w-24 rounded-full bg-green-100 text-green-700 px-5 py-2'
                />
              </div>
            </div>
            <div className='mt-10 text-end'>
              <p className='font-semibold'>الوصف</p>
              <p>{product.description}</p>
            </div>
          </div>
          {/* Action Column */}
          <div>
            <Card>
              <CardContent className='p-4'>
                <div className='mb-2 flex flex-row-reverse justify-between'>
                  <div>السعر</div>
                  <div>
                    <ProductPrice value={Number(product.price)} />
                  </div>
                </div>
                <div className='mb-2 flex flex-row-reverse justify-between'>
                  <div>الحالة</div>
                  {product.stock > 0 ? (
                    <Badge variant='outline'>متوفر</Badge>
                  ) : (
                    <Badge variant='destructive'>نفذت الكمية</Badge>
                  )}
                </div>
                {product.stock > 0 && (
                  <div className='flex-center'>
                    <AddToCart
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
              </CardContent>
            </Card>
          </div>
        </div>
        </div>
      </section>
      <section className='mt-10 w-full items-end justify-end'>
        <h2 className='h2-bold mb-5 text-end'>تقييم العملاء</h2>
        <ReviewList
          userId={userId || ''}
          productId={product.id}
          productSlug={product.slug}
        />
      </section>
    </>
  
  );
};

export default ProductDetailsPage;
