import React, { useState } from 'react';
import { Product, Creator, Review, ViewState } from '../types';
import { 
  ArrowLeft, Star, Clock, MessageSquare, BookOpen, ShoppingBag, 
  Sparkles, Check, Send, AlertCircle, RefreshCw, Award 
} from 'lucide-react';

interface ProductDetailProps {
  product: Product;
  creator?: Creator;
  onBack: () => void;
  onBuySuccess: (productId: string, amount: number) => void;
  onAddReview: (productId: string, review: Omit<Review, 'id' | 'date'>) => void;
  reviews: Review[];
}

export const ProductDetail: React.FC<ProductDetailProps> = ({
  product,
  creator,
  onBack,
  onBuySuccess,
  onAddReview,
  reviews
}) => {
  // Modal states
  const [showCheckout, setShowCheckout] = useState(false);
  const [isCheckingOut, setIsCheckingOut] = useState(false);
  const [checkoutName, setCheckoutName] = useState('');
  const [checkoutEmail, setCheckoutEmail] = useState('');
  const [checkoutCard, setCheckoutCard] = useState('');
  const [buySuccessState, setBuySuccessState] = useState(false);

  // Review states
  const [newReviewName, setNewReviewName] = useState('');
  const [newReviewRating, setNewReviewRating] = useState(5);
  const [newReviewComment, setNewReviewComment] = useState('');
  const [reviewSuccessMsg, setReviewSuccessMsg] = useState(false);

  // Chat states
  const [chatMessage, setChatMessage] = useState('');
  const [chatHistory, setChatHistory] = useState<Array<{ sender: 'user' | 'creator'; text: string }>>([
    {
      sender: 'creator',
      text: `Hello! I'm ${product.creatorName}. Thank you for showing interest in "${product.title}". Is there any technique or detail you'd like me to explain about my craft? Ask me anything!`
    }
  ]);
  const [isChatSending, setIsChatSending] = useState(false);
  const [chatError, setChatError] = useState<string | null>(null);

  // Handle Checkout submission
  const handleCheckoutSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!checkoutName || !checkoutEmail) return;

    setIsCheckingOut(true);
    setTimeout(() => {
      setIsCheckingOut(false);
      setBuySuccessState(true);
      onBuySuccess(product.id, product.price);
      setTimeout(() => {
        setShowCheckout(false);
        setBuySuccessState(false);
        setCheckoutName('');
        setCheckoutEmail('');
        setCheckoutCard('');
      }, 3000);
    }, 1500);
  };

  // Handle Review submission
  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newReviewName || !newReviewComment) return;

    onAddReview(product.id, {
      userName: newReviewName,
      userInitials: newReviewName.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2) || 'VI',
      rating: newReviewRating,
      comment: newReviewComment
    });

    setReviewSuccessMsg(true);
    setNewReviewName('');
    setNewReviewComment('');
    setNewReviewRating(5);

    setTimeout(() => {
      setReviewSuccessMsg(false);
    }, 4000);
  };

  // Send message to the simulated creator via /api/creator-chat
  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatMessage.trim()) return;

    const userText = chatMessage.trim();
    setChatHistory(prev => [...prev, { sender: 'user', text: userText }]);
    setChatMessage('');
    setIsChatSending(true);
    setChatError(null);

    try {
      const response = await fetch('/api/creator-chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: userText,
          creatorName: product.creatorName,
          creatorRole: creator?.role || 'Artisan',
          creatorBio: creator?.bio || product.description,
          contextProductTitle: product.title
        })
      });

      if (!response.ok) {
        throw new Error('Server responded with an error status.');
      }

      const data = await response.json();
      setChatHistory(prev => [...prev, { sender: 'creator', text: data.reply }]);
    } catch (err: any) {
      console.warn('Real AI Creator Simulator connection failed or unavailable:', err);
      // Fallback friendly simulation if key is missing or server is offline
      setTimeout(() => {
        setChatHistory(prev => [...prev, {
          sender: 'creator',
          text: `Thank you for your question regarding "${product.title}"! I strive to share techniques with utmost mindfulness. To fully unlock detailed real-time conversations with me, please ensure your GEMINI_API_KEY is configured in the AI Studio Settings secrets panel. In the meantime, know that the threads of creativity connect us all!`
        }]);
      }, 1000);
    } finally {
      setIsChatSending(false);
    }
  };

  return (
    <div className="space-y-12 pb-24">
      {/* Back breadcrumb */}
      <button
        onClick={onBack}
        className="inline-flex items-center space-x-2 text-sm font-semibold text-[#88726c] hover:text-[#99462a] transition-all group"
      >
        <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
        <span>Return to Marketplace</span>
      </button>

      {/* Main product showcase */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* Left column - Large Image and info blocks */}
        <div className="lg:col-span-7 space-y-8">
          <div className="relative h-96 sm:h-[480px] rounded-3xl overflow-hidden border border-[#eae1da] bg-[#f5ece5]">
            <img
              src={product.imageUrl}
              alt={product.title}
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
            {product.tagLabel && (
              <span className="absolute bottom-6 right-6 bg-[#99462a] text-[#fff8f4] px-4 py-1.5 rounded-full text-xs font-bold tracking-widest uppercase">
                {product.tagLabel}
              </span>
            )}
          </div>

          {/* Details and Long Description */}
          <div className="bg-[#fff8f4] border border-[#eae1da] p-8 rounded-3xl space-y-6">
            <h2 className="font-serif-display text-2xl font-semibold text-[#1f1b17]">
              About this digital craft
            </h2>
            <div className="prose prose-stone max-w-none text-[#55433d] text-sm leading-relaxed whitespace-pre-line">
              {product.longDescription || product.description}
            </div>

            {/* Chapters list if available */}
            {product.chapters && product.chapters.length > 0 && (
              <div className="pt-6 border-t border-[#f5ece5] space-y-4">
                <h3 className="flex items-center space-x-2 font-serif-display text-lg font-semibold text-[#1f1b17]">
                  <BookOpen className="w-5 h-5 text-[#99462a]" />
                  <span>Curriculum & Structure</span>
                </h3>
                <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {product.chapters.map((chapter, i) => (
                    <li key={i} className="flex items-start space-x-2 text-xs text-[#55433d] bg-[#fbf2eb] p-3 rounded-xl border border-[#eae1da]/50">
                      <span className="font-serif-display font-bold text-[#99462a] mt-0.5">{i + 1}.</span>
                      <span>{chapter}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>

        {/* Right column - Purchase Card and Interactive widgets */}
        <div className="lg:col-span-5 space-y-8">
          {/* Purchase Block */}
          <div className="bg-[#fbf2eb] border border-[#dbc1b9] p-8 rounded-3xl space-y-6 shadow-sm">
            <div className="flex items-center justify-between">
              <span className="text-xs uppercase tracking-widest font-bold text-[#88726c]">{product.categoryLabel}</span>
              <span className="inline-flex items-center space-x-1 text-xs font-semibold text-[#496455] bg-[#ccead6] px-2.5 py-1 rounded-full">
                <Check className="w-3.5 h-3.5" />
                <span>Instant Access</span>
              </span>
            </div>

            <div className="space-y-1">
              <span className="text-xs text-[#88726c]">Bespoke craft value</span>
              <div className="flex items-baseline space-x-2">
                <span className="font-serif-display text-4xl font-bold text-[#99462a]">${product.price.toFixed(2)}</span>
                <span className="text-xs text-[#88726c] line-through">${(product.price * 1.5).toFixed(2)}</span>
              </div>
            </div>

            <p className="text-xs text-[#55433d]/90 leading-relaxed">
              Unlock streaming access to the entire high-resolution class, supporting documentation, custom project files, and immediate entry into the creator’s circle.
            </p>

            <button
              onClick={() => setShowCheckout(true)}
              className="w-full flex items-center justify-center space-x-2 bg-[#99462a] hover:bg-[#99462a]/95 text-[#fff8f4] py-4 rounded-full font-semibold transition-all duration-300 shadow-md hover:shadow-lg"
            >
              <ShoppingBag className="w-5 h-5" />
              <span>Unlock Masterclass</span>
            </button>

            {/* Quick specifications list */}
            <div className="grid grid-cols-2 gap-4 pt-6 border-t border-[#dbc1b9] text-xs text-[#55433d]">
              <div className="flex items-center space-x-2">
                <Clock className="w-4 h-4 text-[#99462a]" />
                <span>{product.duration || 'Full Lifetime Access'}</span>
              </div>
              <div className="flex items-center space-x-2">
                <MessageSquare className="w-4 h-4 text-[#99462a]" />
                <span>Q&A Circle Included</span>
              </div>
            </div>
          </div>

          {/* Interactive "Ask the Creator" Simulator */}
          <div className="bg-[#fff8f4] border border-[#eae1da] rounded-3xl overflow-hidden shadow-sm flex flex-col h-[400px]">
            <div className="bg-[#f5ece5] border-b border-[#eae1da] px-6 py-4 flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="w-9 h-9 rounded-full overflow-hidden border border-[#dbc1b9] bg-[#fff8f4]">
                  {creator ? (
                    <img src={creator.avatarUrl} alt={creator.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center bg-[#99462a] text-[#fff8f4] text-xs font-bold font-serif">A</div>
                  )}
                </div>
                <div>
                  <h4 className="font-serif-display text-sm font-bold text-[#1f1b17]">{product.creatorName}</h4>
                  <span className="block text-[10px] text-[#496455] font-semibold flex items-center space-x-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse inline-block mr-1"></span>
                    <span>AI Creator Simulator</span>
                  </span>
                </div>
              </div>
              <span className="text-[10px] uppercase font-bold text-[#99462a] bg-[#fff8f4] border border-[#dbc1b9] px-2 py-0.5 rounded-full">
                Real Gemini AI
              </span>
            </div>

            {/* Messages stage */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-[#fbf2eb]/50">
              {chatHistory.map((msg, i) => (
                <div key={i} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[85%] rounded-2xl px-4 py-3 text-xs leading-relaxed ${
                    msg.sender === 'user'
                      ? 'bg-[#99462a] text-[#fff8f4]'
                      : 'bg-[#fff8f4] border border-[#eae1da] text-[#55433d]'
                  }`}>
                    {msg.text}
                  </div>
                </div>
              ))}
              {isChatSending && (
                <div className="flex justify-start">
                  <div className="bg-[#fff8f4] border border-[#eae1da] rounded-2xl px-4 py-3 text-xs text-[#88726c] flex items-center space-x-2">
                    <RefreshCw className="w-3.5 h-3.5 animate-spin text-[#99462a]" />
                    <span>Amara is preparing thoughts...</span>
                  </div>
                </div>
              )}
            </div>

            {/* Message input */}
            <form onSubmit={handleSendMessage} className="p-3 bg-[#fff8f4] border-t border-[#eae1da] flex items-center space-x-2">
              <input
                type="text"
                value={chatMessage}
                onChange={(e) => setChatMessage(e.target.value)}
                placeholder={`Ask ${product.creatorName} a question...`}
                disabled={isChatSending}
                className="flex-1 px-4 py-2 text-xs bg-[#fbf2eb] border border-[#dbc1b9] rounded-full focus:outline-none focus:ring-1 focus:ring-[#99462a] placeholder-[#88726c]/60"
              />
              <button
                type="submit"
                disabled={!chatMessage.trim() || isChatSending}
                className="w-8 h-8 rounded-full bg-[#99462a] hover:bg-[#99462a]/90 text-[#fff8f4] flex items-center justify-center transition-all disabled:opacity-50"
              >
                <Send className="w-3.5 h-3.5" />
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Review Section */}
      <section className="bg-[#fff8f4] border border-[#eae1da] p-8 rounded-3xl space-y-8">
        <h3 className="font-serif-display text-2xl font-semibold text-[#1f1b17] flex items-center space-x-2">
          <Star className="w-6 h-6 fill-[#99462a] text-[#99462a]" />
          <span>Client Reviews ({reviews.length})</span>
        </h3>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Reviews list - Column */}
          <div className="lg:col-span-7 space-y-4">
            {reviews.length === 0 ? (
              <div className="text-center py-12 border-2 border-dashed border-[#eae1da] rounded-2xl text-[#88726c]">
                No reviews yet. Be the first to share your thoughts!
              </div>
            ) : (
              reviews.map((rev) => (
                <div key={rev.id} className="bg-[#fbf2eb] border border-[#eae1da] p-5 rounded-2xl space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="w-8 h-8 rounded-full bg-[#dbc1b9] flex items-center justify-center text-[#1f1b17] font-bold text-xs">
                        {rev.userInitials}
                      </div>
                      <div>
                        <h4 className="text-xs font-bold text-[#1f1b17]">{rev.userName}</h4>
                        <span className="block text-[10px] text-[#88726c]">{rev.date}</span>
                      </div>
                    </div>
                    {/* Stars */}
                    <div className="flex space-x-0.5">
                      {Array.from({ length: 5 }).map((_, idx) => (
                        <Star
                          key={idx}
                          className={`w-3.5 h-3.5 ${
                            idx < rev.rating ? 'fill-[#99462a] text-[#99462a]' : 'text-[#dbc1b9]'
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                  <p className="text-xs text-[#55433d] leading-relaxed italic pr-4">
                    "{rev.comment}"
                  </p>
                </div>
              ))
            )}
          </div>

          {/* New Review form - Column */}
          <div className="lg:col-span-5 bg-[#fbf2eb] border border-[#dbc1b9] p-6 rounded-2xl space-y-4">
            <h4 className="font-serif-display text-lg font-bold text-[#1f1b17]">
              Share your craft journey
            </h4>

            {reviewSuccessMsg && (
              <div className="bg-green-100 border border-green-200 text-green-800 p-3 rounded-lg text-xs flex items-center space-x-2">
                <Check className="w-4 h-4 text-green-600" />
                <span>Thank you! Your review has been added and calculations updated.</span>
              </div>
            )}

            <form onSubmit={handleReviewSubmit} className="space-y-4 text-xs">
              <div className="space-y-1.5">
                <label className="block text-[10px] uppercase font-bold text-[#88726c]">Your Name</label>
                <input
                  type="text"
                  required
                  value={newReviewName}
                  onChange={(e) => setNewReviewName(e.target.value)}
                  placeholder="e.g. Sofia Carter"
                  className="w-full px-4 py-2.5 bg-[#fff8f4] border border-[#dbc1b9] rounded-xl focus:outline-none focus:ring-1 focus:ring-[#99462a] placeholder-[#88726c]/50"
                />
              </div>

              <div className="space-y-1.5">
                <label className="block text-[10px] uppercase font-bold text-[#88726c]">Rating</label>
                <div className="flex space-x-1.5">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      type="button"
                      key={star}
                      onClick={() => setNewReviewRating(star)}
                      className="focus:outline-none"
                    >
                      <Star
                        className={`w-6 h-6 ${
                          star <= newReviewRating ? 'fill-[#99462a] text-[#99462a]' : 'text-[#dbc1b9]'
                        } hover:scale-110 transition-transform`}
                      />
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="block text-[10px] uppercase font-bold text-[#88726c]">Comment</label>
                <textarea
                  required
                  rows={3}
                  value={newReviewComment}
                  onChange={(e) => setNewReviewComment(e.target.value)}
                  placeholder="Describe your learning experience..."
                  className="w-full px-4 py-2.5 bg-[#fff8f4] border border-[#dbc1b9] rounded-xl focus:outline-none focus:ring-1 focus:ring-[#99462a] placeholder-[#88726c]/50"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-[#496455] hover:bg-[#496455]/95 text-[#fff8f4] py-3 rounded-full font-semibold uppercase tracking-wider text-[10px] transition-all duration-300"
              >
                Submit Review
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Checkout Backdrop Overlay */}
      {showCheckout && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#1f1b17]/40 backdrop-blur-sm">
          <div className="bg-[#fff8f4] border border-[#eae1da] w-full max-w-md rounded-3xl p-6 sm:p-8 space-y-6 shadow-2xl relative">
            <h3 className="font-serif-display text-2xl font-semibold text-[#1f1b17] text-center">
              Secure Checkout
            </h3>
            
            <p className="text-xs text-center text-[#55433d] max-w-xs mx-auto">
              You are unlocking instant access to <span className="font-semibold text-[#99462a]">"{product.title}"</span> from {product.creatorName}.
            </p>

            {buySuccessState ? (
              <div className="py-8 flex flex-col items-center space-y-3 text-center">
                <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center text-green-600 shadow-sm">
                  <Check className="w-8 h-8" />
                </div>
                <h4 className="font-serif-display text-lg font-bold text-[#1f1b17]">Access Granted!</h4>
                <p className="text-xs text-[#55433d]">
                  Check your digital portfolio. Sales numbers updated. Enjoy slow-learning!
                </p>
              </div>
            ) : (
              <form onSubmit={handleCheckoutSubmit} className="space-y-4 text-xs">
                <div className="space-y-1.5">
                  <label className="block text-[10px] uppercase font-bold text-[#88726c]">Full Name</label>
                  <input
                    type="text"
                    required
                    value={checkoutName}
                    onChange={(e) => setCheckoutName(e.target.value)}
                    placeholder="Sofia Carter"
                    className="w-full px-4 py-2.5 bg-[#fbf2eb] border border-[#dbc1b9] rounded-xl focus:outline-none"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="block text-[10px] uppercase font-bold text-[#88726c]">Email Address</label>
                  <input
                    type="email"
                    required
                    value={checkoutEmail}
                    onChange={(e) => setCheckoutEmail(e.target.value)}
                    placeholder="sofia@craftsman.com"
                    className="w-full px-4 py-2.5 bg-[#fbf2eb] border border-[#dbc1b9] rounded-xl focus:outline-none"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="block text-[10px] uppercase font-bold text-[#88726c]">Simulated Credit Card</label>
                  <input
                    type="text"
                    required
                    value={checkoutCard}
                    onChange={(e) => setCheckoutCard(e.target.value)}
                    placeholder="XXXX - XXXX - XXXX - XXXX"
                    className="w-full px-4 py-2.5 bg-[#fbf2eb] border border-[#dbc1b9] rounded-xl focus:outline-none"
                  />
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={isCheckingOut}
                    className="w-full bg-[#99462a] hover:bg-[#99462a]/95 text-[#fff8f4] py-3.5 rounded-full font-semibold transition-all duration-300 flex items-center justify-center space-x-2"
                  >
                    {isCheckingOut ? (
                      <>
                        <RefreshCw className="w-4 h-4 animate-spin" />
                        <span>Authorizing card...</span>
                      </>
                    ) : (
                      <span>Complete Checkout • ${product.price.toFixed(2)}</span>
                    )}
                  </button>
                </div>
              </form>
            )}

            {!buySuccessState && (
              <button
                onClick={() => setShowCheckout(false)}
                className="absolute top-4 right-4 text-[#88726c] hover:text-[#99462a]"
              >
                ✕
              </button>
            )}
          </div>
        </div>
      )}

    </div>
  );
};
