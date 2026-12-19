import { useMemo, useState } from "react";

const initialProducts = [
  { id: 1, name: "حزمة قوالب التصميم", category: "تصميم", price: 9.99, description: "مجموعة ملفات رقمية قابلة للتعديل." },
  { id: 2, name: "دورة أساسيات البرمجة", category: "تعليم", price: 19.99, description: "تعلم الأساسيات خطوة بخطوة." },
  { id: 3, name: "حزمة أدوات المبدعين", category: "موارد", price: 14.5, description: "موارد عملية لمشاريعك الإبداعية." }
];

export default function App() {
  const [products, setProducts] = useState(initialProducts);
  const [cart, setCart] = useState([]);
  const [page, setPage] = useState("shop");
  const [notice, setNotice] = useState("");
  const [adminOpen, setAdminOpen] = useState(false);
  const [newName, setNewName] = useState("");
  const [newPrice, setNewPrice] = useState("");

  const total = useMemo(
    () => cart.reduce((sum, item) => sum + item.price * item.qty, 0),
    [cart]
  );

  function addToCart(product) {
    setCart(current => {
      const found = current.find(item => item.id === product.id);
      return found
        ? current.map(item => item.id === product.id ? { ...item, qty: item.qty + 1 } : item)
        : [...current, { ...product, qty: 1 }];
    });
    setNotice("تضاف المنتج للسلة بنجاح.");
    setTimeout(() => setNotice(""), 2500);
  }

  function changeQty(id, amount) {
    setCart(current => current
      .map(item => item.id === id ? { ...item, qty: item.qty + amount } : item)
      .filter(item => item.qty > 0));
  }

  function addProduct(event) {
    event.preventDefault();
    const price = Number(newPrice);
    if (!newName.trim() || !Number.isFinite(price) || price <= 0) return;
    setProducts(current => [...current, {
      id: Date.now(), name: newName.trim(), category: "جديد",
      price, description: "منتج رقمي جديد."
    }]);
    setNewName("");
    setNewPrice("");
    setNotice("تزاد المنتج. ملاحظة: التغييرات هنا تجريبية ومحلية.");
  }

  function checkout() {
    setNotice("الدفع غير مفعّل بعد. خاص ربط PayPal بخادم آمن قبل استقبال المدفوعات الحقيقية.");
  }

  return (
    <div className="app">
      <header className="topbar">
        <a className="brand" href="#" onClick={() => setPage("shop")}>
          <span className="brand-mark">CD</span>
          <span>COOL<span>DEEP</span>SCHOOL</span>
        </a>
        <nav>
          <button className={page === "shop" ? "nav active" : "nav"} onClick={() => setPage("shop")}>المتجر</button>
          <button className={page === "cart" ? "nav active" : "nav"} onClick={() => setPage("cart")}>السلة ({cart.reduce((n, x) => n + x.qty, 0)})</button>
          <button className="nav admin-link" onClick={() => setAdminOpen(v => !v)}>الإدارة</button>
        </nav>
      </header>

      <main>
        <section className="hero">
          <div className="hero-copy">
            <p className="eyebrow">WELCOME TO COOLDEEPSCHOOL</p>
            <h1>تعلم، اكتشف، وابدأ<br /><span>مشروعك القادم.</span></h1>
            <p className="hero-text">متجر بسيط للمنتجات الرقمية والدورات والموارد التعليمية.</p>
            <button className="primary" onClick={() => setPage("shop")}>اكتشف المنتجات</button>
          </div>
          <div className="hero-art" aria-hidden="true">
            <div className="orb orb-one"></div><div className="orb orb-two"></div>
            <div className="art-card"><span>CDS</span><b>CREATE<br />YOUR<br />FUTURE</b><small>DIGITAL STORE</small></div>
          </div>
        </section>

        {notice && <div className="notice" role="status">{notice}</div>}

        {adminOpen && (
          <section className="admin-panel">
            <div className="section-heading">
              <div><p className="eyebrow">ADMIN AREA</p><h2>لوحة الإدارة التجريبية</h2></div>
              <button className="close" onClick={() => setAdminOpen(false)}>إغلاق</button>
            </div>
            <p className="warning">هذه لوحة تجريبية فقط، بلا تسجيل دخول أو قاعدة بيانات. لا تضعها على الإنترنت كلوحة إدارة حقيقية قبل إضافة مصادقة وصلاحيات من جهة الخادم.</p>
            <form className="add-form" onSubmit={addProduct}>
              <input value={newName} onChange={e => setNewName(e.target.value)} placeholder="اسم المنتج" required />
              <input value={newPrice} onChange={e => setNewPrice(e.target.value)} placeholder="الثمن بالدولار" type="number" min="0.01" step="0.01" required />
              <button className="primary" type="submit">إضافة منتج</button>
            </form>
            <p className="muted">عدد المنتجات: {products.length}</p>
          </section>
        )}

        {page === "shop" ? (
          <section className="section">
            <div className="section-heading">
              <div><p className="eyebrow">OUR COLLECTION</p><h2>المنتجات الرقمية</h2></div>
              <span className="muted">اختار المنتج المناسب ليك</span>
            </div>
            <div className="products">
              {products.map((product, index) => (
                <article className="product" key={product.id}>
                  <div className={`product-art art-${index % 3}`}><span>{product.category}</span><b>0{index + 1}</b></div>
                  <div className="product-info">
                    <p className="category">{product.category}</p>
                    <h3>{product.name}</h3>
                    <p className="description">{product.description}</p>
                    <div className="product-bottom">
                      <strong>${product.price.toFixed(2)}</strong>
                      <button className="add" onClick={() => addToCart(product)}>أضف للسلة +</button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </section>
        ) : (
          <section className="section cart-section">
            <div className="section-heading"><div><p className="eyebrow">YOUR ORDER</p><h2>سلة المشتريات</h2></div></div>
            {cart.length === 0 ? <div className="empty">السلة ديالك مازال خاوية.<br /><button className="primary" onClick={() => setPage("shop")}>رجع للمتجر</button></div> :
              <>
                <div className="cart-items">
                  {cart.map(item => <div className="cart-item" key={item.id}>
                    <div><b>{item.name}</b><small>${item.price.toFixed(2)} للوحدة</small></div>
                    <div className="quantity">
                      <button onClick={() => changeQty(item.id, -1)} aria-label="نقص">−</button>
                      <span>{item.qty}</span>
                      <button onClick={() => changeQty(item.id, 1)} aria-label="زيد">+</button>
                    </div>
                    <strong>${(item.price * item.qty).toFixed(2)}</strong>
                  </div>)}
                </div>
                <div className="checkout-row"><div><span>المجموع</span><strong>${total.toFixed(2)}</strong></div><button className="primary" onClick={checkout}>تابع للدفع</button></div>
              </>
            }
          </section>
        )}
      </main>

      <footer><b>COOLDEEPSCHOOL</b><span>© 2026 — جميع الحقوق محفوظة</span></footer>
    </div>
  );
}
