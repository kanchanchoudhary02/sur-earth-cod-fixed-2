import { useEffect, useState } from 'react'

export default function useShopState(){
  const [cart,setCart]=useState(()=>JSON.parse(localStorage.getItem('se-cart')||'[]'))
  const [wishlist,setWishlist]=useState(()=>JSON.parse(localStorage.getItem('se-wishlist')||'[]'))

  useEffect(()=>localStorage.setItem('se-cart',JSON.stringify(cart)),[cart])
  useEffect(()=>localStorage.setItem('se-wishlist',JSON.stringify(wishlist)),[wishlist])

  const addToCart=product=>setCart(items=>{const i=items.findIndex(x=>x.id===product.id); if(i>=0){const next=[...items]; next[i]={...next[i],qty:(next[i].qty||1)+1}; return next} return [...items,{...product,qty:1}]})
  const removeCart=index=>setCart(items=>items.filter((_,i)=>i!==index))
  const clearCart=()=>setCart([])

  const toggleWish=product=>setWishlist(items=>
    items.some(x=>x.id===product.id)
      ? items.filter(x=>x.id!==product.id)
      : [...items,product]
  )

  const moveToWishlist=(product,index)=>{
    setWishlist(items=>items.some(x=>x.id===product.id)?items:[...items,product])
    setCart(items=>items.filter((_,i)=>i!==index))
  }

  return {
    cart,
    wishlist,
    addToCart,
    removeCart,
    toggleWish,
    moveToWishlist,
    cartTotal:cart.reduce((sum,p)=>sum+Number(p.price)*(p.qty||1),0),
    clearCart
  }
}
