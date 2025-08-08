import ProductList from '@/components/shared/product/product-list';
import ProductMain from '@/components/shared/product/product-main'
import {
  getLatestProducts,
  getFeaturedProducts,
} from '@/lib/actions/product.actions';
import ProductCarousel from '@/components/shared/product/product-carousel';
import ViewAllProductsButton from '@/components/view-all-products-button';
import ProductSwiper from '@/components/swiper';
import IconBoxes from '@/components/icon-boxes';
import DealCountdown from '@/components/deal-countdown';

const Homepage = async (props: {
  searchParams: Promise<{
    page: string;
    query: string;
    category: string;
  }>;
})  => {
  const latestProducts = await getLatestProducts();
  const featuredProducts = await getFeaturedProducts();

  return (
    <>
     {/* {featuredProducts.length > 0 && (
        <ProductCarousel data={featuredProducts} />
      )} */} 
      <ProductSwiper/>
      <ProductMain data={latestProducts} title='Newest Arrivals' limit={6} />
      <ViewAllProductsButton />
      <DealCountdown />
      <IconBoxes />
    </>
  );
};

export default Homepage;
