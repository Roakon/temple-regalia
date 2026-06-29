"use client";

import { useState, useMemo } from "react";
import { Logo } from "@/components/Logo";
import { Art } from "@/components/Art";
import { PRODUCTS, CATS, money } from "@/data/products";

export default function Home() {
  const [view, setView] = useState("home");
  const [activeProduct, setActiveProduct] = useState(null);
  const [cat, setCat] = useState("All");
  const [cart, setCart] = useState([]);
  const [toast, setToast] = useState(null);

  const cartCount = cart.reduce((n, l) => n + l.qty, 0);
  const cartLines = cart.map((l) => ({ ...PRODUCTS.find((p) => p.id === l.id), qty: l.qty }));
  const subtotal = cartLines.reduce((s, l) => s + l.price * l.qty, 0);
  const shipping = subtotal > 0 ? 12 : 0;
  const total = subtotal + shipping;

  const filtered = useMemo(
    () => (cat === "All" ? PRODUCTS : PRODUCTS.filter((p) => p.cat === cat)),
    [cat]
  );

  function go(v) {
    setView(v);
    if (typeof window !== "undefined") window.scrollTo({ top: 0, behavior: "smooth" });
  }
  function openProduct(p) {
    setActiveProduct(p);
    go("product");
  }
  function addToCart(p, qty = 1) {
    setCart((c) => {
      const ex = c.find((l) => l.id === p.id);
      if (ex) return c.map((l) => (l.id === p.id ? { ...l, qty: l.qty + qty } : l));
      return [...c, { id: p.id, qty }];
    });
    setToast(`${p.name} added to cart`);
    setTimeout(() => setToast(null), 2200);
  }
  function setQty(id, qty) {
    if (qty <= 0) return setCart((c) => c.filter((l) => l.id !== id));
    setCart((c) => c.map((l) => (l.id === id ? { ...l, qty } : l)));
  }
  function placeOrder() {
    go("confirm");
    setCart([]);
  }

  return (
    <div className="min-h-screen bg-ink text-parchment">
      {/* Announce */}
      <div className="text-center text-xs tracking-wide py-2 px-4 text-gold border-b border-ink-soft" style={{ background: "#080a10" }}>
        By Masons, for Masons · Bespoke regalia made to order · Worldwide despatch
      </div>

      {/* Header */}
      <header className="sticky top-0 z-50 flex justify-between items-center px-8 py-4 border-b backdrop-blur" style={{ borderColor: "rgba(184,146,63,0.25)", background: "rgba(14,17,25,0.92)" }}>
        <button className="bg-transparent border-none cursor-pointer p-0" onClick={() => go("home")}>
          <Logo size={38} />
        </button>
        <nav className="flex items-center gap-2">
          <button className="navlink" onClick={() => go("home")}>Home</button>
          <button className="navlink" onClick={() => { setCat("All"); go("catalog"); }}>Shop</button>
          <button className="navlink" onClick={() => { setCat("Bespoke"); go("catalog"); }}>Bespoke</button>
          <button className="cartbtn" onClick={() => go("cart")}>
            Cart{cartCount > 0 && <span className="bg-gold text-ink rounded-full px-[7px] ml-1.5 text-xs font-bold">{cartCount}</span>}
          </button>
        </nav>
      </header>

      {/* HOME */}
      {view === "home" && (
        <main>
          <section className="flex justify-between items-center gap-10 max-w-shell mx-auto px-8 pt-20 pb-16 flex-wrap">
            <div className="max-w-[620px]">
              <div className="text-gold uppercase mb-[22px]" style={{ letterSpacing: 3, fontSize: 13 }}>
                · Lodge-grade regalia · Hand-finished to order ·
              </div>
              <h1 className="font-serif font-bold m-0" style={{ fontSize: 64, lineHeight: 1.04, letterSpacing: -0.5 }}>
                Regalia worthy<br />of the <span className="text-gold-light">Craft.</span>
              </h1>
              <p className="mt-6 max-w-[520px] text-[17px] leading-relaxed" style={{ color: "#c9bfa6" }}>
                Hand-finished aprons, jewels and lodge equipment — made by Masons, for Masons.
                Don&apos;t see what you need? We are experts at making regalia to order.
              </p>
              <div className="flex gap-3.5 mt-[34px] flex-wrap">
                <button className="btn-gold" onClick={() => { setCat("All"); go("catalog"); }}>Explore the collection</button>
                <button className="btn-ghost" onClick={() => { setCat("Bespoke"); go("catalog"); }}>Commission bespoke</button>
              </div>
            </div>
            <div style={{ filter: "drop-shadow(0 0 40px rgba(184,146,63,0.25))" }}>
              <Logo size={190} stacked />
            </div>
          </section>

          {/* Feature strip */}
          <section className="grid border-t border-b" style={{ gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))", gap: 1, background: "rgba(184,146,63,0.2)", borderColor: "rgba(184,146,63,0.2)" }}>
            {[
              ["Struck to order", "Jewels & emblems made on request"],
              ["Genuine lambskin", "Traditional materials, hand-stitched"],
              ["Lodge equipment", "Gavels, cushions, working tools"],
              ["Bespoke service", "Your crest, your lodge, your way"],
            ].map(([t, d]) => (
              <div key={t} className="flex gap-3 items-start px-7 py-[22px] bg-ink">
                <div className="w-2 h-2 rounded-full bg-gold mt-1.5 shrink-0" />
                <div>
                  <div className="font-semibold text-[15px] text-parchment">{t}</div>
                  <div className="text-[13px] text-slate2 mt-0.5">{d}</div>
                </div>
              </div>
            ))}
          </section>

          {/* Featured */}
          <section className="max-w-shell mx-auto px-8 py-[70px]">
            <div className="flex justify-between items-baseline mb-[30px]">
              <h2 className="font-serif font-bold m-0 text-[34px]">Featured regalia</h2>
              <button className="navlink" onClick={() => go("catalog")}>View all →</button>
            </div>
            <div className="grid gap-[26px]" style={{ gridTemplateColumns: "repeat(auto-fill,minmax(280px,1fr))" }}>
              {PRODUCTS.slice(0, 3).map((p) => (
                <ProductCard key={p.id} p={p} onOpen={openProduct} onAdd={addToCart} />
              ))}
            </div>
          </section>

          {/* Quote */}
          <section className="max-w-[860px] mx-auto px-8 mt-5 mb-[90px] text-center flex flex-col items-center gap-[22px]">
            <Logo size={54} />
            <p className="font-serif italic" style={{ fontSize: 23, lineHeight: 1.6, color: "#d8cdb2" }}>
              &ldquo;Masonic products by Masons, for Masons. Don&apos;t see what you need? Contact us — we are experts at making special regalia and equipment to order.&rdquo;
            </p>
          </section>
        </main>
      )}

      {/* CATALOG */}
      {view === "catalog" && (
        <main className="max-w-shell mx-auto px-8 pt-[50px] pb-[90px]">
          <h1 className="font-serif font-bold m-0 mb-7 text-[44px]">The Collection</h1>
          <div className="flex gap-2.5 flex-wrap mb-[34px]">
            {CATS.map((c) => (
              <button key={c} className={"chip" + (cat === c ? " chip-on" : "")} onClick={() => setCat(c)}>{c}</button>
            ))}
          </div>
          <div className="grid gap-[26px]" style={{ gridTemplateColumns: "repeat(auto-fill,minmax(280px,1fr))" }}>
            {filtered.map((p) => (
              <ProductCard key={p.id} p={p} onOpen={openProduct} onAdd={addToCart} />
            ))}
          </div>
        </main>
      )}

      {/* PRODUCT */}
      {view === "product" && activeProduct && (
        <main className="max-w-shell mx-auto px-8 pt-[50px] pb-[90px]">
          <button className="back" onClick={() => go("catalog")}>← Back to shop</button>
          <div className="grid gap-[50px] mt-5" style={{ gridTemplateColumns: "1fr 1fr" }}>
            <div className="relative bg-ink-panel flex items-center justify-center" style={{ border: "1px solid rgba(184,146,63,0.3)" }}>
              <Art kind={activeProduct.art} h={420} />
              <span className="absolute bottom-4 left-0 right-0 text-center text-gold uppercase text-xs" style={{ letterSpacing: 2 }}>{activeProduct.cat}</span>
            </div>
            <div className="flex flex-col">
              {activeProduct.badge && (
                <span className="self-start bg-gold text-ink text-[11px] font-bold px-2.5 py-1 uppercase mb-3.5" style={{ letterSpacing: 0.5, borderRadius: 2 }}>{activeProduct.badge}</span>
              )}
              <h1 className="font-serif font-bold m-0 text-[40px]" style={{ lineHeight: 1.1 }}>{activeProduct.name}</h1>
              <div className="font-serif font-bold text-gold-light my-4" style={{ fontSize: 28 }}>{money(activeProduct.price)}</div>
              <p className="m-0 text-base leading-[1.7]" style={{ color: "#c9bfa6" }}>{activeProduct.detail}</p>
              <div className="flex gap-3 mt-[30px]">
                <button className="btn-gold" onClick={() => addToCart(activeProduct)}>
                  {activeProduct.price === 0 ? "Request a quote" : "Add to cart"}
                </button>
                <button className="btn-ghost" onClick={() => { addToCart(activeProduct); go("cart"); }}>Buy now</button>
              </div>
              <ul className="list-none p-0 pt-5 mt-[34px] text-sm text-slate2" style={{ borderTop: "1px solid rgba(184,146,63,0.2)", lineHeight: 2 }}>
                <li>Hand-finished to lodge standard</li>
                <li>Made to order — allow 2–3 weeks</li>
                <li>Engraving &amp; personalisation available</li>
              </ul>
            </div>
          </div>
        </main>
      )}

      {/* CART */}
      {view === "cart" && (
        <main className="max-w-shell mx-auto px-8 pt-[50px] pb-[90px]">
          <h1 className="font-serif font-bold m-0 mb-7 text-[44px]">Your Cart</h1>
          {cartLines.length === 0 ? (
            <div className="text-center py-[60px] flex flex-col items-center gap-[18px] text-slate2">
              <Logo size={56} />
              <p>Your cart is empty.</p>
              <button className="btn-gold" onClick={() => go("catalog")}>Browse regalia</button>
            </div>
          ) : (
            <div className="grid gap-10 items-start" style={{ gridTemplateColumns: "1fr 340px" }}>
              <div className="flex flex-col gap-3.5">
                {cartLines.map((l) => (
                  <div key={l.id} className="flex items-center gap-4 px-[18px] py-3.5 bg-ink-soft" style={{ border: "1px solid rgba(184,146,63,0.2)" }}>
                    <div className="w-16 h-16 bg-ink flex items-center justify-center overflow-hidden" style={{ border: "1px solid rgba(184,146,63,0.25)" }}>
                      <Art kind={l.art} h={64} />
                    </div>
                    <div className="flex-1">
                      <div className="font-serif font-bold text-[17px]">{l.name}</div>
                      <div className="text-xs text-gold uppercase mt-0.5" style={{ letterSpacing: 1 }}>{l.cat}</div>
                    </div>
                    <div className="flex items-center gap-3 px-2.5 py-[5px]" style={{ border: "1px solid rgba(184,146,63,0.3)" }}>
                      <button className="bg-transparent border-none text-parchment cursor-pointer text-base" onClick={() => setQty(l.id, l.qty - 1)}>−</button>
                      <span className="min-w-4 text-center">{l.qty}</span>
                      <button className="bg-transparent border-none text-parchment cursor-pointer text-base" onClick={() => setQty(l.id, l.qty + 1)}>+</button>
                    </div>
                    <div className="w-[90px] text-right font-serif font-bold text-gold-light">{money(l.price * l.qty)}</div>
                  </div>
                ))}
              </div>
              <Summary title="Order summary" subtotal={subtotal} shipping={shipping} total={total}>
                <button className="btn-gold w-full mt-4" onClick={() => go("checkout")}>Proceed to checkout</button>
                <button className="link-quiet" onClick={() => go("catalog")}>Continue shopping</button>
              </Summary>
            </div>
          )}
        </main>
      )}

      {/* CHECKOUT */}
      {view === "checkout" && (
        <main className="max-w-shell mx-auto px-8 pt-[50px] pb-[90px]">
          <button className="back" onClick={() => go("cart")}>← Back to cart</button>
          <h1 className="font-serif font-bold m-0 mb-7 text-[44px]">Checkout</h1>
          <div className="grid gap-10 items-start" style={{ gridTemplateColumns: "1fr 340px" }}>
            <form className="flex flex-col gap-3" onSubmit={(e) => { e.preventDefault(); placeOrder(); }}>
              <h3 className="font-serif text-gold-light m-0 mt-3 text-[18px]">Contact</h3>
              <input className="inp" placeholder="Email address" required />
              <h3 className="font-serif text-gold-light m-0 mt-3 text-[18px]">Delivery</h3>
              <input className="inp" placeholder="Full name" required />
              <input className="inp" placeholder="Lodge name & number (optional)" />
              <input className="inp" placeholder="Address" required />
              <div className="grid gap-3" style={{ gridTemplateColumns: "1fr 1fr" }}>
                <input className="inp" placeholder="City" required />
                <input className="inp" placeholder="Postcode" required />
              </div>
              <h3 className="font-serif text-gold-light m-0 mt-3 text-[18px]">Payment</h3>
              <div className="text-[12.5px] text-slate2 italic">Demo only — no card is charged.</div>
              <input className="inp" placeholder="Card number" defaultValue="4242 4242 4242 4242" />
              <div className="grid gap-3" style={{ gridTemplateColumns: "1fr 1fr" }}>
                <input className="inp" placeholder="MM / YY" defaultValue="12 / 28" />
                <input className="inp" placeholder="CVC" defaultValue="123" />
              </div>
              <button className="btn-gold w-full mt-4" type="submit">Place order · {money(total)}</button>
            </form>
            <Summary title="In your order" subtotal={subtotal} shipping={shipping} total={total} lines={cartLines} />
          </div>
        </main>
      )}

      {/* CONFIRM */}
      {view === "confirm" && (
        <main className="max-w-shell mx-auto px-8 pt-[50px] pb-[90px]">
          <div className="text-center py-[50px] flex flex-col items-center gap-[18px]">
            <div style={{ filter: "drop-shadow(0 0 30px rgba(184,146,63,0.3))" }}>
              <Logo size={84} stacked />
            </div>
            <h1 className="font-serif font-bold m-0 text-[40px]">Order received</h1>
            <p className="max-w-[460px] text-base leading-relaxed" style={{ color: "#c9bfa6" }}>
              Thank you, Brother. A confirmation has been sent to your email. Your regalia will be hand-finished and dispatched within 2–3 weeks.
            </p>
            <div className="text-gold font-serif my-2" style={{ letterSpacing: 2, fontSize: 18 }}>
              Order #TR-{Math.floor(1000 + Math.random() * 9000)}
            </div>
            <button className="btn-gold" onClick={() => go("home")}>Back to home</button>
          </div>
        </main>
      )}

      {/* Footer */}
      <footer className="max-w-shell mx-auto flex justify-between flex-wrap gap-6 px-8 py-10" style={{ borderTop: "1px solid rgba(184,146,63,0.25)" }}>
        <div className="max-w-[340px]">
          <Logo size={34} />
          <p className="text-slate2 text-[13.5px] mt-3.5 leading-relaxed">
            Masonic products by Masons, for Masons. Demo storefront for presentation purposes.
          </p>
        </div>
        <div className="flex gap-[22px] flex-wrap items-center text-sm" style={{ color: "#c9bfa6" }}>
          <span>Aprons</span><span>Jewels</span><span>Collars</span><span>Equipment</span><span>Bespoke</span>
        </div>
      </footer>

      {/* Toast */}
      {toast && (
        <div className="fixed bottom-7 left-1/2 -translate-x-1/2 bg-gold text-ink px-[22px] py-3 font-semibold text-sm z-[100]" style={{ borderRadius: 2, boxShadow: "0 10px 30px rgba(0,0,0,0.4)" }}>
          {toast}
        </div>
      )}
    </div>
  );
}

function ProductCard({ p, onOpen, onAdd }) {
  return (
    <div className="card">
      <button className="relative w-full p-0 bg-transparent border-none cursor-pointer block" style={{ borderBottom: "1px solid rgba(184,146,63,0.25)", lineHeight: 0 }} onClick={() => onOpen(p)}>
        <Art kind={p.art} h={180} />
        {p.badge && (
          <span className="absolute top-3 left-3 bg-gold text-ink text-[11px] font-bold px-[9px] py-[3px] uppercase" style={{ letterSpacing: 0.5, borderRadius: 2 }}>{p.badge}</span>
        )}
      </button>
      <div className="px-5 pb-5 pt-[18px]">
        <div className="text-gold text-xs uppercase" style={{ letterSpacing: 1.5 }}>{p.cat}</div>
        <button className="block font-serif font-bold text-parchment bg-transparent border-none p-0 my-2 cursor-pointer text-left text-xl" onClick={() => onOpen(p)}>{p.name}</button>
        <p className="text-[13.5px] text-slate2 leading-snug m-0 min-h-[42px]">{p.blurb}</p>
        <div className="flex justify-between items-center mt-4">
          <span className="font-serif font-bold text-gold-light text-lg">{money(p.price)}</span>
          <button className="btn-add" onClick={() => onAdd(p)}>{p.price === 0 ? "Enquire" : "Add"}</button>
        </div>
      </div>
    </div>
  );
}

function Summary({ title, subtotal, shipping, total, lines, children }) {
  return (
    <aside className="bg-ink-soft p-[26px]" style={{ border: "1px solid rgba(184,146,63,0.3)" }}>
      <h3 className="font-serif font-bold m-0 mb-[18px] text-xl">{title}</h3>
      {lines &&
        lines.map((l) => <Row key={l.id} k={`${l.name} ×${l.qty}`} v={money(l.price * l.qty)} />)}
      {lines && <Divider />}
      <Row k="Subtotal" v={money(subtotal)} />
      <Row k="Shipping" v={money(shipping)} />
      <Divider />
      <Row k="Total" v={money(total)} big />
      {children}
    </aside>
  );
}

function Row({ k, v, big }) {
  return (
    <div className={"flex justify-between py-1.5 " + (big ? "font-serif font-bold text-parchment text-xl" : "text-sm")} style={!big ? { color: "#c9bfa6" } : {}}>
      <span>{k}</span>
      <span>{v}</span>
    </div>
  );
}

function Divider() {
  return <div className="h-px my-3" style={{ background: "rgba(184,146,63,0.25)" }} />;
}
