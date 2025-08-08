'use client';

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';
import { Product } from '@/types';
import Autoplay from 'embla-carousel-autoplay';
import Link from 'next/link';
import Image from 'next/image';

const ProductSwiper = () => {
  return (
    <Carousel
    
      className='w-full mb-12 '
      opts={{
        loop: true,
        
      }}
      plugins={[
        Autoplay({
          delay: 10000,
          stopOnInteraction: true,
          stopOnMouseEnter: true,
          
        }),
      ]}
    >
      <CarouselContent>
          <CarouselItem >
            <Link href={`/`}>
              <div className='relative mx-auto'>
                <Image
                  src='/images/welcome.png'
                  alt='welcome'
                  height='0'
                  width='0'
                  sizes='50vw'
                  className='w-full h-auto rounded-3xl'
                />
              </div>
            </Link>
          </CarouselItem>
          <CarouselItem >
            <Link href={`/`}>
              <div className='relative mx-auto'>
                <Image
                  src='/images/join-us.png'
                  alt='join-us'
                  height='0'
                  width='0'
                  sizes='90vw'
                  className='w-full h-auto rounded-3xl'
                />
              </div>
            </Link>
          </CarouselItem>
          <CarouselItem >
            <Link href={`/`}>
              <div className='relative mx-auto'>
                <Image
                  src='/images/payments.png'
                  alt='payments'
                  height='0'
                  width='0'
                  sizes='90vw'
                  className='w-full h-auto rounded-3xl'
                />
              </div>
            </Link>
          </CarouselItem>
      </CarouselContent>
      <CarouselPrevious />
      <CarouselNext />
    </Carousel>
  );
};

export default ProductSwiper;
