import { test, beforeEach } from 'node:test'
import assert from 'node:assert/strict'
import { useCartStore } from '../lib/store.js'

const nasi = { id: 1, name: 'Nasi Ayam', price: 20000 }
const teh = { id: 2, name: 'Es Teh', price: 5000 }

beforeEach(() => {
  useCartStore.getState().clearCart()
})

test('addItem adds a new product with qty 1', () => {
  useCartStore.getState().addItem(nasi)
  const { items } = useCartStore.getState()
  assert.equal(items.length, 1)
  assert.equal(items[0].qty, 1)
})

test('addItem merges quantity for an existing product', () => {
  const s = useCartStore.getState()
  s.addItem(nasi)
  s.addItem(nasi)
  s.addItem(teh)
  const state = useCartStore.getState()
  assert.equal(state.items.length, 2)
  assert.equal(state.getCount(), 3)
  assert.equal(state.getTotal(), 45000)
})

test('updateQty ignores values below 1 and removeItem drops the line', () => {
  const s = useCartStore.getState()
  s.addItem(nasi)
  s.updateQty(1, 0)
  assert.equal(useCartStore.getState().items[0].qty, 1)
  s.updateQty(1, 4)
  assert.equal(useCartStore.getState().getTotal(), 80000)
  s.removeItem(1)
  assert.equal(useCartStore.getState().items.length, 0)
  assert.equal(useCartStore.getState().getTotal(), 0)
})
