import { useState, useEffect, useRef } from "react";

const PRODUCTS = [
  { id: 1, name: "Ceramic Pour-Over Set", price: 48.00, category: "Kitchen", image: "☕", desc: "Hand-thrown stoneware dripper with matching carafe" },
  { id: 2, name: "Linen Throw Blanket", price: 89.00, category: "Living", image: "🧶", desc: "Stonewashed Belgian linen in natural oat" },
  { id: 3, name: "Brass Desk Lamp", price: 125.00, category: "Office", image: "💡", desc: "Adjustable arm with warm ambient glow" },
  { id: 4, name: "Oak Serving Board", price: 36.00, category: "Kitchen", image: "🪵", desc: "Live-edge white oak with mineral oil finish" },
  { id: 5, name: "Soy Candle Trio", price: 32.00, category: "Living", image: "🕯️", desc: "Cedar, fig leaf & wild honey — hand-poured" },
  { id: 6, name: "Leather Journal", price: 28.00, category: "Office", image: "📓", desc: "Vegetable-tanned cover, 180gsm cotton pages" },
  { id: 7, name: "Stoneware Mug Set", price: 42.00, category: "Kitchen", image: "🍵", desc: "Set of two, reactive glaze in moss green" },
  { id: 8, name: "Wool Felt Coasters", price: 18.00, category: "Living", image: "⭕", desc: "Set of six, 5mm merino felt in charcoal" },
  { id: 9, name: "Walnut Pen Holder", price: 24.00, category: "Office", image: "✏️", desc: "Turned black walnut with felt-lined base" },
  { id: 10, name: "Cotton Apron", price: 34.00, category: "Kitchen", image: "👨‍🍳", desc: "Cross-back Japanese selvedge denim" },
  { id: 11, name: "Incense Holder", price: 22.00, category: "Living", image: "🪷", desc: "Concrete & brass minimal tray design" },
  { id: 12, name: "Cork Desk Mat", price: 45.00, category: "Office", image: "🖱️", desc: "Natural Portuguese cork, 60×30cm" },
];

const CATEGORIES = ["All", "Kitchen", "Living", "Office"];
const SORTS = [
  { label: "Featured", fn: () => 0 },
  { label: "Price: Low → High", fn: (a, b) => a.price - b.price },
  { label: "Price: High → Low", fn: (a, b) => b.price - a.price },
  { label: "Name A–Z", fn: (a, b) => a.name.localeCompare(b.name) },
];

/* ─── LOGIN PAGE ─── */
function LoginPage({ onLogin }) {
  const [user, setUser] = useState("");
  const [pass, setPass] = useState("");
  const [error, setError] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const inputRef = useRef(null);

  useEffect(() => { inputRef.current?.focus(); }, []);

  const handleLogin = () => {
    if (!user.trim() || !pass.trim()) {
      setError("Please fill in both fields");
      return;
    }
    setLoading(true);
    setError("");
    setTimeout(() => {
      setLoading(false);
      onLogin(user.trim());
    }, 800);
  };

  return (
    <div style={{
      minHeight: "100vh",
      display: "flex",
      fontFamily: "'DM Sans', 'Helvetica Neue', sans-serif",
      background: "#0c0c0c",
      color: "#e8e4df",
    }}>
      <link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;500;600&family=Playfair+Display:ital,wght@0,400;0,600;1,400&display=swap" rel="stylesheet" />

      {/* Left panel — branding */}
      <div style={{
        flex: 1,
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        background: "linear-gradient(160deg, #1a1712 0%, #0c0c0c 50%, #12100e 100%)",
        position: "relative",
        overflow: "hidden",
        minHeight: "100vh",
      }}>
        {/* Decorative circles */}
        <div style={{
          position: "absolute", width: 500, height: 500, borderRadius: "50%",
          border: "1px solid rgba(196,164,120,0.08)", top: -100, left: -150,
        }} />
        <div style={{
          position: "absolute", width: 300, height: 300, borderRadius: "50%",
          border: "1px solid rgba(196,164,120,0.05)", bottom: -50, right: -80,
        }} />
        <div style={{
          position: "absolute", width: 180, height: 180, borderRadius: "50%",
          background: "radial-gradient(circle, rgba(196,164,120,0.06) 0%, transparent 70%)",
          top: "40%", left: "20%",
        }} />

        <div style={{ position: "relative", zIndex: 1, textAlign: "center", padding: 40 }}>
          <div style={{
            fontFamily: "'Playfair Display', Georgia, serif",
            fontSize: 56,
            fontWeight: 400,
            letterSpacing: "-0.02em",
            lineHeight: 1.1,
            marginBottom: 16,
            color: "#c4a478",
          }}>
            Maison
          </div>
          <div style={{
            fontSize: 13,
            letterSpacing: "0.35em",
            textTransform: "uppercase",
            fontWeight: 300,
            color: "rgba(196,164,120,0.5)",
          }}>
            Curated Goods
          </div>
          <div style={{
            width: 40, height: 1, background: "rgba(196,164,120,0.3)",
            margin: "32px auto",
          }} />
          <p style={{
            fontFamily: "'Playfair Display', Georgia, serif",
            fontStyle: "italic",
            fontSize: 16,
            fontWeight: 400,
            color: "rgba(232,228,223,0.35)",
            maxWidth: 280,
            lineHeight: 1.6,
          }}>
            Objects chosen with care,<br />made to last a lifetime.
          </p>
        </div>
      </div>

      {/* Right panel — login form */}
      <div style={{
        flex: 1,
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        padding: 48,
        background: "#111110",
      }}>
        <div style={{ width: "100%", maxWidth: 360 }}>
          <h2 style={{
            fontFamily: "'Playfair Display', Georgia, serif",
            fontSize: 28,
            fontWeight: 400,
            marginBottom: 8,
            color: "#e8e4df",
          }}>
            Welcome back
          </h2>
          <p style={{ fontSize: 14, color: "rgba(232,228,223,0.4)", marginBottom: 40, fontWeight: 300 }}>
            Sign in to your account
          </p>

          {error && (
            <div style={{
              background: "rgba(180,80,60,0.1)",
              border: "1px solid rgba(180,80,60,0.25)",
              borderRadius: 8,
              padding: "10px 14px",
              marginBottom: 20,
              fontSize: 13,
              color: "#c47860",
            }}>
              {error}
            </div>
          )}

          <label style={{ display: "block", marginBottom: 20 }}>
            <span style={{
              display: "block", fontSize: 11, textTransform: "uppercase",
              letterSpacing: "0.12em", color: "rgba(232,228,223,0.4)",
              marginBottom: 8, fontWeight: 500,
            }}>Username</span>
            <input
              ref={inputRef}
              type="text"
              value={user}
              onChange={e => setUser(e.target.value)}
              onKeyDown={e => e.key === "Enter" && handleLogin()}
              placeholder="Enter your username"
              style={{
                width: "100%", padding: "14px 16px",
                background: "rgba(232,228,223,0.04)",
                border: "1px solid rgba(232,228,223,0.1)",
                borderRadius: 8, color: "#e8e4df",
                fontSize: 15, outline: "none",
                transition: "border-color 0.2s",
                boxSizing: "border-box",
                fontFamily: "inherit",
              }}
              onFocus={e => e.target.style.borderColor = "rgba(196,164,120,0.4)"}
              onBlur={e => e.target.style.borderColor = "rgba(232,228,223,0.1)"}
            />
          </label>

          <label style={{ display: "block", marginBottom: 32 }}>
            <span style={{
              display: "block", fontSize: 11, textTransform: "uppercase",
              letterSpacing: "0.12em", color: "rgba(232,228,223,0.4)",
              marginBottom: 8, fontWeight: 500,
            }}>Password</span>
            <div style={{ position: "relative" }}>
              <input
                type={showPass ? "text" : "password"}
                value={pass}
                onChange={e => setPass(e.target.value)}
                onKeyDown={e => e.key === "Enter" && handleLogin()}
                placeholder="Enter your password"
                style={{
                  width: "100%", padding: "14px 48px 14px 16px",
                  background: "rgba(232,228,223,0.04)",
                  border: "1px solid rgba(232,228,223,0.1)",
                  borderRadius: 8, color: "#e8e4df",
                  fontSize: 15, outline: "none",
                  transition: "border-color 0.2s",
                  boxSizing: "border-box",
                  fontFamily: "inherit",
                }}
                onFocus={e => e.target.style.borderColor = "rgba(196,164,120,0.4)"}
                onBlur={e => e.target.style.borderColor = "rgba(232,228,223,0.1)"}
              />
              <button
                onClick={() => setShowPass(!showPass)}
                style={{
                  position: "absolute", right: 12, top: "50%",
                  transform: "translateY(-50%)",
                  background: "none", border: "none",
                  color: "rgba(232,228,223,0.3)", cursor: "pointer",
                  fontSize: 13, padding: 4, fontFamily: "inherit",
                }}
              >
                {showPass ? "Hide" : "Show"}
              </button>
            </div>
          </label>

          <button
            onClick={handleLogin}
            disabled={loading}
            style={{
              width: "100%", padding: "15px 24px",
              background: loading ? "rgba(196,164,120,0.6)" : "#c4a478",
              color: "#0c0c0c",
              border: "none", borderRadius: 8,
              fontSize: 14, fontWeight: 600,
              letterSpacing: "0.06em",
              cursor: loading ? "default" : "pointer",
              transition: "all 0.25s",
              fontFamily: "inherit",
              textTransform: "uppercase",
            }}
          >
            {loading ? "Signing in..." : "Sign In"}
          </button>

          <p style={{
            textAlign: "center", marginTop: 24,
            fontSize: 13, color: "rgba(232,228,223,0.25)",
            fontWeight: 300,
          }}>
            Any credentials will work for demo
          </p>
        </div>
      </div>
    </div>
  );
}

/* ─── PRODUCT CARD ─── */
function ProductCard({ product, onAdd, justAdded }) {
  const [hover, setHover] = useState(false);

  return (
    <div
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        background: hover ? "rgba(232,228,223,0.06)" : "rgba(232,228,223,0.025)",
        borderRadius: 12,
        border: `1px solid ${hover ? "rgba(196,164,120,0.2)" : "rgba(232,228,223,0.06)"}`,
        padding: 24,
        transition: "all 0.3s ease",
        display: "flex",
        flexDirection: "column",
        transform: hover ? "translateY(-2px)" : "none",
      }}
    >
      <div style={{
        fontSize: 44,
        textAlign: "center",
        marginBottom: 20,
        height: 64,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        filter: hover ? "none" : "grayscale(0.3)",
        transition: "filter 0.3s",
      }}>
        {product.image}
      </div>

      <div style={{
        fontSize: 10,
        letterSpacing: "0.2em",
        textTransform: "uppercase",
        color: "#c4a478",
        marginBottom: 8,
        fontWeight: 500,
      }}>
        {product.category}
      </div>

      <h3 style={{
        fontSize: 16,
        fontWeight: 500,
        color: "#e8e4df",
        marginBottom: 6,
        lineHeight: 1.3,
        fontFamily: "'DM Sans', sans-serif",
      }}>
        {product.name}
      </h3>

      <p style={{
        fontSize: 13,
        color: "rgba(232,228,223,0.35)",
        marginBottom: 20,
        lineHeight: 1.5,
        flex: 1,
        fontWeight: 300,
      }}>
        {product.desc}
      </p>

      <div style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
      }}>
        <span style={{
          fontSize: 20,
          fontWeight: 300,
          color: "#e8e4df",
          fontFamily: "'Playfair Display', Georgia, serif",
        }}>
          ${product.price.toFixed(2)}
        </span>

        <button
          onClick={() => onAdd(product)}
          style={{
            padding: "8px 18px",
            background: justAdded
              ? "rgba(100,160,100,0.15)"
              : hover ? "rgba(196,164,120,0.15)" : "rgba(232,228,223,0.06)",
            border: `1px solid ${justAdded ? "rgba(100,160,100,0.3)" : "rgba(196,164,120,0.2)"}`,
            borderRadius: 6,
            color: justAdded ? "#8aba8a" : "#c4a478",
            fontSize: 12,
            cursor: "pointer",
            transition: "all 0.25s",
            fontWeight: 500,
            fontFamily: "inherit",
            letterSpacing: "0.05em",
          }}
        >
          {justAdded ? "✓ Added" : "Add to Cart"}
        </button>
      </div>
    </div>
  );
}

/* ─── CART SIDEBAR ─── */
function CartSidebar({ cart, onRemove, onClose, onUpdateQty }) {
  const total = cart.reduce((s, i) => s + i.price * i.qty, 0);

  return (
    <div style={{
      position: "fixed", top: 0, right: 0, bottom: 0,
      width: 380, maxWidth: "90vw",
      background: "#151413",
      borderLeft: "1px solid rgba(232,228,223,0.08)",
      zIndex: 1000,
      display: "flex",
      flexDirection: "column",
      boxShadow: "-20px 0 60px rgba(0,0,0,0.5)",
    }}>
      {/* Backdrop */}
      <div
        onClick={onClose}
        style={{
          position: "fixed", top: 0, left: 0, bottom: 0,
          right: 380,
          background: "rgba(0,0,0,0.5)",
          zIndex: -1,
        }}
      />

      <div style={{
        padding: "28px 28px 20px",
        borderBottom: "1px solid rgba(232,228,223,0.06)",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
      }}>
        <h3 style={{
          fontFamily: "'Playfair Display', Georgia, serif",
          fontSize: 22,
          fontWeight: 400,
          color: "#e8e4df",
        }}>
          Your Cart
        </h3>
        <button onClick={onClose} style={{
          background: "none", border: "none",
          color: "rgba(232,228,223,0.4)", fontSize: 24,
          cursor: "pointer", padding: 4, lineHeight: 1,
        }}>×</button>
      </div>

      <div style={{ flex: 1, overflowY: "auto", padding: 28 }}>
        {cart.length === 0 ? (
          <div style={{
            textAlign: "center",
            color: "rgba(232,228,223,0.25)",
            paddingTop: 80,
            fontSize: 14,
            fontWeight: 300,
          }}>
            <div style={{ fontSize: 48, marginBottom: 16, opacity: 0.4 }}>🛒</div>
            Your cart is empty
          </div>
        ) : (
          cart.map(item => (
            <div key={item.id} style={{
              display: "flex",
              gap: 16,
              marginBottom: 24,
              paddingBottom: 24,
              borderBottom: "1px solid rgba(232,228,223,0.04)",
            }}>
              <div style={{
                width: 52, height: 52,
                background: "rgba(232,228,223,0.04)",
                borderRadius: 8,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 26,
                flexShrink: 0,
              }}>
                {item.image}
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{
                  fontSize: 14, fontWeight: 500,
                  color: "#e8e4df", marginBottom: 4,
                  whiteSpace: "nowrap", overflow: "hidden",
                  textOverflow: "ellipsis",
                }}>
                  {item.name}
                </div>
                <div style={{ fontSize: 14, color: "#c4a478", fontWeight: 300 }}>
                  ${item.price.toFixed(2)}
                </div>
                <div style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 12,
                  marginTop: 10,
                }}>
                  <button onClick={() => onUpdateQty(item.id, -1)} style={{
                    width: 26, height: 26,
                    background: "rgba(232,228,223,0.06)",
                    border: "1px solid rgba(232,228,223,0.1)",
                    borderRadius: 4, color: "#e8e4df",
                    cursor: "pointer", fontSize: 14,
                    display: "flex", alignItems: "center", justifyContent: "center",
                  }}>−</button>
                  <span style={{ fontSize: 14, color: "#e8e4df", minWidth: 18, textAlign: "center" }}>
                    {item.qty}
                  </span>
                  <button onClick={() => onUpdateQty(item.id, 1)} style={{
                    width: 26, height: 26,
                    background: "rgba(232,228,223,0.06)",
                    border: "1px solid rgba(232,228,223,0.1)",
                    borderRadius: 4, color: "#e8e4df",
                    cursor: "pointer", fontSize: 14,
                    display: "flex", alignItems: "center", justifyContent: "center",
                  }}>+</button>
                  <button onClick={() => onRemove(item.id)} style={{
                    marginLeft: "auto",
                    background: "none", border: "none",
                    color: "rgba(232,228,223,0.25)",
                    cursor: "pointer", fontSize: 12,
                    fontFamily: "inherit",
                  }}>Remove</button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {cart.length > 0 && (
        <div style={{
          padding: 28,
          borderTop: "1px solid rgba(232,228,223,0.06)",
        }}>
          <div style={{
            display: "flex",
            justifyContent: "space-between",
            marginBottom: 20,
            fontSize: 14,
          }}>
            <span style={{ color: "rgba(232,228,223,0.5)" }}>
              Total ({cart.reduce((s, i) => s + i.qty, 0)} items)
            </span>
            <span style={{
              fontFamily: "'Playfair Display', Georgia, serif",
              fontSize: 20,
              color: "#e8e4df",
            }}>
              ${total.toFixed(2)}
            </span>
          </div>
          <button style={{
            width: "100%", padding: "14px 24px",
            background: "#c4a478", color: "#0c0c0c",
            border: "none", borderRadius: 8,
            fontSize: 13, fontWeight: 600,
            letterSpacing: "0.08em",
            textTransform: "uppercase",
            cursor: "pointer",
            fontFamily: "inherit",
          }}>
            Checkout
          </button>
        </div>
      )}
    </div>
  );
}

/* ─── HOME PAGE ─── */
function HomePage({ username, onLogout }) {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [sortIdx, setSortIdx] = useState(0);
  const [cart, setCart] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [justAdded, setJustAdded] = useState(null);

  const addToCart = (product) => {
    setCart(prev => {
      const existing = prev.find(i => i.id === product.id);
      if (existing) return prev.map(i => i.id === product.id ? { ...i, qty: i.qty + 1 } : i);
      return [...prev, { ...product, qty: 1 }];
    });
    setJustAdded(product.id);
    setTimeout(() => setJustAdded(null), 1200);
  };

  const removeFromCart = (id) => setCart(prev => prev.filter(i => i.id !== id));

  const updateQty = (id, delta) => {
    setCart(prev => prev.map(i => {
      if (i.id !== id) return i;
      const newQty = i.qty + delta;
      return newQty <= 0 ? null : { ...i, qty: newQty };
    }).filter(Boolean));
  };

  const filtered = PRODUCTS
    .filter(p => category === "All" || p.category === category)
    .filter(p =>
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.desc.toLowerCase().includes(search.toLowerCase())
    )
    .sort(SORTS[sortIdx].fn);

  const cartCount = cart.reduce((s, i) => s + i.qty, 0);

  return (
    <div style={{
      minHeight: "100vh",
      fontFamily: "'DM Sans', 'Helvetica Neue', sans-serif",
      background: "#0c0c0c",
      color: "#e8e4df",
    }}>
      <link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;500;600&family=Playfair+Display:ital,wght@0,400;0,600;1,400&display=swap" rel="stylesheet" />

      {/* ─ NAV ─ */}
      <nav style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "18px 40px",
        borderBottom: "1px solid rgba(232,228,223,0.06)",
        position: "sticky",
        top: 0,
        background: "rgba(12,12,12,0.92)",
        backdropFilter: "blur(12px)",
        zIndex: 100,
      }}>
        <div style={{
          fontFamily: "'Playfair Display', Georgia, serif",
          fontSize: 24,
          color: "#c4a478",
          fontWeight: 400,
        }}>
          Maison
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
          <span style={{
            fontSize: 13, color: "rgba(232,228,223,0.4)",
            fontWeight: 300,
          }}>
            Hello, {username}
          </span>
          <button
            onClick={() => setCartOpen(true)}
            style={{
              position: "relative",
              background: "rgba(232,228,223,0.04)",
              border: "1px solid rgba(232,228,223,0.08)",
              borderRadius: 8,
              padding: "8px 16px",
              color: "#e8e4df",
              cursor: "pointer",
              fontSize: 14,
              fontFamily: "inherit",
              display: "flex",
              alignItems: "center",
              gap: 8,
            }}
          >
            🛒
            {cartCount > 0 && (
              <span style={{
                background: "#c4a478",
                color: "#0c0c0c",
                fontSize: 11,
                fontWeight: 600,
                borderRadius: 10,
                padding: "1px 7px",
                minWidth: 18,
                textAlign: "center",
              }}>
                {cartCount}
              </span>
            )}
          </button>
          <button
            onClick={onLogout}
            style={{
              background: "none",
              border: "1px solid rgba(232,228,223,0.1)",
              borderRadius: 8,
              padding: "8px 16px",
              color: "rgba(232,228,223,0.5)",
              cursor: "pointer",
              fontSize: 12,
              fontFamily: "inherit",
              letterSpacing: "0.05em",
              transition: "all 0.2s",
            }}
          >
            Sign Out
          </button>
        </div>
      </nav>

      {/* ─ HERO ─ */}
      <div style={{
        padding: "60px 40px 40px",
        maxWidth: 1200,
        margin: "0 auto",
      }}>
        <h1 style={{
          fontFamily: "'Playfair Display', Georgia, serif",
          fontSize: 42,
          fontWeight: 400,
          marginBottom: 8,
          letterSpacing: "-0.01em",
        }}>
          Our Collection
        </h1>
        <p style={{
          fontSize: 15,
          color: "rgba(232,228,223,0.35)",
          fontWeight: 300,
          marginBottom: 40,
        }}>
          Thoughtfully crafted essentials for everyday living
        </p>

        {/* ─ CONTROLS ─ */}
        <div style={{
          display: "flex",
          flexWrap: "wrap",
          gap: 16,
          alignItems: "center",
          marginBottom: 40,
        }}>
          {/* Search */}
          <div style={{ position: "relative", flex: "1 1 260px", maxWidth: 360 }}>
            <span style={{
              position: "absolute", left: 14, top: "50%",
              transform: "translateY(-50%)",
              color: "rgba(232,228,223,0.25)",
              fontSize: 15, pointerEvents: "none",
            }}>⌕</span>
            <input
              type="text"
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Search products..."
              style={{
                width: "100%",
                padding: "12px 16px 12px 40px",
                background: "rgba(232,228,223,0.04)",
                border: "1px solid rgba(232,228,223,0.08)",
                borderRadius: 8,
                color: "#e8e4df",
                fontSize: 14,
                outline: "none",
                fontFamily: "inherit",
                boxSizing: "border-box",
                transition: "border-color 0.2s",
              }}
              onFocus={e => e.target.style.borderColor = "rgba(196,164,120,0.3)"}
              onBlur={e => e.target.style.borderColor = "rgba(232,228,223,0.08)"}
            />
          </div>

          {/* Category filters */}
          <div style={{ display: "flex", gap: 6 }}>
            {CATEGORIES.map(cat => (
              <button
                key={cat}
                onClick={() => setCategory(cat)}
                style={{
                  padding: "9px 18px",
                  background: category === cat
                    ? "rgba(196,164,120,0.15)"
                    : "rgba(232,228,223,0.03)",
                  border: `1px solid ${category === cat
                    ? "rgba(196,164,120,0.3)"
                    : "rgba(232,228,223,0.06)"}`,
                  borderRadius: 6,
                  color: category === cat ? "#c4a478" : "rgba(232,228,223,0.45)",
                  fontSize: 13,
                  cursor: "pointer",
                  fontFamily: "inherit",
                  fontWeight: category === cat ? 500 : 400,
                  transition: "all 0.2s",
                }}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Sort */}
          <select
            value={sortIdx}
            onChange={e => setSortIdx(Number(e.target.value))}
            style={{
              padding: "10px 14px",
              background: "rgba(232,228,223,0.04)",
              border: "1px solid rgba(232,228,223,0.08)",
              borderRadius: 8,
              color: "#e8e4df",
              fontSize: 13,
              fontFamily: "inherit",
              outline: "none",
              cursor: "pointer",
              appearance: "none",
              paddingRight: 32,
              backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 12 12'%3E%3Cpath fill='%23666' d='M6 8L1 3h10z'/%3E%3C/svg%3E")`,
              backgroundRepeat: "no-repeat",
              backgroundPosition: "right 12px center",
            }}
          >
            {SORTS.map((s, i) => (
              <option key={i} value={i} style={{ background: "#1a1a1a" }}>{s.label}</option>
            ))}
          </select>
        </div>

        {/* ─ PRODUCT GRID ─ */}
        {filtered.length === 0 ? (
          <div style={{
            textAlign: "center",
            padding: "80px 20px",
            color: "rgba(232,228,223,0.25)",
          }}>
            <div style={{ fontSize: 48, marginBottom: 16, opacity: 0.4 }}>🔍</div>
            <p style={{ fontSize: 15, fontWeight: 300 }}>
              No products found matching your criteria
            </p>
          </div>
        ) : (
          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))",
            gap: 20,
          }}>
            {filtered.map(p => (
              <ProductCard
                key={p.id}
                product={p}
                onAdd={addToCart}
                justAdded={justAdded === p.id}
              />
            ))}
          </div>
        )}

        <div style={{
          textAlign: "center",
          padding: "40px 0 60px",
          fontSize: 13,
          color: "rgba(232,228,223,0.15)",
          fontWeight: 300,
        }}>
          Showing {filtered.length} of {PRODUCTS.length} products
        </div>
      </div>

      {/* ─ CART SIDEBAR ─ */}
      {cartOpen && (
        <CartSidebar
          cart={cart}
          onRemove={removeFromCart}
          onUpdateQty={updateQty}
          onClose={() => setCartOpen(false)}
        />
      )}
    </div>
  );
}

/* ─── APP ROOT ─── */
export default function App() {
  const [user, setUser] = useState(null);

  if (!user) return <LoginPage onLogin={setUser} />;
  return <HomePage username={user} onLogout={() => setUser(null)} />;
}
