import Navbar from '../components/navbar';
import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { products, priceOf } from '../data/productData';
import NotFound from './NotFound';
import Order from '../components/order';
import AddToCartButton from '../components/button/AddToCartButton';
import ProductCard from '../components/ProductCard';
import { useCart } from '../context/CartContext';

function getRelatedProducts(currentProduct, allProducts) {
  if (!currentProduct || !currentProduct.tags) return [];
  return allProducts
    .filter((p) => p.id !== currentProduct.id)
    .map((p) => {
      const matchCount = p.tags?.filter(tag => currentProduct.tags.includes(tag)).length || 0;
      return { ...p, matchCount };
    })
    .filter((p) => p.matchCount > 0)
    .sort((a, b) => b.matchCount - a.matchCount)
    .slice(0, 3);
}

export default function ProductItem() {
  const { productId } = useParams();
  const product = products.find((p) => p.id === productId);

  const milkOpts = Array.isArray(product?.milkOptions) ? product.milkOptions : [];
  const milkUp = typeof product?.milkPrice === 'number' ? product.milkPrice : null;
  const syrupOpts = Array.isArray(product?.syrupOptions) ? product.syrupOptions : [];
  const syrupUp = typeof product?.syrupPrice === 'number' ? product.syrupPrice : null;

  const [selectedMilk, setSelectedMilk] = useState(null);
  const [selectedSyrup, setSelectedSyrup] = useState(null);
  const [selectedSize, setSelectedSize] = useState("Small");

  const totalPrice = product
    ? priceOf(product, { size: selectedSize, milk: selectedMilk, syrup: selectedSyrup })
    : 0;

  const { add } = useCart();
  const related = product ? getRelatedProducts(product, products) : [];

  useEffect(() => {
    setSelectedMilk(null);
    setSelectedSyrup(null);
    setSelectedSize("Small");
  }, [product?.id]);

  if (!product) {
    return <NotFound />;
  }

  return (
    <div className="flex flex-col items-center bg-[#fcf3d9]">
      <Navbar banner={false} />

      {/* Product Details */}
      <div className="w-full max-w-[960px] flex flex-col md:flex-row justify-start items-start gap-8 md:gap-6 lg:gap-12 px-6 md:px-10 mt-6 md:mt-0">
        <div className="w-full md:w-[332px] lg:w-[400px] shrink-0">
          <div className="aspect-square w-full bg-[#1d4e1a] rounded-3xl overflow-hidden">
            <img className="w-full h-full object-cover" src={product.image} alt={product.name} />
          </div>
          <div className="mt-6 flex justify-center">
            <AddToCartButton
              label="Add to cart"
              onAdd={() =>
                add({
                  id: product.id,
                  name: product.name,
                  image: product.image,
                  size: Object.keys(product.price).length > 1 ? selectedSize : '',
                  milk: selectedMilk || '',
                  syrup: selectedSyrup || '',
                  price: totalPrice,
                })
              }
            />
          </div>
        </div>
        <div className="flex-1 w-full flex flex-col justify-start items-start gap-8">
          <div className="self-stretch flex flex-col justify-start items-start gap-5">
            <div className="self-stretch flex flex-col justify-start items-start gap-1">
              <h1 className="self-stretch justify-start text-[#1d4e1a] text-[32px] md:text-4xl lg:text-[44px] font-normal font-['Calistoga'] leading-tight">{product.name}</h1>
              <div className="self-stretch justify-start text-[#1d4e1a]/70 text-xl font-normal font-['Calistoga'] leading-normal tracking-tight">${totalPrice.toFixed(2)}</div>
            </div>
            <div className="w-full max-w-96 justify-start text-[#1d4e1a] text-base font-normal font-['Cabin_Condensed'] leading-tight tracking-tight">{product.description}</div>
          </div>
          <div className="self-stretch flex flex-col justify-start items-start gap-6">

            {/* Milk Options */}
            {milkOpts.length > 0 && (
              <div className="self-stretch pt-5 border-t border-[#1d4e1a]/10 flex flex-col justify-start items-start gap-3">
                <div className="self-stretch flex items-center justify-between">
                  <div className="text-[#1d4e1a]/70 text-base font-['Calistoga'] leading-snug">Milk Options</div>
                  {selectedMilk && milkUp != null && (
                    <div className="text-[#1d4e1a]/70 text-sm font-['Cabin_Condensed']">+${milkUp.toFixed(2)}</div>
                  )}
                </div>
                <div className="self-stretch inline-flex flex-wrap gap-1.5">
                  {milkOpts.map((milk) => (
                    <button
                      key={milk}
                      type="button"
                      aria-pressed={selectedMilk === milk}
                      onClick={() => setSelectedMilk(prev => prev === milk ? null : milk)}
                      className={
                        "px-2 py-1 rounded-md outline outline-1 outline-offset-[-1px] flex items-center gap-1 " +
                        (selectedMilk === milk
                          ? "bg-[#1d4e1a] outline-[#1d4e1a] text-[#ffecb8]"
                          : "bg-[#1d4e1a]/5 outline-[#1d4e1a]/10 text-[#1d4e1a]")
                      }
                    >
                      <span className="text-sm font-['Cabin_Condensed']">{milk}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Syrup Options */}
            {syrupOpts.length > 0 && (
              <div className="self-stretch pt-5 border-t border-[#1d4e1a]/10 flex flex-col justify-start items-start gap-3">
                <div className="self-stretch flex items-center justify-between">
                  <div className="text-[#1d4e1a]/70 text-base font-['Calistoga'] leading-snug">Syrup Options</div>
                  {selectedSyrup && syrupUp != null && (
                    <div className="text-[#1d4e1a]/70 text-sm font-['Cabin_Condensed']">+${syrupUp.toFixed(2)}</div>
                  )}
                </div>
                <div className="self-stretch inline-flex flex-wrap gap-1.5">
                  {syrupOpts.map((syrup) => (
                    <button
                      key={syrup}
                      type="button"
                      aria-pressed={selectedSyrup === syrup}
                      onClick={() => setSelectedSyrup(prev => prev === syrup ? null : syrup)}
                      className={
                        "px-2 py-1 rounded-md outline outline-1 outline-offset-[-1px] flex items-center gap-1 " +
                        (selectedSyrup === syrup
                          ? "bg-[#1d4e1a] outline-[#1d4e1a] text-[#ffecb8]"
                          : "bg-[#1d4e1a]/5 outline-[#1d4e1a]/10 text-[#1d4e1a]")
                      }
                    >
                      <span className="text-sm font-['Cabin_Condensed']">{syrup}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Size Options */}
            {Object.keys(product.price).length > 1 && (
              <div className="self-stretch pt-5 border-t border-[#1d4e1a]/10 flex flex-col justify-start items-start gap-3">
                <div className="self-stretch flex items-center justify-between">
                  <div className="text-[#1d4e1a]/70 text-base font-['Calistoga'] leading-snug">Available Sizes</div>
                  {selectedSize && (
                    <div className="text-[#1d4e1a]/70 text-sm font-['Cabin_Condensed']">
                      ${product.price[selectedSize].toFixed(2)}
                    </div>
                  )}
                </div>
                <div className="self-stretch inline-flex flex-wrap gap-1.5">
                  {Object.entries(product.price).map(([size, price]) => (
                    <button
                      key={size}
                      type="button"
                      aria-pressed={selectedSize === size}
                      onClick={() => setSelectedSize(size)}
                      className={
                        "px-2 py-1 rounded-md outline outline-1 outline-offset-[-1px] flex items-center gap-1 " +
                        (selectedSize === size
                          ? "bg-[#1d4e1a] outline-[#1d4e1a] text-[#ffecb8]"
                          : "bg-[#1d4e1a]/5 outline-[#1d4e1a]/10 text-[#1d4e1a]")
                      }
                    >
                      <span className="text-sm font-['Cabin_Condensed']">{size}</span>
                      {size !== "Small" && (
                        <span className={`text-xs font-['Cabin_Condensed'] ${selectedSize === size ? 'text-[#ffecb8]/80' : 'text-[#1d4e1a]/70'}`}>
                          (+${(price - product.price.Small).toFixed(2)})
                        </span>
                      )}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Allergens */}
            <div className="self-stretch pt-5 border-t border-[#1d4e1a]/10 flex flex-col justify-start items-start gap-4">
              <div className="self-stretch flex flex-col justify-start items-start gap-3">
                <div className="self-stretch justify-start text-[#1d4e1a]/70 text-base font-normal font-['Calistoga'] leading-snug tracking-tight">
                  Allergen Risks*
                </div>
                <div className="self-stretch inline-flex justify-start items-center gap-1.5 flex-wrap content-center">
                  {product.allergens.length === 1 && product.allergens[0] === 'None' ? (
                    <div className="px-2 py-1 bg-[#1d4e1a]/5 rounded-md outline outline-1 outline-offset-[-1px] outline-[#1d4e1a]/10 flex justify-center items-center gap-1">
                      <div className="justify-start text-[#1d4e1a] text-sm font-normal font-['Cabin_Condensed'] leading-none tracking-wide">None</div>
                    </div>
                  ) : (
                    product.allergens.map((allergen, index) => (
                      <div
                        key={index}
                        className="px-2 py-1 bg-[#1d4e1a]/5 rounded-md outline outline-1 outline-offset-[-1px] outline-[#1d4e1a]/10 flex justify-center items-center gap-1"
                      >
                        <div className="justify-start text-[#1d4e1a] text-sm font-normal font-['Cabin_Condensed'] leading-none tracking-wide">{allergen}</div>
                      </div>
                    ))
                  )}
                </div>
              </div>
              <div className="self-stretch justify-start text-[#1d4e1a]/70 text-sm font-normal font-['Cabin_Condensed'] leading-none tracking-wide">
                * Let our team know if you have any allergies before ordering.
              </div>
            </div>

          </div>
        </div>
      </div>

      {/* Related Products */}
      {related.length > 0 && (
        <div className="self-stretch px-6 md:px-10 py-[104px] md:py-40 flex flex-col items-center">
          <div className="w-full max-w-[960px] flex flex-col items-center gap-12">
            <div className="self-stretch flex flex-col md:flex-row md:justify-between md:items-center gap-6">
              <h2 className="flex-1 max-w-80 text-[#1d4e1a] text-3xl font-normal font-['Calistoga'] leading-9 tracking-tight">You'll Love These Too</h2>
              <Link to="/menu" className="btn btn-green">Explore Menu</Link>
            </div>
            <div className="self-stretch grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-8">
              {related.map((item, i) => (
                <div key={item.id} className={i === 2 ? 'hidden lg:block' : ''}>
                  <ProductCard product={item} />
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      <Order />
    </div>
  );
}
