import Icon from './Icon'
import { money } from '../utils/money'

const fallback='/assets/images/no-image.jpg'

export default function CartDrawer({cart,total,removeCart,moveToWishlist,close}){
  return <div className="drawer-backdrop" onClick={close}>
    <aside className="cart-panel" onClick={e=>e.stopPropagation()}>
      <div className="cart-head">
        <h2>Your Cart</h2>
        <button onClick={close} aria-label="Close cart"><Icon name="close"/></button>
      </div>

      <div className="cart-items">
        {cart.length===0 ? <p>Your cart is empty.</p> : cart.map((p,i)=><div className="cart-item" key={`${p.id}-${i}`}>
          <img src={p.image} onError={e=>e.currentTarget.src=fallback} alt={p.title}/>
          <div className="cart-item-info">
            <h4>{p.title}</h4>
            <span>{money(p.price)} · Qty {p.qty||1}</span>
            <button className="move-wishlist-btn" onClick={()=>moveToWishlist?.(p,i)}>
              Move to Wishlist
            </button>
          </div>
          <button className="cart-delete-btn" onClick={()=>removeCart(i)} aria-label={`Delete ${p.title}`}>×</button>
        </div>)}
      </div>

      <div className="cart-total"><span>Total</span><strong>{money(total)}</strong></div>
      <button className="checkout-btn" disabled={!cart.length} onClick={()=>{close();window.location.href='/checkout'}}>Checkout Securely</button>
    </aside>
  </div>
}
