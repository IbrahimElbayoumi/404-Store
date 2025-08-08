import ProductCard from './product-card';
import { Product } from '@/types';
import {
  getAllProducts,
  getAllCategories,
} from '@/lib/actions/product.actions';
import Image from 'next/image';
import Link from 'next/link';

const ProductList = async ({
  data,
  title,
  limit,
}: {
  data: Product[];
  title?: string;
  limit?: number;
}) => {
  const limitedData = limit ? data.slice(0, limit) : data;
  
  return (
  <div>  
    <div className='my-10'>
      
      {/*<Link href='/' className='flex-start ml-4'>
            <Image
              src='/images/discord.png'
              alt="discord"
              height={48}
              width={48}
              priority={true}
            />
          </Link> */}
      <a>
        <img className='w-full h-full' src="https://cdn.salla.sa/form-builder/AS498sCAsLxMPcLITqjhDOyMEalg92CmF1ID0SOa.png" alt="discord" />
      </a>
      <h2 className='h2-bold my-4 text-end'>ديسكورد</h2>
   
      {data.length > 0 ? (
        <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4'>
          {limitedData.map((product: Product) => (
            <ProductCard key={product.slug} product={product} />
          ))}
        </div>
      ) : (
        <div>
          <p>No products found</p>
        </div>
      )}
    </div>


    <div className='my-10'>
      {/*<Link href='/' className='flex-start ml-4'>
            <Image
              src='/images/discord.png'
              alt="discord"
              height={48}
              width={48}
              priority={true}
            />
          </Link> */}
      <a>
        <img className='w-full h-full' src="https://cdn.salla.sa/form-builder/AS498sCAsLxMPcLITqjhDOyMEalg92CmF1ID0SOa.png" alt="discord" />
      </a>
      <h2  className='h2-bold my-4 text-end'>ديسكورد</h2>
   
      {data.length > 0 ? (
        <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4'>
          {limitedData.map((product: Product) => (
            <ProductCard key={product.slug} product={product} />
          ))}
        </div>
      ) : (
        <div>
          <p>No products found</p>
        </div>
      )}
    </div>
  </div>
    

    
  );
};

export default ProductList;
