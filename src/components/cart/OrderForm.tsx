'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useCart } from '@/context/CartContext';
import { useRouter } from 'next/navigation';
import api from '@/lib/api';
import Input from '@/components/ui/Input';
import Button from '@/components/ui/Button';
import toast from 'react-hot-toast';
import { useState } from 'react';

const orderSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Please enter a valid email address'),
  phone: z.string().min(10, 'Please enter a valid phone number').regex(
    /^\+?[\d\s()-]{10,}$/,
    'Please enter a valid phone number'
  ),
  address: z.string().min(5, 'Address must be at least 5 characters'),
});

type OrderFormData = z.infer<typeof orderSchema>;

export default function OrderForm() {
  const { items, itemsByShop, coupon, clearCart } = useCart();
  const router = useRouter();
  const [submitting, setSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isValid },
  } = useForm<OrderFormData>({
    resolver: zodResolver(orderSchema),
    mode: 'onChange',
  });

  const onSubmit = async (data: OrderFormData) => {
    if (items.length === 0) return;

    try {
      setSubmitting(true);

      // Create one order per shop
      const shopEntries = Array.from(itemsByShop.entries());
      const totalShops = shopEntries.length;

      // Calculate how discount distributes across shops proportionally
      const discountRatio = coupon ? coupon.discountPercent / 100 : 0;

      const orderPromises = shopEntries.map(([shopId, shopItems]) => {
        const shopSubtotal = shopItems.reduce(
          (sum, item) => sum + item.product.price * item.quantity,
          0
        );
        const shopTotal = coupon
          ? shopSubtotal * (1 - discountRatio)
          : shopSubtotal;

        return api.post('/orders', {
          customerName: data.name,
          email: data.email,
          phone: data.phone,
          address: data.address,
          shopId,
          items: shopItems.map((item) => ({
            productId: item.product.id,
            quantity: item.quantity,
          })),
          couponCode: coupon?.code,
          totalPrice: Math.max(0, shopTotal),
        });
      });

      await Promise.all(orderPromises);

      const shopWord = totalShops === 1 ? 'order' : 'orders';
      toast.success(`${totalShops} ${shopWord} placed successfully!`);
      clearCart();
      router.push('/history');
    } catch {
      toast.error('Failed to place order. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="bg-white rounded-xl border border-gray-200 p-6">
      <h2 className="text-lg font-bold text-gray-900 mb-6">Customer Details</h2>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <Input
          label="Name"
          placeholder="John Doe"
          error={errors.name?.message}
          {...register('name')}
        />
        <Input
          label="Email"
          type="email"
          placeholder="john@example.com"
          error={errors.email?.message}
          {...register('email')}
        />
        <Input
          label="Phone"
          type="tel"
          placeholder="+380XXXXXXXXX"
          error={errors.phone?.message}
          {...register('phone')}
        />
        <Input
          label="Delivery Address"
          placeholder="123 Main St, City"
          error={errors.address?.message}
          {...register('address')}
        />
        <Button
          type="submit"
          size="lg"
          className="w-full"
          loading={submitting}
          disabled={!isValid || items.length === 0}
        >
          {itemsByShop.size > 1
            ? `Place ${itemsByShop.size} Orders`
            : 'Place Order'}
        </Button>
      </form>
    </div>
  );
}
