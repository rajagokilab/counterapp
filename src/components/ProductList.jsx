import React from 'react'
import { useDispatch } from 'react-redux'
import { addItem } from '../redux/cartSlice'

const products = [
  { id: 1, name: 'Apple', price: 1 },
  { id: 2, name: 'Banana', price: 2 },
]

export default function ProductList() {
  const dispatch = useDispatch()

  return (
    <div>
      <h2>Products</h2>
      {products.map(product => (
        <div key={product.id}>
          {product.name} - ${product.price}
          <button onClick={() => dispatch(addItem(product))}>Add to Cart</button>
        </div>
      ))}
    </div>
  )
}
