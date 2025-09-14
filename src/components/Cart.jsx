import React from 'react'
import { useSelector } from 'react-redux'
import CartItem from './CartItem'

export default function Cart() {
  const items = useSelector(state => state.cart.items)
  const total = items.reduce((sum, i) => sum + i.price * i.quantity, 0)

  return (
    <div>
      <h2>Cart</h2>
      {items.length === 0 && <p>Cart is empty</p>}
      {items.map(item => (
        <CartItem key={item.id} item={item} />
      ))}
      <h3>Total: ${total}</h3>
    </div>
  )
}
