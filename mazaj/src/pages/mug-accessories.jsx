import { useEffect, useState } from "react";
import { fetchProducts } from "../api/mockApi";

export default function MugAccessories() {
  const [accessoriesData, setAccessoriesData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [addedItemId, setAddedItemId] = useState(null);

  const [cart, setCart] = useState(() => {
    try {
      const saved = localStorage.getItem("mazaj_cart");
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    let active = true;
    const loadAccessories = async () => {
      try {
        setLoading(true);
        setError("");
        const data = await fetchProducts("mug-accessories");
        if (!active) return;
        setAccessoriesData(data);
      } catch (err) {
        if (!active) return;
        setError(err.message || "Failed to load accessories");
      } finally {
        if (active) setLoading(false);
      }
    };
    loadAccessories();
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem("mazaj_cart", JSON.stringify(cart));
    } catch {}
  }, [cart]);

  function handleAddAccessory(item) {
    setCart((prev) => {
      const existing = prev.find(
        (cartItem) => cartItem.id === item.id && cartItem.glaze === "Standard"
      );
      if (existing) {
        return prev.map((cartItem) =>
          cartItem.id === item.id && cartItem.glaze === "Standard"
            ? { ...cartItem, qty: cartItem.qty + 1 }
            : cartItem
        );
      }

      return [
        ...prev,
        {
          id: item.id,
          name: item.name,
          price: item.price,
          glaze: "Standard",
          size: "Accessory",
          qty: 1,
        },
      ];
    });

    setAddedItemId(item.id);
    setTimeout(() => {
      setAddedItemId((current) => (current === item.id ? null : current));
    }, 1200);
  }

  return (
    <main className="max-w-6xl mx-auto px-6 py-10">
      <section className="accessories">
        <div className="accessories-header flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div className="accessories-heading">
            <p className="section-subtitle text-[11px] font-semibold tracking-wider text-[#9A4728]">
              03/RITURAL COMPANIONS
            </p>
            <h1 className="font-serif-title text-3xl md:text-4xl font-normal text-[#2C221E]">
              Custom Mug Accessories
            </h1>
          </div>

          <div className="accessories-description">
            <p className="max-w-sm text-xs leading-relaxed text-[#6E6259]">
              Thoughtful tactile pairings crafted to retain heat, protect
              <br />
              surfaces,and elevate your daily brew.
            </p>
          </div>
        </div>

        {loading ? (
          <p className="text-sm text-[#6E6259] py-8 text-center">
            Loading accessories...
          </p>
        ) : error ? (
          <p className="text-sm text-red-600 py-8 text-center">{error}</p>
        ) : (
          <div className="accessories-grid grid grid-cols-3 gap-6">
            {accessoriesData.map((item) => {
              const isAdded = addedItemId === item.id;
              const badgeLabel = item.tag || item.subtitle || item.category;
              return (
                <article
                  key={item.id}
                  className="accessory-card bg-white border border-[#EFE7DF] rounded-2xl p-4 flex flex-col justify-between"
                >
                  <div>
                    <div className="accessory-media rounded-xl overflow-hidden mb-4">
                      <img
                        className="accessory-image w-full h-52 object-cover"
                        src={item.imgSrc}
                        alt={item.name}
                      />
                    </div>
                    <div className="accessory-body">
                      <p className="accessory-category text-[10px] font-semibold tracking-wider text-[#9A4728] uppercase mb-1.5">
                        <span>{badgeLabel}</span>
                      </p>
                      <h2 className="accessory-title font-serif-title text-lg font-medium text-[#2C221E] mb-1.5">
                        {item.name}
                      </h2>
                      <p className="accessory-description text-xs text-[#6E6259] leading-relaxed mb-5">
                        {item.description}
                      </p>
                    </div>
                  </div>
                  <div className="accessory-footer flex items-center justify-between pt-2">
                    <span className="accessory-price text-sm font-semibold text-[#2C221E]">
                      ${item.price}
                    </span>
                    <button
                      className="add-accessory-btn bg-[#F7ECE3] text-[#8E4326] text-xs font-medium px-3.5 py-1.5 rounded-lg hover:bg-[#EFE0D3]"
                      type="button"
                      onClick={() => handleAddAccessory(item)}
                    >
                      {isAdded ? "Added ✓" : item.buttonLabel || "Add to Cart"}
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>
    </main>
  );
}