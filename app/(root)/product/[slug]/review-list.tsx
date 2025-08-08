'use client';

import { useEffect } from 'react';
import { Review } from '@/types';
import Link from 'next/link';
import { useState } from 'react';
import ReviewForm from './review-form';
import { getReviews } from '@/lib/actions/review.actions';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Calendar, User } from 'lucide-react';
import { formatDateTime } from '@/lib/utils';
import Rating from '@/components/shared/product/rating';

const ReviewList = ({
  userId,
  productId,
  productSlug,
}: {
  userId: string;
  productId: string;
  productSlug: string;
}) => {
  const [reviews, setReviews] = useState<Review[]>([]);

  useEffect(() => {
    const loadReviews = async () => {
      const res = await getReviews({ productId });
      setReviews(res.data);
    };

    loadReviews();
  }, [productId]);

  // Reload reviews after created or updated
  const reload = async () => {
    const res = await getReviews({ productId });
    setReviews([...res.data]);
  };

  return (
    <div className='space-y-4 justify-items-end text-right'>
      {reviews.length === 0 && <div>لا يوجد تقييمات بعد</div>}
      {userId ? (
        <div>
        <ReviewForm
          userId={userId}
          productId={productId}
          onReviewSubmitted={reload}
        />
        </div>

      ) : (
        <div>
          Please
          <Link
            className='text-blue-700 px-2'
            href={`/sign-in?callbackUrl=/product/${productSlug}`}
          >
            sign in
          </Link>
          to write a review
        </div>
      )}
      <div className='flex flex-row gap-3'>
        {reviews.map((review) => (
          <Card className='flex flex-col justify-end items-end' key={review.id}>
            <CardHeader className='justify-end text-end items-end justify-items-end'>
              <div className='flex-between justify-end text-end items-end justify-items-end'>
                <CardTitle className='items-end justify-end justify-items-center'>{review.title}</CardTitle>
              </div>
              <CardDescription className='text-right'>{review.description}</CardDescription>
            </CardHeader>
            <CardContent>
              <div className='flex flex-row-reverse gap-2  text-sm text-muted-foreground'>
                <Rating value={review.rating} />
                <div className='flex items-center'>
                  <User className='mr-1 h-3 w-3' />
                  {review.user ? review.user.name : 'User'}
                </div>
                <div className='flex items-center'>
                  <Calendar className='mr-1 h-3 w-3' />
                  {formatDateTime(review.createdAt).dateTime}
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default ReviewList;
