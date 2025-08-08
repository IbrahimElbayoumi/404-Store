import ProductCard from './product-card';
import { Product } from '@/types';
import {
    Carousel,
    CarouselContent,
    CarouselItem,
    CarouselNext,
    CarouselPrevious,
  } from '@/components/ui/carousel';
import {
  getAllProducts,
  getAllCategories,
} from '@/lib/actions/product.actions';
import Image from 'next/image';
import Link from 'next/link';

const ProductMain = async ({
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
          <Link href='/'>
            <Image
              src='/images/games.png'
              alt="discord"
              height={354}
              width={1954}
              className='w-full h-full'
            />
          </Link>
{/* <a>
        <img className='w-full h-full' src="https://cdn.salla.sa/form-builder/AS498sCAsLxMPcLITqjhDOyMEalg92CmF1ID0SOa.png" alt="discord" />
      </a> */}      
      <div className='flex flex-row-reverse gap-3 items-center justify-between'>
        <h2 className='h2-bold my-4 text-end'>العاب</h2>
        <line className='w-full border-b-zinc-700 border-b-[1px] opacity-85'></line>
        <a href='http://localhost:3002/search?category=العاب' className='bg-slate-950   w-20 p-1  text-white text-center rounded-3xl text-xs border-[1px] border-blue-500 hover:bg-white hover:text-black hover:border-gray-700 transition-all duration-300'> عرض الكل </a>
      </div>
        
   
      {data.length > 0 ? (
        <Carousel className='w-full h-auto ' 
        opts={{
            loop: true,
            align: "start",
          }}>
            <CarouselContent>
          {limitedData.map((product: Product) => (
          
            
            <CarouselItem key={product.slug} className="basis-11/12 sm:basis-1/2 md:basis-1/3 lg:basis-1/4 ">
                <ProductCard key={product.slug} product={product} />
                </CarouselItem>
             
           
          ))}
          </CarouselContent>
          <CarouselPrevious className='bg-zinc-900 text-white hover:bg-blue-950 hover:text-white '/>
          <CarouselNext className='bg-zinc-900 text-white hover:bg-blue-950 hover:text-white '/>
        </Carousel>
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
          <Link href='/'>
            <Image
              src='/images/sub.png'
              alt="discord"
              height={357}
              width={1922}
              className='w-full h-full'
            />
          </Link>
    {/* <a>
        <img className='w-full h-full' src="https://cdn.salla.sa/form-builder/AS498sCAsLxMPcLITqjhDOyMEalg92CmF1ID0SOa.png" alt="discord" />
      </a> */}  
      <h2  className='h2-bold my-4 text-end'>اشتراكات</h2>
   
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

export default ProductMain;
