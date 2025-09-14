import React from 'react'
import { useDispatch } from 'react-redux'
import { removeItem, updateQuantity } from '../redux/cartSlice'

export default function CartItem({ item }) {
  const dispatch = useDispatch()

  return (
    <div>
      {item.name} - ${item.price} x 
      <input
        type="number"
        min="1"
        value={item.quantity}
        onChange={(e) => dispatch(updateQuantity({ id: item.id, quantity: Number(e.target.value) }))}
      />
      <button onClick={() => dispatch(removeItem(item.id))}>Remove</button>
    </div>
  )
}
