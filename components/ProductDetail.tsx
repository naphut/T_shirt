import React, { useState, useEffect } from 'react';
import { Product, Language } from '../types';
import { TRANSLATIONS, PRODUCTS } from '../constants';
import ProductCard from './ProductCard';

interface ProductDetailProps {
  product: Product;
  lang: Language;
  formatPrice: (p: number) => string;
  onAddToCart: (p: Product, color: string, size: string, quantity: number) => void;
  onClose: () => void;
  onSelectProduct?: (p: Product) => void;
  wishlist?: string[];
  onToggleWishlist?: (id: string) => void;
}

const ProductDetail: React.FC<ProductDetailProps> = ({ 
  product, lang, formatPrice, onAddToCart, onClose, onSelectProduct, wishlist = [], onToggleWishlist 
}) => {
  const [selectedColor, setSelectedColor] = useState(product.colors[0]);
  const [selectedSize, setSelectedSize] = useState<string | null>(product.sizes[0]);
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState<'details' | 'specs' | 'shipping' | 'reviews'>('details');
  const [isCopied, setIsCopied] = useState(false);
  const [showShareMenu, setShowShareMenu] = useState(false);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);
  
  // Slide Bar State
  const productImages = product.images && product.images.length > 0 ? product.images : [product.image];
  const [activeSlide, setActiveSlide] = useState(0);
  const [zoomStyle, setZoomStyle] = useState({ display: 'none', top: 0, left: 0, bgPos: '0% 0%' });

  // Countdown Timer State
  const [timeLeft, setTimeLeft] = useState({ h: 2, m: 45, s: 12 });

  const t = TRANSLATIONS[lang];
  const isInWishlist = wishlist.includes(product.id);
  const relatedProducts = PRODUCTS.filter(p => p.id !== product.id && p.category === product.category).slice(0, 4);

  useEffect(() => {
    setSelectedColor(product.colors[0]);
    setSelectedSize(product.sizes[0]);
    setActiveSlide(0);
    setQuantity(1);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [product]);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.s > 0) return { ...prev, s: prev.s - 1 };
        if (prev.m > 0) return { ...prev, m: prev.m - 1, s: 59 };
        if (prev.h > 0) return { ...prev, h: prev.h - 1, m: 59, s: 59 };
        return prev;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const { left, top, width, height } = e.currentTarget.getBoundingClientRect();
    const x = ((e.pageX - left - window.scrollX) / width) * 100;
    const y = ((e.pageY - top - window.scrollY) / height) * 100;
    setZoomStyle({
      display: 'block',
      top: 0,
      left: 0,
      bgPos: `${x}% ${y}%`
    });
  };

  const nextSlide = () => setActiveSlide((prev) => (prev + 1) % productImages.length);
  const prevSlide = () => setActiveSlide((prev) => (prev - 1 + productImages.length) % productImages.length);

  const copyToClipboard = () => {
    navigator.clipboard.writeText(window.location.href);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);
  };

  const shareOnFacebook = () => {
    const url = encodeURIComponent(window.location.href);
    window.open(`https://www.facebook.com/sharer/sharer.php?u=${url}`, '_blank', 'width=600,height=400');
  };

  const shareOnTwitter = () => {
    const url = encodeURIComponent(window.location.href);
    const text = encodeURIComponent(`Check out the ${product.name[lang]} at Master Studio.`);
    window.open(`https://twitter.com/intent/tweet?url=${url}&text=${text}`, '_blank', 'width=600,height=400');
  };

  const shareViaEmail = () => {
    const subject = encodeURIComponent(`Premium Discovery: ${product.name[lang]}`);
    const body = encodeURIComponent(`I found this piece at Master Studio and thought of you: ${window.location.href}`);
    window.location.href = `mailto:?subject=${subject}&body=${body}`;
  };

  const handleUniversalShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: product.name[lang],
          text: product.description[lang],
          url: window.location.href,
        });
      } catch (err) {
        setShowShareMenu(!showShareMenu);
      }
    } else {
      setShowShareMenu(!showShareMenu);
    }
  };

  return (
    <div className="bg-white min-h-screen animate-in fade-in duration-700 overflow-x-hidden pb-32">
      <div className="flex flex-col lg:flex-row">
        
        {/* LEFT: IMAGE SLIDE BAR SECTION */}
        <div className="flex-1 bg-white relative flex flex-col lg:min-h-screen">
          <button onClick={onClose} className="absolute top-8 left-8 w-14 h-14 bg-white rounded-full flex items-center justify-center shadow-2xl hover:scale-110 z-50 transition-all border border-black/5 group">
            <i className="fa-solid fa-arrow-left text-black group-hover:-translate-x-1 transition-transform"></i>
          </button>

          {/* Main Slide Display */}
          <div className="relative flex-1 flex items-center justify-center bg-[#F8F8F8] overflow-hidden group/slider">
            <div 
              className="relative w-full aspect-[4/5] cursor-zoom-in overflow-hidden"
              onMouseMove={handleMouseMove}
              onMouseLeave={() => setZoomStyle({ ...zoomStyle, display: 'none' })}
              onClick={() => setIsLightboxOpen(true)}
            >
              <img 
                src={productImages[activeSlide]} 
                alt="" 
                className="w-full h-full object-contain mix-blend-multiply transition-transform duration-700"
              />
              {/* Magnification Glass Effect */}
              <div 
                className="absolute inset-0 z-40 pointer-events-none hidden lg:block"
                style={{
                  ...zoomStyle,
                  backgroundImage: `url(${productImages[activeSlide]})`,
                  backgroundSize: '250%',
                  backgroundRepeat: 'no-repeat',
                  backgroundPosition: zoomStyle.bgPos
                }}
              />
              <div className="absolute bottom-8 right-8 opacity-0 group-hover/slider:opacity-100 transition-opacity bg-black/80 backdrop-blur-md text-white px-5 py-2 rounded-full text-[10px] font-black uppercase tracking-widest flex items-center gap-2">
                <i className="fa-solid fa-expand"></i> Immersive Analysis
              </div>
            </div>

            {/* Navigation Arrows */}
            {productImages.length > 1 && (
              <>
                <button onClick={prevSlide} className="absolute left-8 top-1/2 -translate-y-1/2 w-14 h-14 bg-white/90 backdrop-blur rounded-full shadow-2xl flex items-center justify-center hover:bg-black hover:text-white transition-all z-40">
                  <i className="fa-solid fa-chevron-left text-xs"></i>
                </button>
                <button onClick={nextSlide} className="absolute right-8 top-1/2 -translate-y-1/2 w-14 h-14 bg-white/90 backdrop-blur rounded-full shadow-2xl flex items-center justify-center hover:bg-black hover:text-white transition-all z-40">
                  <i className="fa-solid fa-chevron-right text-xs"></i>
                </button>
              </>
            )}

            {/* Badges Stack */}
            <div className="absolute top-8 right-8 flex flex-col items-end gap-3 z-30">
              {product.isFlashSale && (
                <div className="bg-red-600 text-white text-[9px] font-black px-5 py-2.5 rounded-full uppercase tracking-[0.2em] shadow-2xl flex items-center gap-2 border border-red-500">
                  <i className="fa-solid fa-bolt animate-pulse"></i> FLASH SALE
                </div>
              )}
            </div>

            {/* Progress Dots */}
            <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex gap-3 z-30">
              {productImages.map((_, i) => (
                <button 
                  key={i} 
                  onClick={() => setActiveSlide(i)}
                  className={`h-1 rounded-full transition-all duration-700 ${i === activeSlide ? 'w-12 bg-black' : 'w-3 bg-black/10 hover:bg-black/30'}`}
                />
              ))}
            </div>
          </div>

          {/* Thumbnail Strip */}
          <div className="flex gap-4 p-8 overflow-x-auto hide-scrollbar bg-white">
            {productImages.map((img, i) => (
              <button 
                key={i} 
                onClick={() => setActiveSlide(i)}
                className={`w-24 h-28 rounded-2xl overflow-hidden shrink-0 border-2 transition-all duration-500 ${activeSlide === i ? 'border-black scale-105 shadow-xl' : 'border-transparent opacity-40 hover:opacity-100 hover:scale-105'}`}
              >
                <img src={img} className="w-full h-full object-cover mix-blend-multiply" alt="" />
              </button>
            ))}
          </div>
        </div>
        
        {/* RIGHT: PRODUCT INFO SECTION */}
        <div className="w-full lg:w-[720px] bg-white p-10 md:p-16 lg:p-24 flex flex-col space-y-16 lg:h-screen lg:overflow-y-auto hide-scrollbar border-l border-gray-50">
          
          <div className="space-y-10">
            <div className="flex items-center gap-6">
              <span className="text-[10px] font-black text-gray-300 uppercase tracking-[0.5em]">{product.brand}</span>
              <div className="h-px flex-1 bg-black/5"></div>
              <div className="flex items-center gap-1.5 text-amber-400 text-[10px] bg-amber-50 px-3 py-1 rounded-full border border-amber-100/50">
                {[1,2,3,4,5].map(s => <i key={s} className={`fa-solid fa-star ${s > Math.round(product.rating) ? 'text-amber-100' : ''}`}></i>)}
                <span className="text-black font-black ml-1">{product.reviews}</span>
              </div>
            </div>

            <h1 className="text-5xl md:text-[80px] font-black tracking-tighter uppercase italic leading-[0.85] text-black">
              {product.name[lang]}
            </h1>
            
            {/* Price & Info */}
            <div className="flex flex-col gap-6">
              <div className="flex items-baseline gap-8">
                <span className="text-7xl font-black italic tracking-tighter text-black price-number">
                  {formatPrice(product.price)}
                </span>
                {product.typicalPrice && (
                  <span className="text-3xl text-gray-200 font-bold line-through italic tracking-tighter">
                    {formatPrice(product.typicalPrice)}
                  </span>
                )}
              </div>

              {product.isFlashSale && (
                <div className="bg-red-50 border border-red-100/50 p-6 rounded-[2rem] flex items-center justify-between shadow-sm">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-red-600 rounded-2xl flex items-center justify-center text-white shadow-xl rotate-3">
                      <i className="fa-solid fa-bolt-lightning text-lg"></i>
                    </div>
                    <div>
                      <div className="text-[10px] font-black uppercase tracking-[0.3em] text-red-600">Limited Offer</div>
                      <div className="text-[11px] font-bold text-red-400 uppercase tracking-widest mt-0.5">Sale Ends Soon</div>
                    </div>
                  </div>
                  <div className="flex gap-3 font-black italic text-2xl text-red-600 tracking-tighter">
                    <span className="bg-white px-3 py-1 rounded-xl shadow-sm">{timeLeft.h.toString().padStart(2, '0')}</span>
                    <span className="pt-1">:</span>
                    <span className="bg-white px-3 py-1 rounded-xl shadow-sm">{timeLeft.m.toString().padStart(2, '0')}</span>
                    <span className="pt-1">:</span>
                    <span className="bg-white px-3 py-1 rounded-xl shadow-sm">{timeLeft.s.toString().padStart(2, '0')}</span>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Action Hub */}
          <div className="space-y-16">
            <div className="space-y-6">
              <h4 className="text-[11px] font-black uppercase tracking-[0.4em] text-gray-300">SHADE SELECTOR</h4>
              <div className="flex flex-wrap gap-5">
                {product.colors.map(color => (
                  <button 
                    key={color}
                    onClick={() => setSelectedColor(color)}
                    className={`relative w-14 h-14 rounded-full border-2 transition-all p-1.5 ${
                      selectedColor === color ? 'border-black ring-8 ring-gray-50 scale-110 shadow-2xl' : 'border-transparent hover:scale-110'
                    }`}
                  >
                    <div className="w-full h-full rounded-full shadow-inner border border-black/5" style={{ backgroundColor: color.toLowerCase().replace(' ', '') }} />
                  </button>
                ))}
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-6 pt-6">
              <button 
                onClick={() => onAddToCart(product, selectedColor, selectedSize!, quantity)}
                className="flex-1 h-20 bg-black text-white rounded-[2.5rem] font-black text-[14px] uppercase tracking-[0.4em] hover:bg-gray-900 hover:-translate-y-2 hover:shadow-[0_25px_60px_rgba(0,0,0,0.3)] active:scale-95 transition-all flex items-center justify-center gap-6 shadow-2xl group"
              >
                <i className="fa-solid fa-plus group-hover:rotate-90 transition-transform"></i>
                ADD TO BAG
              </button>
              
              <div className="flex gap-4">
                <button 
                  onClick={() => onToggleWishlist?.(product.id)}
                  className={`w-20 h-20 rounded-[2.5rem] border-2 transition-all flex items-center justify-center ${isInWishlist ? 'bg-red-600 border-red-600 text-white shadow-red-200 shadow-xl' : 'border-gray-100 text-black hover:border-black hover:shadow-xl'}`}
                >
                  <i className={`fa-solid fa-heart text-xl ${isInWishlist ? 'scale-125' : ''}`}></i>
                </button>
                
                <div className="relative">
                  <button 
                    onClick={handleUniversalShare}
                    className="w-20 h-20 rounded-[2.5rem] border-2 border-gray-100 text-black hover:border-black hover:shadow-xl transition-all flex items-center justify-center bg-white"
                  >
                    {isCopied ? <i className="fa-solid fa-check text-green-500 animate-in zoom-in"></i> : <i className="fa-solid fa-share-nodes text-xl"></i>}
                  </button>

                  {showShareMenu && (
                    <div className="absolute bottom-full right-0 mb-6 bg-white rounded-[2.5rem] p-4 shadow-[0_30px_60px_rgba(0,0,0,0.15)] border border-gray-100 flex flex-col gap-2 z-[100] animate-in slide-in-from-bottom-4 duration-300 min-w-[200px]">
                      <button onClick={shareOnFacebook} className="flex items-center gap-4 p-4 rounded-2xl hover:bg-gray-50 transition-all text-[11px] font-black uppercase tracking-widest text-gray-500 hover:text-black">
                        <i className="fa-brands fa-facebook-f w-5 text-[#1877F2]"></i> Facebook
                      </button>
                      <button onClick={shareOnTwitter} className="flex items-center gap-4 p-4 rounded-2xl hover:bg-gray-50 transition-all text-[11px] font-black uppercase tracking-widest text-gray-500 hover:text-black">
                        <i className="fa-brands fa-x-twitter w-5 text-black"></i> X (Twitter)
                      </button>
                      <button onClick={shareViaEmail} className="flex items-center gap-4 p-4 rounded-2xl hover:bg-gray-50 transition-all text-[11px] font-black uppercase tracking-widest text-gray-500 hover:text-black">
                        <i className="fa-solid fa-envelope w-5 text-indigo-500"></i> Email
                      </button>
                      <div className="h-px bg-gray-100 mx-4 my-2"></div>
                      <button onClick={copyToClipboard} className="flex items-center gap-4 p-4 rounded-2xl hover:bg-gray-50 transition-all text-[11px] font-black uppercase tracking-widest text-gray-500 hover:text-black">
                        <i className="fa-solid fa-link w-5"></i> {isCopied ? 'Link Secured' : 'Copy Link'}
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Details Tabs */}
          <div className="pt-16 border-t border-black/5 space-y-10">
            <div className="flex gap-12">
              {(['details', 'specs', 'shipping', 'reviews'] as const).map(tab => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`text-[11px] font-black uppercase tracking-[0.4em] transition-all relative ${
                    activeTab === tab ? 'text-black' : 'text-gray-300 hover:text-black'
                  }`}
                >
                  {tab}
                  {activeTab === tab && <div className="absolute -bottom-4 left-0 right-0 h-1 bg-black rounded-full animate-in zoom-in" />}
                </button>
              ))}
            </div>

            <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
              {activeTab === 'details' && (
                <div className="text-gray-500 leading-relaxed font-medium text-[16px] italic">
                  {product.description[lang]}
                </div>
              )}
              {activeTab === 'specs' && (
                <ul className="grid grid-cols-1 md:grid-cols-2 gap-y-6 gap-x-12">
                  {product.features?.[lang]?.map((f, i) => (
                    <li key={i} className="flex items-center gap-4 text-sm font-bold uppercase tracking-widest text-gray-500">
                      <div className="w-2 h-2 bg-black rounded-full" />
                      {f}
                    </li>
                  ))}
                  <li className="flex items-center gap-4 text-sm font-bold uppercase tracking-widest text-gray-500">
                    <div className="w-2 h-2 bg-black rounded-full" />
                    Material: {product.material}
                  </li>
                </ul>
              )}
              {activeTab === 'shipping' && (
                <div className="space-y-4 text-sm font-bold text-gray-500 uppercase tracking-widest leading-loose">
                  <p>• Global Secure Dispatch: 3-5 Business Days</p>
                  <p>• Complimentary Express for orders over $50</p>
                  <p>• 256-bit Encrypted Transaction Monitoring</p>
                </div>
              )}
              {activeTab === 'reviews' && (
                <div className="text-gray-400 italic text-sm font-medium">
                  Analysis of {product.reviews} verified acquisitions indicates a {product.rating}/5 satisfaction matrix.
                </div>
              )}
            </div>
          </div>

          {/* Full Image Gallery (Visual Archive) Section */}
          <section className="bg-white py-24 border-t border-gray-50">
            <div className="container mx-auto px-6">
              <div className="flex flex-col items-center mb-16 space-y-4">
                 <span className="text-[10px] font-black uppercase tracking-[0.5em] text-gray-300">Visual Archive // Node Analysis</span>
                 <h2 className="text-4xl md:text-5xl font-black italic tracking-tighter uppercase text-center">
                   Architecture of the Piece.
                 </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {productImages.map((img, i) => {
                  const isLarge = i % 5 === 0;
                  return (
                    <div 
                      key={i}
                      className={`relative group overflow-hidden rounded-[2.5rem] bg-[#f8f8f8] cursor-zoom-in transition-all duration-700 hover:shadow-2xl hover:-translate-y-2 ${isLarge ? 'md:col-span-2 md:row-span-2' : ''}`}
                      onClick={() => { setActiveSlide(i); setIsLightboxOpen(true); }}
                    >
                      <img src={img} className="w-full h-full object-cover mix-blend-multiply transition-transform duration-[2s] group-hover:scale-110" alt={`Node ${i}`} />
                      <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center backdrop-blur-sm">
                         <i className="fa-solid fa-plus text-white text-3xl"></i>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </section>

          {/* Full-Screen Lightbox */}
          {isLightboxOpen && (
            <div className="fixed inset-0 z-[600] bg-black animate-in fade-in duration-500 flex flex-col">
              <div className="h-24 flex items-center justify-between px-10 relative z-20">
                <span className="text-white font-black italic text-xl tracking-tighter uppercase">Immersive View</span>
                <button onClick={() => setIsLightboxOpen(false)} className="w-16 h-16 rounded-full bg-white/10 hover:bg-white text-white hover:text-black transition-all flex items-center justify-center">
                   <i className="fa-solid fa-xmark text-2xl"></i>
                </button>
              </div>

              <div className="flex-1 relative flex items-center justify-center p-10">
                 <button onClick={prevSlide} className="absolute left-10 top-1/2 -translate-y-1/2 w-20 h-20 rounded-full border border-white/20 hover:bg-white hover:text-black text-white transition-all z-20 flex items-center justify-center">
                    <i className="fa-solid fa-chevron-left"></i>
                 </button>
                 
                 <img src={productImages[activeSlide]} className="w-full h-full object-contain" alt="Full View" />

                 <button onClick={nextSlide} className="absolute right-10 top-1/2 -translate-y-1/2 w-20 h-20 rounded-full border border-white/20 hover:bg-white hover:text-black text-white transition-all z-20 flex items-center justify-center">
                    <i className="fa-solid fa-chevron-right"></i>
                 </button>
              </div>
            </div>
          )}

          {/* Related Products Section */}
          <div className="pt-24 space-y-12">
            <h3 className="text-3xl font-black italic tracking-tighter uppercase">Related Selection</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              {relatedProducts.map(p => (
                <ProductCard 
                  key={p.id} 
                  product={p} 
                  lang={lang} 
                  formatPrice={formatPrice} 
                  onAddToCart={(prod, col, siz, q) => onAddToCart(prod, col, siz, q || 1)}
                  onQuickView={onSelectProduct}
                  wishlist={wishlist}
                  onToggleWishlist={onToggleWishlist}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;