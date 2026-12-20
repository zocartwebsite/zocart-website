import { createClient } from '@/lib/supabase/client'
import { Coupon } from '@/types'
import { INITIAL_COUPONS } from '@/lib/mock-data'

export async function validateCoupon(code: string, cartTotal: number): Promise<{ valid: boolean; coupon?: Coupon; message: string }> {
  try {
    const supabase = createClient()
    const { data, error } = await supabase
      .from('coupons')
      .select('*')
      .eq('code', code.toUpperCase())
      .eq('is_active', true)
      .single()

    const coupon = (error || !data)
      ? INITIAL_COUPONS.find((c) => c.code.toUpperCase() === code.toUpperCase() && c.is_active)
      : (data as Coupon)

    if (!coupon) {
      return { valid: false, message: 'Invalid or expired coupon code.' }
    }

    if (cartTotal < coupon.min_order_value) {
      return {
        valid: false,
        message: `Minimum order value for ${coupon.code} is ₹${coupon.min_order_value.toLocaleString('en-IN')}.`,
      }
    }

    return { valid: true, coupon, message: 'Coupon applied successfully!' }
  } catch (err) {
    return { valid: false, message: 'Unable to validate coupon.' }
  }
}
