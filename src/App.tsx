/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { ViewState, Product, Creator, Review, Order, Feedback } from './types';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { LandingHero } from './components/LandingHero';
import { ProductCard } from './components/ProductCard';
import { ProductDetail } from './components/ProductDetail';
import { CreatorStudio } from './components/CreatorStudio';
import { 
  INITIAL_PRODUCTS, INITIAL_CREATORS, INITIAL_REVIEWS, 
  INITIAL_ORDERS, INITIAL_FEEDBACK 
} from './data';
import { Search, Compass, Sparkles, Filter, Package, BookOpen } from 'lucide-react';

export default function App() {
  // Navigation & Screen states
  const [currentView, setCurrentView] = useState<ViewState>('landing');
  const [creatorMode, setCreatorMode] = useState<boolean>(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  // Database States (persisted during session)
  const [products, setProducts] = useState<Product[]>(INITIAL_PRODUCTS);
  const [creators] = useState<Creator[]>(INITIAL_CREATORS);
  const [orders, setOrders] = useState<Order[]>(INITIAL_ORDERS);
  const [feedbacks, setFeedbacks] = useState<Feedback[]>(INITIAL_FEEDBACK);
  
  // Reviews mapped by Product ID
  const [reviewsMap, setReviewsMap] = useState<Record<string, Review[]>>({
    'organic-weaving': INITIAL_REVIEWS,
    'clay-masterclass': [
      {
        id: 'cm1',
        userName: 'Daniel Green',
        userInitials: 'DG',
        rating: 5,
        date: 'Nov 02, 2024',
        comment: 'Elena Solis is an absolute master. Her shaping tips changed my entire pottery flow!'
      }
    ]
  });

  // Marketplace filter states
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<'all' | 'video' | 'digital' | 'asset' | 'live'>('all');

  // VIEW NAVIGATION HELPERS
  const handleViewChange = (view: ViewState) => {
    setCurrentView(view);
    if (view === 'creator-studio') {
      setCreatorMode(true);
    } else {
      setCreatorMode(false);
    }
    // Scroll to top of preview viewport
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleToggleCreatorMode = () => {
    if (creatorMode) {
      setCreatorMode(false);
      setCurrentView('landing');
    } else {
      setCreatorMode(true);
      setCurrentView('creator-studio');
    }
  };

  const handleSelectProduct = (product: Product) => {
    setSelectedProduct(product);
    setCurrentView('detail');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectCreator = (creatorId: string) => {
    // Search the products made by this creator or filter the marketplace directly
    const matchingCreator = creators.find(c => c.id === creatorId);
    if (matchingCreator) {
      setSearchQuery(matchingCreator.name);
      setCurrentView('marketplace');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  // INTERACTIVE CALLBACK ENGINE

  // 1. New Product Addition (via Creator Studio)
  const handleAddProduct = (newProduct: Omit<Product, 'id' | 'rating' | 'reviewsCount' | 'activeSales'>) => {
    const generatedId = `custom-${Date.now()}`;
    const productItem: Product = {
      ...newProduct,
      id: generatedId,
      rating: 5.0, // starts with pristine rating
      reviewsCount: 0,
      activeSales: 0
    };

    setProducts(prev => [productItem, ...prev]);
  };

  // 2. Product Deletion (via Creator Studio)
  const handleDeleteProduct = (productId: string) => {
    setProducts(prev => prev.filter(p => p.id !== productId));
    if (selectedProduct?.id === productId) {
      setSelectedProduct(null);
      setCurrentView('marketplace');
    }
  };

  // 3. Purchase Accomplished (via Product Detail)
  const handleBuySuccess = (productId: string, amount: number) => {
    // 1. Create a custom Order Log
    const targetProduct = products.find(p => p.id === productId);
    const newOrder: Order = {
      id: `order-${Date.now()}`,
      buyerName: 'Visitor Tester',
      buyerInitials: 'VT',
      contentTitle: targetProduct?.title || 'Bespoke Digital Creation',
      date: new Date().toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: 'numeric' }),
      amount: amount
    };

    setOrders(prev => [newOrder, ...prev]);

    // 2. Update the active sales count on the product
    setProducts(prev => prev.map(p => {
      if (p.id === productId) {
        return { ...p, activeSales: (p.activeSales || 0) + 1 };
      }
      return p;
    }));
  };

  // 4. Custom Review Addition with Recalculated Ratings
  const handleAddReview = (productId: string, reviewData: Omit<Review, 'id' | 'date'>) => {
    const newReviewItem: Review = {
      ...reviewData,
      id: `rev-${Date.now()}`,
      date: new Date().toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: 'numeric' })
    };

    // Append to map
    const existingReviews = reviewsMap[productId] || [];
    const updatedReviews = [newReviewItem, ...existingReviews];
    setReviewsMap(prev => ({
      ...prev,
      [productId]: updatedReviews
    }));

    // Recalculate average rating on product
    const totalRatingPoints = updatedReviews.reduce((sum, r) => sum + r.rating, 0);
    const averageScore = Number((totalRatingPoints / updatedReviews.length).toFixed(1));

    setProducts(prev => prev.map(p => {
      if (p.id === productId) {
        return {
          ...p,
          rating: averageScore,
          reviewsCount: updatedReviews.length
        };
      }
      return p;
    }));

    // Update Detail preview if active
    if (selectedProduct?.id === productId) {
      setSelectedProduct(prev => {
        if (!prev) return null;
        return {
          ...prev,
          rating: averageScore,
          reviewsCount: updatedReviews.length
        };
      });
    }
  };

  // 5. Creator Studio Feedback Replies
  const handleAddFeedbackReply = (feedbackId: string, replyText: string) => {
    setFeedbacks(prev => prev.map(fb => {
      if (fb.id === feedbackId) {
        return {
          ...fb,
          replies: [...(fb.replies || []), replyText]
        };
      }
      return fb;
    }));
  };

  // FILTER LOGIC
  const filteredProducts = products.filter(p => {
    const matchesSearch = p.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          p.creatorName.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          p.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || p.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="min-h-screen bg-[#fff8f4] flex flex-col selection:bg-[#99462a]/10 selection:text-[#99462a]">
      {/* Navbar segment */}
      <Navbar
        currentView={currentView}
        onViewChange={handleViewChange}
        creatorMode={creatorMode}
        onToggleCreatorMode={handleToggleCreatorMode}
      />

      {/* Main Container Stage */}
      <main className="flex-grow max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        
        {/* Render view: LANDING */}
        {currentView === 'landing' && (
          <LandingHero
            onViewChange={handleViewChange}
            featuredProducts={products.filter(p => p.isFeatured)}
            creators={creators}
            onSelectProduct={handleSelectProduct}
            onSelectCreator={handleSelectCreator}
          />
        )}

        {/* Render view: MARKETPLACE */}
        {currentView === 'marketplace' && (
          <div className="space-y-10">
            {/* Stage title section */}
            <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-4 border-b border-[#eae1da] pb-6">
              <div>
                <span className="text-xs uppercase tracking-widest text-[#88726c] font-bold">Curated Catalog</span>
                <h1 className="font-serif-display text-3xl font-semibold text-[#1f1b17] flex items-center space-x-2">
                  <Compass className="w-8 h-8 text-[#99462a]" />
                  <span>The Artisanal Directory</span>
                </h1>
              </div>

              {/* Quick info */}
              <p className="text-xs text-[#55433d] max-w-xs leading-relaxed">
                Explore hand-crafted items made with focused energy and deep intention. Filter by categories to discover courses or high resolution packs.
              </p>
            </div>

            {/* Filter controls + Search Panel */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
              
              {/* Search input bar */}
              <div className="md:col-span-5 relative">
                <Search className="absolute left-4 top-3.5 w-4 h-4 text-[#88726c]" />
                <input
                  type="text"
                  placeholder="Search craft title, tags or maker..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-11 pr-4 py-3 text-xs bg-[#fff8f4] border border-[#dbc1b9] rounded-full focus:outline-none focus:ring-1 focus:ring-[#99462a] placeholder-[#88726c]/60 shadow-sm transition-all"
                />
              </div>

              {/* Category selector row */}
              <div className="md:col-span-7 flex flex-wrap gap-2 md:justify-end">
                {[
                  { id: 'all', label: 'All Crafts' },
                  { id: 'video', label: 'Video Series' },
                  { id: 'digital', label: 'PDF Guides' },
                  { id: 'asset', label: 'Digital Assets' },
                  { id: 'live', label: 'Live Courses' }
                ].map((cat) => (
                  <button
                    key={cat.id}
                    onClick={() => setSelectedCategory(cat.id as any)}
                    className={`px-4 py-2 rounded-full text-xs font-semibold tracking-wide uppercase border transition-all ${
                      selectedCategory === cat.id
                        ? 'bg-[#99462a] border-[#99462a] text-[#fff8f4] shadow-sm'
                        : 'bg-[#fff8f4] border-[#dbc1b9] text-[#55433d] hover:bg-[#fbf2eb]'
                    }`}
                  >
                    {cat.label}
                  </button>
                ))}
              </div>

            </div>

            {/* Grid listings */}
            {filteredProducts.length === 0 ? (
              <div className="py-20 text-center bg-[#fbf2eb] rounded-3xl border border-[#eae1da] space-y-3">
                <Filter className="w-10 h-10 text-[#88726c] mx-auto opacity-75" />
                <h3 className="font-serif-display text-lg font-bold text-[#1f1b17]">No Artisanal Items Found</h3>
                <p className="text-xs text-[#55433d]/80 max-w-sm mx-auto">
                  We couldn't match your query with any creator. Try adjusting your category filters or search parameters.
                </p>
                <button
                  onClick={() => {
                    setSearchQuery('');
                    setSelectedCategory('all');
                  }}
                  className="mt-2 text-xs font-bold text-[#99462a] uppercase tracking-wider hover:underline"
                >
                  Clear all filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                {filteredProducts.map((p) => (
                  <ProductCard
                    key={p.id}
                    product={p}
                    onClick={handleSelectProduct}
                  />
                ))}
              </div>
            )}
          </div>
        )}

        {/* Render view: DETAIL */}
        {currentView === 'detail' && selectedProduct && (
          <ProductDetail
            product={selectedProduct}
            creator={creators.find(c => c.id === selectedProduct.creatorId)}
            onBack={() => handleViewChange('marketplace')}
            onBuySuccess={handleBuySuccess}
            onAddReview={handleAddReview}
            reviews={reviewsMap[selectedProduct.id] || []}
          />
        )}

        {/* Render view: CREATOR PORTAL */}
        {currentView === 'creator-studio' && (
          <CreatorStudio
            products={products.filter(p => p.creatorId === 'amara-habib')} // Filter to Amara's items
            orders={orders}
            feedbacks={feedbacks}
            onAddProduct={handleAddProduct}
            onDeleteProduct={handleDeleteProduct}
            onAddFeedbackReply={handleAddFeedbackReply}
          />
        )}

      </main>

      {/* Footer segment */}
      <Footer />
    </div>
  );
}

