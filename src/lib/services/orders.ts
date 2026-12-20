import { createClient } from '@/lib/supabase/client'
import { Order, OrderStatus } from '@/types'
import { INITIAL_ORDERS } from '@/lib/mock-data'

export async function getOrders(): Promise<Order[]> {
  try {
    const supabase = createClient()
    const { data, error } = await supabase
      .from('orders')
      .select('*, items:order_items(*)')
      .order('created_at', { ascending: false })

    if (error || !data || data.length === 0) {
      return INITIAL_ORDERS
    }

    return data as Order[]
  } catch (err) {
    return INITIAL_ORDERS
  }
}

export async function getOrderById(id: string): Promise<Order | null> {
  try {
    const supabase = createClient()
    const { data, error } = await supabase
      .from('orders')
      .select('*, items:order_items(*)')
      .or(`id.eq.${id},order_number.eq.${id}`)
      .single()

    if (error || !data) {
      const mock = INITIAL_ORDERS.find((o) => o.id === id || o.order_number === id)
      return mock || null
    }

    return data as Order
  } catch (err) {
    const mock = INITIAL_ORDERS.find((o) => o.id === id || o.order_number === id)
    return mock || null
  }
}

export async function createOrder(orderData: Partial<Order>): Promise<{ data: Order | null; error: Error | null }> {
  try {
    const supabase = createClient()
    const orderNumber = `ZOC-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`
    
    const newOrder: Order = {
      id: `ord-${Date.now()}`,
      order_number: orderNumber,
      customer_name: orderData.customer_name || 'Customer',
      customer_email: orderData.customer_email || 'customer@example.com',
      customer_phone: orderData.customer_phone || '',
      shipping_address: orderData.shipping_address!,
      subtotal: orderData.subtotal || 0,
      discount_amount: orderData.discount_amount || 0,
      shipping_fee: orderData.shipping_fee || 0,
      total_amount: orderData.total_amount || 0,
      status: 'pending',
      payment_status: orderData.payment_method === 'cod' ? 'pending' : 'paid',
      payment_method: orderData.payment_method || 'razorpay',
      razorpay_payment_id: orderData.razorpay_payment_id,
      tracking_number: `SR${Math.floor(10000000 + Math.random() * 90000000)}IN`,
      created_at: new Date().toISOString(),
      items: orderData.items || [],
    }

    const { data, error } = await supabase.from('orders').insert([newOrder]).select().single()

    if (error) {
      INITIAL_ORDERS.unshift(newOrder)
      return { data: newOrder, error: null }
    }

    return { data: data as Order, error: null }
  } catch (err: unknown) {
    return { data: null, error: err instanceof Error ? err : new Error(String(err)) }
  }
}

export async function updateOrderStatus(orderId: string, status: OrderStatus): Promise<{ success: boolean; error: Error | null }> {
  try {
    const supabase = createClient()
    const { error } = await supabase
      .from('orders')
      .update({ status, updated_at: new Date().toISOString() })
      .eq('id', orderId)

    if (error) {
      const ord = INITIAL_ORDERS.find((o) => o.id === orderId)
      if (ord) {
        ord.status = status
        return { success: true, error: null }
      }
    }

    return { success: !error, error: error ? new Error(error.message) : null }
  } catch (err: unknown) {
    return { success: false, error: err instanceof Error ? err : new Error(String(err)) }
  }
}
