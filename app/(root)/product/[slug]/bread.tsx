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

const Crump = async (props: {
  }) => {
  
  

  return (
    <>
      <section>
        {/* breadcrumb */}
        <div className='w-full h- flex flex-wrap justify-end p-5 bg-white bg-opacity-5 border-2 border-second rounded-md'>
            <nav aria-label="Breadcrumb">
              <ol className="flex flex-wrap-reverse justify-end items-center gap-1 md:text-sm po:text-xs text-gray-700">
              

                <li>
                  <a href="#" className="block transition-colors hover:text-gray-900"> البولبول </a>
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
                  <a href="#" className="block transition-colors hover:text-gray-900"> مسلسلات اجنبي </a>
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
                  <a href="#" className="block transition-colors hover:text-gray-900"> الرئيسية </a>
                </li>

                
              </ol>
            </nav>
        </div>
      </section>
    </>
  );
};

export default Crump;
