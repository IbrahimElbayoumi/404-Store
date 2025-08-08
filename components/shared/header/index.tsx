import Image from 'next/image';
import Link from 'next/link';
import { APP_NAME } from '@/lib/constants';
import Menu from './menu';
import CategoryDrawer from './category-drawer';
import Search from './search';

const Header = () => {
  return (
    <header className='w-full border-b'>
      <div className='wrapper flex-between'>
        <div className='flex-start w-80'>
          <CategoryDrawer />
          
          <div className='hidden md:block'>
          <Search />
        </div>
        </div>
        <Link href='/' className='flex-start ml-'>
            <Image
              src='/images/ligo-copy.png'
              alt={`${APP_NAME} logo`}
              height={48}
              width={48}
              priority={true}
            />
            <span className='hidden lg: font-bold text-2xl ml-'>
              {APP_NAME}
            </span>
          </Link>
        
        <Menu />
      </div>
    </header>
  );
};

export default Header;
