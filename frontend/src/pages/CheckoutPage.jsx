import { useMemo, useState } from 'react';
import { money } from '../utils/money';
import { api } from '../lib/api';

export default function CheckoutPage({ shop }) {
  const [form, setForm] = useState({ name:'', email:'', phone:'', line1:'', line2:'', city:'', state:'', pincode:'' });
  const [paymentMethod, setPaymentMethod] = useState('online');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(null);

  const subtotal = useMemo(() => shop.cart.reduce((s,p) => s + Number(p.price) * (p.qty || 1), 0), [shop.cart]);
  const shipping = subtotal >= 1999 ? 0 : 99;
  const total = subtotal + shipping;
  const change = e => setForm({...form, [e.target.name]: e.target.value});

  const placeOrder = async e => {
    e.preventDefault();
    setLoading(true); setError('');
    try {
      const data = await api('/orders', {
        method:'POST',
        body: JSON.stringify({
          paymentMethod,
          items: shop.cart.map(p => ({ productId:p._id || p.id, qty:p.qty || 1, size:p.size, color:p.color })),
          customer:{ name:form.name, email:form.email, phone:form.phone },
          shippingAddress:{ name:form.name, phone:form.phone, line1:form.line1, line2:form.line2, city:form.city, state:form.state, pincode:form.pincode, country:'India' }
        })
      });
      shop.clearCart();
      if(paymentMethod === 'cod') {
        setSuccess(data.order);
      } else {
        window.location.href = data.payment.paymentLink;
      }
    } catch(err) { setError(err.message || 'Unable to place order'); }
    finally { setLoading(false); }
  };

  if(success) return <main className="checkout-page"><div className="checkout-wrap"><div className="checkout-card" style={{textAlign:'center',padding:'48px'}}><span className="section-kicker">ORDER CONFIRMED</span><h1>Thank you for your order.</h1><p>Your Cash on Delivery order <strong>{success.orderNumber}</strong> has been placed successfully.</p><p>Confirmation details have been sent to <strong>{form.email}</strong>.</p><button className="primary-pay" onClick={() => window.location.href='/'}>Continue Shopping</button></div></div></main>;

  return <main className="checkout-page"><div className="checkout-wrap"><div><span className="section-kicker">SECURE CHECKOUT</span><h1>Complete your order</h1><form className="checkout-form" onSubmit={placeOrder}>
    <div className="checkout-card"><h3>Contact details</h3><div className="form-grid"><input name="name" required placeholder="Full name" value={form.name} onChange={change}/><input name="email" required type="email" placeholder="Email address" value={form.email} onChange={change}/><input name="phone" required placeholder="Phone number" value={form.phone} onChange={change}/></div></div>
    <div className="checkout-card"><h3>Delivery address</h3><div className="form-grid"><input className="full" name="line1" required placeholder="Address" value={form.line1} onChange={change}/><input name="line2" placeholder="Apartment / landmark" value={form.line2} onChange={change}/><input name="city" required placeholder="City" value={form.city} onChange={change}/><input name="state" required placeholder="State" value={form.state} onChange={change}/><input name="pincode" required placeholder="Pincode" value={form.pincode} onChange={change}/></div></div>
    <div className="checkout-card"><h3>Payment method</h3><div className="payment-options"><label><input type="radio" name="paymentMethod" value="online" checked={paymentMethod==='online'} onChange={e=>setPaymentMethod(e.target.value)}/> <span><strong>Online Payment</strong><small>UPI, Cards, Netbanking & more via Juspay</small></span></label><label><input type="radio" name="paymentMethod" value="cod" checked={paymentMethod==='cod'} onChange={e=>setPaymentMethod(e.target.value)}/> <span><strong>Cash on Delivery</strong><small>Pay when your order is delivered</small></span></label></div></div>
    {error && <div className="form-error">{error}</div>}
    <button className="primary-pay" disabled={loading || !shop.cart.length}>{loading ? 'Processing…' : paymentMethod==='cod' ? `Place COD Order · ${money(total)}` : `Pay ${money(total)} securely`}</button>
    <p className="secure-note">{paymentMethod==='cod' ? 'Your order will be confirmed immediately and a confirmation email will be sent.' : 'You’ll be redirected to Juspay HyperCheckout for UPI, cards, netbanking and other enabled methods.'}</p>
  </form></div><aside className="checkout-summary"><h3>Order summary</h3>{shop.cart.map((p,i)=><div className="summary-item" key={i}><img src={p.image}/><span>{p.title} × {p.qty||1}</span><b>{money(Number(p.price)*(p.qty||1))}</b></div>)}<div className="summary-row"><span>Subtotal</span><b>{money(subtotal)}</b></div><div className="summary-row"><span>Shipping</span><b>{shipping?'₹99':'Free'}</b></div><div className="summary-total"><span>Total</span><strong>{money(total)}</strong></div></aside></div></main>;
}
