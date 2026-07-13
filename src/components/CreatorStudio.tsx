import React, { useState } from 'react';
import { Product, Order, Feedback } from '../types';
import { 
  Sparkles, DollarSign, Users, Award, BookOpen, Plus, Trash2, 
  RefreshCw, Check, Star, MessageSquare, CornerDownRight, ArrowUpRight,
  Download, Copy, Store, FileSpreadsheet, Code2, Settings, HelpCircle, FileJson, CheckSquare
} from 'lucide-react';

interface CreatorStudioProps {
  products: Product[];
  orders: Order[];
  feedbacks: Feedback[];
  onAddProduct: (newProduct: Omit<Product, 'id' | 'rating' | 'reviewsCount' | 'activeSales'>) => void;
  onDeleteProduct: (id: string) => void;
  onAddFeedbackReply: (feedbackId: string, reply: string) => void;
}

export const CreatorStudio: React.FC<CreatorStudioProps> = ({
  products,
  orders,
  feedbacks,
  onAddProduct,
  onDeleteProduct,
  onAddFeedbackReply
}) => {
  // Navigation inside Creator Studio
  const [activeTab, setActiveTab] = useState<'overview' | 'catalog' | 'feedback' | 'shopify'>('overview');

  // Shopify Theme Customizer states
  const [shopifyThemeAccent, setShopifyThemeAccent] = useState('#99462a');
  const [shopifyThemeBg, setShopifyThemeBg] = useState('#fff8f4');
  const [shopifyThemeText, setShopifyThemeText] = useState('#1f1b17');
  const [shopifyCopiedLiquid, setShopifyCopiedLiquid] = useState(false);
  const [shopifyCopiedCSV, setShopifyCopiedCSV] = useState(false);

  // Dynamic Liquid Code builder
  const getLiquidCode = () => {
    return `{% comment %}
  Habibis Artisanal Grid Section for Shopify Online Store 2.0
  Created by Habibis Digital Studio
{% endcomment %}

<div class="habibis-artisanal-section" style="background-color: {{ section.settings.bg_color }}; padding: 60px 0; font-family: 'Inter', sans-serif;">
  <div class="page-width" style="max-width: 1200px; margin: 0 auto; padding: 0 20px;">
    
    <div class="section-header" style="text-align: center; margin-bottom: 45px;">
      <span style="font-size: 11px; text-transform: uppercase; letter-spacing: 0.15em; color: {{ section.settings.accent_color }}; font-weight: bold; display: block; margin-bottom: 8px;">
        {{ section.settings.subheading }}
      </span>
      <h2 style="font-size: 32px; margin: 0; color: {{ section.settings.text_color }}; font-family: serif; font-weight: 500;">
        {{ section.settings.heading }}
      </h2>
      <p style="font-size: 14px; max-width: 500px; margin: 12px auto 0; color: {{ section.settings.text_color }}cc; line-height: 1.6;">
        {{ section.settings.description }}
      </p>
    </div>

    <div class="habibis-grid" style="display: grid; grid-template-columns: repeat(auto-fill, minmax(280px, 1fr)); gap: 30px;">
      {% for product in section.settings.collection.products limit: section.settings.limit %}
        <div class="habibis-card" style="background: #ffffff; border: 1px solid #eae1da; border-radius: 20px; overflow: hidden; transition: all 0.3s ease; display: flex; flex-direction: column;">
          <div class="card-image" style="height: 240px; overflow: hidden; background: #f5ece5; position: relative;">
            <img src="{{ product.featured_image | img_url: '600x600' }}" alt="{{ product.title }}" style="width: 100%; height: 100%; object-fit: cover;" />
            {% if product.tags contains 'sustainable' or product.tags contains 'Sustainable' %}
              <span style="position: absolute; bottom: 12px; right: 12px; background: {{ section.settings.accent_color }}; color: #ffffff; padding: 4px 10px; border-radius: 20px; font-size: 9px; text-transform: uppercase; font-weight: bold; letter-spacing: 0.05em;">
                Sustainable
              </span>
            {% endif %}
          </div>
          <div class="card-content" style="padding: 20px; display: flex; flex-direction: column; flex-grow: 1; justify-content: space-between; gap: 12px;">
            <div>
              <span style="font-size: 9px; text-transform: uppercase; letter-spacing: 0.1em; color: {{ section.settings.accent_color }}; font-weight: bold;">
                {{ product.type }}
              </span>
              <h3 style="font-size: 16px; margin: 4px 0 8px; color: {{ section.settings.text_color }}; font-weight: 600;">
                {{ product.title }}
              </h3>
              <p style="font-size: 12px; color: {{ section.settings.text_color }}aa; margin: 0; line-height: 1.5;">
                {{ product.description | strip_html | truncatewords: 12 }}
              </p>
            </div>
            <div style="display: flex; justify-content: space-between; align-items: center; margin-top: 10px; border-top: 1px solid #f5ece5; padding-top: 12px;">
              <span style="font-size: 18px; font-weight: bold; color: {{ section.settings.accent_color }};">
                {{ product.price | money }}
              </span>
              <a href="{{ product.url }}" style="background: {{ section.settings.accent_color }}; color: #ffffff; padding: 6px 14px; border-radius: 50px; font-size: 10px; text-transform: uppercase; font-weight: bold; text-decoration: none; letter-spacing: 0.05em;">
                Ver Detalles
              </a>
            </div>
          </div>
        </div>
      {% endfor %}
    </div>
  </div>
</div>

{% schema %}
{
  "name": "Habibis Artisanal Grid",
  "settings": [
    {
      "type": "text",
      "id": "heading",
      "label": "Heading",
      "default": "The Artisanal Directory"
    },
    {
      "type": "text",
      "id": "subheading",
      "label": "Subheading",
      "default": "CURATED CATALOG"
    },
    {
      "type": "textarea",
      "id": "description",
      "label": "Description",
      "default": "Explore hand-crafted items made with focused energy and deep intention."
    },
    {
      "type": "collection",
      "id": "collection",
      "label": "Collection"
    },
    {
      "type": "range",
      "id": "limit",
      "min": 3,
      "max": 12,
      "step": 3,
      "label": "Products limit",
      "default": 6
    },
    {
      "type": "color",
      "id": "bg_color",
      "label": "Background Color",
      "default": "${shopifyThemeBg}"
    },
    {
      "type": "color",
      "id": "text_color",
      "label": "Text Color",
      "default": "${shopifyThemeText}"
    },
    {
      "type": "color",
      "id": "accent_color",
      "label": "Accent Color",
      "default": "${shopifyThemeAccent}"
    }
  ],
  "presets": [
    {
      "name": "Habibis Artisanal Grid"
    }
  ]
}
{% endschema %}`;
  };

  // Shopify Product CSV Downloader
  const handleDownloadShopifyCSV = () => {
    const headers = [
      'Handle', 'Title', 'Body (HTML)', 'Vendor', 'Product Category', 'Type', 'Tags', 'Published',
      'Option1 Name', 'Option1 Value', 'Variant SKU', 'Variant Grams', 'Variant Inventory Tracker',
      'Variant Inventory Qty', 'Variant Inventory Policy', 'Variant Fulfillment Service', 'Variant Price',
      'Variant Compare At Price', 'Variant Requires Shipping', 'Variant Taxable', 'Image Src', 'Image Position', 'Status'
    ];

    const rows = products.map(p => {
      const handle = p.id;
      const title = p.title.replace(/"/g, '""');
      const body = (p.longDescription || p.description).replace(/"/g, '""');
      const vendor = p.creatorName.replace(/"/g, '""');
      const type = p.categoryLabel.replace(/"/g, '""');
      const tags = p.tagLabel ? p.tagLabel.replace(/"/g, '""') : 'Handicraft, Artisanal';
      const price = p.price.toFixed(2);
      const comparePrice = (p.price * 1.5).toFixed(2);
      const imageSrc = p.imageUrl;

      return [
        `"${handle}"`,
        `"${title}"`,
        `"${body}"`,
        `"${vendor}"`,
        '"Digital Goods"',
        `"${type}"`,
        `"${tags}"`,
        'TRUE',
        '"Title"',
        '"Default Title"',
        `"SKU-${p.id.toUpperCase()}"`,
        '0',
        '""',
        '9999',
        '"deny"',
        '"manual"',
        price,
        comparePrice,
        'FALSE',
        'FALSE',
        `"${imageSrc}"`,
        '1',
        '"active"'
      ];
    });

    const csvContent = [headers.join(','), ...rows.map(r => r.join(','))].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.setAttribute("href", url);
    link.setAttribute("download", "shopify_habibis_products.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    setShopifyCopiedCSV(true);
    setTimeout(() => setShopifyCopiedCSV(false), 3000);
  };

  // Shopify Liquid Download Trigger
  const handleDownloadLiquid = () => {
    const code = getLiquidCode();
    const blob = new Blob([code], { type: 'text/plain;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.setAttribute("href", url);
    link.setAttribute("download", "habibis-artisanal-grid.liquid");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleCopyLiquidCode = () => {
    navigator.clipboard.writeText(getLiquidCode());
    setShopifyCopiedLiquid(true);
    setTimeout(() => setShopifyCopiedLiquid(false), 2000);
  };

  // New Product Form state
  const [newTitle, setNewTitle] = useState('');
  const [newPrice, setNewPrice] = useState(25.00);
  const [newCategory, setNewCategory] = useState<'video' | 'digital' | 'asset' | 'live'>('video');
  const [newDescription, setNewDescription] = useState('');
  const [newDuration, setNewDuration] = useState('3 Hours');
  const [newTag, setNewTag] = useState('Sustainable');
  
  // AI generation loading state
  const [isGeneratingDesc, setIsGeneratingDesc] = useState(false);
  const [descError, setDescError] = useState<string | null>(null);

  // Form submission success message
  const [addSuccessMsg, setAddSuccessMsg] = useState(false);

  // AI suggest reply loading states (mapped by feedback ID)
  const [loadingSuggestions, setLoadingSuggestions] = useState<Record<string, boolean>>({});
  const [suggestedReplies, setSuggestedReplies] = useState<Record<string, string>>({});

  // Calculations for Overview stats
  const totalRevenue = orders.reduce((sum, order) => sum + order.amount, 0) + 12500; // base revenue of 12.5k + live orders
  const totalSalesCount = orders.length + 320; // base sales count
  const activeProductsCount = products.length;
  const averageRating = (products.reduce((sum, p) => sum + p.rating, 0) / products.length).toFixed(1);

  // AI Description Generator trigger via Express server /api/generate-description
  const handleGenerateDescription = async () => {
    if (!newTitle) {
      setDescError("Please provide a product title first so the AI knows what to write about.");
      return;
    }
    setIsGeneratingDesc(true);
    setDescError(null);

    try {
      const response = await fetch('/api/generate-description', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title: newTitle,
          category: newCategory,
          price: newPrice
        })
      });

      if (!response.ok) {
        throw new Error('Failed to generate description.');
      }

      const data = await response.json();
      setNewDescription(data.description);
    } catch (err: any) {
      console.warn("AI Description generator failed or unavailable:", err);
      // Fallback friendly draft if server is offline or key missing
      setNewDescription(`A beautifully crafted ${newCategory} masterclass exploring the secrets of "${newTitle}". Designed with high precision, this slow-created guide provides full step-by-step close-up captures, high fidelity worksheets, and lifetime premium support. Perfect for both beginning artisans and master craftsmen looking to deepen their connection with the raw materials.`);
    } finally {
      setIsGeneratingDesc(false);
    }
  };

  // Submit product creation
  const handleProductSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle || !newDescription) return;

    // Hardcoded high resolution placeholder matching categories
    const placeholderImages: Record<string, string> = {
      video: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAnAT1Jjo75AtvpsH5b-cdlTzDZH1qTT7Gads4Od9lFaQzxbWBOwgRiWkf1qL_szSsWdmXa2CvpfkgWTrDIwmwPm6HzmQJjnvLIMGOWtpLSw-rwPz-7IcvSsxbKrEEmx6x42QdoQ3Swnx8hJZBalrc3hAj0BAOi54klmHdmi3DnUXPRYqUIugrE4kxg4YMgKxF_FXPXhRrQXIcXQycTFJcUQ-GUx1M1Wqw0dYyYIxySQ5xRp0Mc4Ao0vVJT5gd_ncVnJvxJ4gmmA1Y',
      digital: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA_62qtQMMzv1d0n7ObKMhNdOEURjo55595ahkf_atV01cIbfpqT1nOU8CYX4oGSXIDA12pGez_fmDXLRKKP7EAe9TGfY5EZnO0VpZiJjh64mkfzaJsDr1qEnBxU0yxElJgYMpFUt1CxRU4MdunmL_SLOHnJd0L9bU6JU8lEYpYZf5BksqrRZgFF0IMVR3zX3u_Zd9lZDhRbaysnscD_jqXR_wZ4e4xG-OKPyivj4BKLN5PTxpagYl3V72l91pjis3fXyMY99UQoD0',
      asset: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAjJSyVhQ3WEwRNoX7bbc1B188EM79KWe-6ZqxvkYAhwjB-qTxVLaZj3ELy5AIDdDdI1fa1plXvFOKQnlvz2FeHpWFeo0OIJ5ZhAIS9J3I36Q1ltcsl3chC3XZiCgiNcvBkOWJoN8epP6bYzGmIMaSdhKFFYmoG7vtdDWjrY5JNGy4muslbVmb-FdUP2GNb8MGK23vCT3Hmjga5B_vTVznsiFgviGYWW2YZbjCdSmdPm8d-7ijypKYf5f_ZN0XubGpM3mO5_VpUktg',
      live: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCWPWU-cqQDNx9axHxZ3siiYJtU5O5fDEZua8IN3sYj-hr6C4fFJpVpD1rwhRXd_d6SBlfdZbwGNVGVXEPth-lmqhMwVqUKhlAiYzunbzr8KWmdfftQyzlk6-t89Nd6OsShSL3ztqf73IAASmefphjlQmpz4xRhZzGaYSTZtk8sAqtagTOfHYFEbmXaT_SxQ4jt-AWZ8cz7Gh9Zh_ti5Qt29i0lZJZNYGpuOOrdQ6P7pDqSsC5yW-RPtCnhntciB8L0SdCnuj8dm2A'
    };

    onAddProduct({
      title: newTitle,
      category: newCategory,
      categoryLabel: newCategory === 'video' ? 'Video Series' : newCategory === 'digital' ? 'PDF Guide' : newCategory === 'asset' ? 'Digital Assets' : 'Live Course',
      tagLabel: newTag,
      price: Number(newPrice),
      creatorName: 'Amara Habib', // Default acting creator
      creatorId: 'amara-habib',
      imageUrl: placeholderImages[newCategory] || placeholderImages.video,
      description: newDescription,
      duration: newDuration,
      chapters: [
        'Preparing and understanding correct workspace layouts.',
        'Selecting the right raw organic ingredients and pigments.',
        'Executing fundamental physical binding structures.',
        'Final review and publishing your craft.'
      ],
      longDescription: `This is a complete premium ${newCategory} edition on "${newTitle}".\n\nDesigned specifically to help independent creators master slow creation techniques. We provide extensive reference files, project guides, color swatches, and continuous feedback loop access.`
    });

    setAddSuccessMsg(true);
    setNewTitle('');
    setNewDescription('');
    setNewPrice(25.00);

    setTimeout(() => {
      setAddSuccessMsg(false);
      setActiveTab('catalog'); // Switch to catalogs list to view the added item!
    }, 2500);
  };

  // Trigger AI Auto-suggest reply for Feedback comments via /api/suggest-reply
  const handleAISuggestReply = async (feedback: Feedback) => {
    setLoadingSuggestions(prev => ({ ...prev, [feedback.id]: true }));

    try {
      const response = await fetch('/api/suggest-reply', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userComment: feedback.comment,
          rating: feedback.rating,
          creatorName: 'Amara Habib'
        })
      });

      if (!response.ok) throw new Error('API reply generation failed.');
      const data = await response.json();
      
      setSuggestedReplies(prev => ({ ...prev, [feedback.id]: data.reply }));
    } catch (err) {
      console.warn("AI reply suggest failed or unavailable:", err);
      // Fallback response
      setSuggestedReplies(prev => ({
        ...prev,
        [feedback.id]: `Thank you so much for your kind words and for supporting independent craftsmanship! Your feedback on this series keeps me inspired.`
      }));
    } finally {
      setLoadingSuggestions(prev => ({ ...prev, [feedback.id]: false }));
    }
  };

  // Submit actual posting of the reply
  const handlePostReplySubmit = (feedbackId: string) => {
    const replyText = suggestedReplies[feedbackId];
    if (!replyText) return;

    onAddFeedbackReply(feedbackId, replyText);
    
    // Clear suggestion state
    setSuggestedReplies(prev => {
      const copy = { ...prev };
      delete copy[feedbackId];
      return copy;
    });
  };

  return (
    <div className="space-y-8 pb-24">
      {/* Dashboard Heading & Tabs */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-b border-[#eae1da] pb-6">
        <div>
          <span className="text-xs uppercase tracking-widest text-[#88726c] font-bold">Amara’s Workspace</span>
          <h1 className="font-serif-display text-3xl font-semibold text-[#1f1b17] flex items-center space-x-2">
            <Sparkles className="w-7 h-7 text-[#99462a]" />
            <span>Artisanal Creator Studio</span>
          </h1>
        </div>

        {/* Tab triggers */}
        <div className="flex bg-[#f5ece5] p-1.5 rounded-full border border-[#eae1da] flex-wrap justify-center sm:justify-start gap-1">
          <button
            onClick={() => setActiveTab('overview')}
            className={`px-3.5 py-2 rounded-full text-[11px] font-semibold uppercase tracking-wider transition-all ${
              activeTab === 'overview'
                ? 'bg-[#99462a] text-[#fff8f4] shadow-sm'
                : 'text-[#55433d] hover:text-[#99462a]'
            }`}
          >
            Overview
          </button>
          <button
            onClick={() => setActiveTab('catalog')}
            className={`px-3.5 py-2 rounded-full text-[11px] font-semibold uppercase tracking-wider transition-all ${
              activeTab === 'catalog'
                ? 'bg-[#99462a] text-[#fff8f4] shadow-sm'
                : 'text-[#55433d] hover:text-[#99462a]'
            }`}
          >
            Catalog ({products.length})
          </button>
          <button
            onClick={() => setActiveTab('feedback')}
            className={`px-3.5 py-2 rounded-full text-[11px] font-semibold uppercase tracking-wider transition-all ${
              activeTab === 'feedback'
                ? 'bg-[#99462a] text-[#fff8f4] shadow-sm'
                : 'text-[#55433d] hover:text-[#99462a]'
            }`}
          >
            Feedback Hub ({feedbacks.length})
          </button>
          <button
            onClick={() => setActiveTab('shopify')}
            className={`px-3.5 py-2 rounded-full text-[11px] font-semibold uppercase tracking-wider transition-all flex items-center space-x-1 ${
              activeTab === 'shopify'
                ? 'bg-[#99462a] text-[#fff8f4] shadow-sm'
                : 'text-[#55433d] hover:text-[#99462a]'
            }`}
          >
            <Store className="w-3.5 h-3.5" />
            <span>Shopify Export</span>
          </button>
        </div>
      </div>

      {/* Tab: OVERVIEW */}
      {activeTab === 'overview' && (
        <div className="space-y-8">
          {/* Stats grid */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-[#fff8f4] border border-[#eae1da] p-6 rounded-2xl space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-[10px] uppercase font-bold tracking-wider text-[#88726c]">Total Revenue</span>
                <DollarSign className="w-5 h-5 text-[#99462a]" />
              </div>
              <span className="block font-serif-display text-2xl sm:text-3xl font-semibold text-[#1f1b17]">
                ${totalRevenue.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
              </span>
              <span className="block text-[10px] text-green-600 font-bold">▲ +12% this month</span>
            </div>

            <div className="bg-[#fff8f4] border border-[#eae1da] p-6 rounded-2xl space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-[10px] uppercase font-bold tracking-wider text-[#88726c]">Active Sales</span>
                <Users className="w-5 h-5 text-[#496455]" />
              </div>
              <span className="block font-serif-display text-2xl sm:text-3xl font-semibold text-[#1f1b17]">
                {totalSalesCount}
              </span>
              <span className="block text-[10px] text-[#88726c]">Conscious supporters</span>
            </div>

            <div className="bg-[#fff8f4] border border-[#eae1da] p-6 rounded-2xl space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-[10px] uppercase font-bold tracking-wider text-[#88726c]">Creations</span>
                <BookOpen className="w-5 h-5 text-[#99462a]" />
              </div>
              <span className="block font-serif-display text-2xl sm:text-3xl font-semibold text-[#1f1b17]">
                {activeProductsCount}
              </span>
              <span className="block text-[10px] text-[#88726c]">Active in hub</span>
            </div>

            <div className="bg-[#fff8f4] border border-[#eae1da] p-6 rounded-2xl space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-[10px] uppercase font-bold tracking-wider text-[#88726c]">Average Rating</span>
                <Award className="w-5 h-5 text-yellow-600" />
              </div>
              <span className="block font-serif-display text-2xl sm:text-3xl font-semibold text-[#1f1b17]">
                {averageRating} ★
              </span>
              <span className="block text-[10px] text-green-600 font-bold">Top 5% of Platform</span>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Recent Orders table */}
            <div className="lg:col-span-8 bg-[#fff8f4] border border-[#eae1da] p-6 rounded-2xl space-y-4">
              <h3 className="font-serif-display text-lg font-bold text-[#1f1b17]">Recent Order Logs</h3>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead>
                    <tr className="border-b border-[#eae1da] text-[#88726c] uppercase tracking-wider">
                      <th className="pb-3 font-semibold">Buyer</th>
                      <th className="pb-3 font-semibold">Digital Product</th>
                      <th className="pb-3 font-semibold">Date</th>
                      <th className="pb-3 font-semibold text-right">Amount</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#f5ece5]">
                    {orders.map((o) => (
                      <tr key={o.id} className="text-[#55433d]">
                        <td className="py-3 flex items-center space-x-2">
                          <div className="w-6 h-6 rounded-full bg-[#dbc1b9] flex items-center justify-center font-bold text-[10px] text-[#1f1b17]">
                            {o.buyerInitials}
                          </div>
                          <span>{o.buyerName}</span>
                        </td>
                        <td className="py-3 max-w-[200px] truncate">{o.contentTitle}</td>
                        <td className="py-3 text-[#88726c]">{o.date}</td>
                        <td className="py-3 text-right font-semibold text-[#99462a]">${o.amount.toFixed(2)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Platform rules / quick setup */}
            <div className="lg:col-span-4 bg-[#fbf2eb] border border-[#dbc1b9] p-6 rounded-2xl space-y-4">
              <h3 className="font-serif-display text-base font-bold text-[#1f1b17] flex items-center space-x-1">
                <Sparkles className="w-4 h-4 text-[#99462a]" />
                <span>AI Creative Helpers</span>
              </h3>
              <p className="text-xs text-[#55433d] leading-relaxed">
                Maximize your reach by using our built-in server-side AI features:
              </p>
              <ul className="space-y-3 text-xs text-[#55433d]">
                <li className="flex items-start space-x-2">
                  <div className="w-4 h-4 rounded-full bg-[#99462a] text-[#fff8f4] flex items-center justify-center text-[9px] font-bold mt-0.5">1</div>
                  <span>Draft beautiful descriptions instantly with our <strong>AI Auto-Suggest description generator</strong> when creating a product.</span>
                </li>
                <li className="flex items-start space-x-2">
                  <div className="w-4 h-4 rounded-full bg-[#99462a] text-[#fff8f4] flex items-center justify-center text-[9px] font-bold mt-0.5">2</div>
                  <span>Reply to reviewers with warm personalized messages with the <strong>AI suggested response generator</strong> in the Feedback tab.</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      )}

      {/* Tab: CATALOG / LIST & ADD */}
      {activeTab === 'catalog' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Current Products list */}
          <div className="lg:col-span-7 space-y-4">
            <h3 className="font-serif-display text-lg font-bold text-[#1f1b17]">Active Portfolio Items</h3>
            
            <div className="grid grid-cols-1 gap-4">
              {products.map((p) => (
                <div key={p.id} className="bg-[#fff8f4] border border-[#eae1da] p-4 rounded-2xl flex items-center justify-between gap-4 group">
                  <div className="flex items-center space-x-4 min-w-0">
                    <div className="w-16 h-16 rounded-xl overflow-hidden bg-[#f5ece5] shrink-0 border border-[#eae1da]">
                      <img src={p.imageUrl} alt={p.title} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                    </div>
                    <div className="min-w-0">
                      <h4 className="font-serif-display text-sm font-bold text-[#1f1b17] truncate">{p.title}</h4>
                      <span className="block text-[10px] text-[#88726c] uppercase font-semibold">{p.categoryLabel} • ${p.price.toFixed(2)}</span>
                      <p className="text-[11px] text-[#55433d]/80 truncate max-w-sm mt-0.5">{p.description}</p>
                    </div>
                  </div>
                  
                  <button
                    onClick={() => onDeleteProduct(p.id)}
                    className="p-2 rounded-full hover:bg-red-50 text-[#88726c] hover:text-red-600 transition-colors shrink-0"
                    title="Delete item"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Add a product Form */}
          <div className="lg:col-span-5 bg-[#fbf2eb] border border-[#dbc1b9] p-6 rounded-2xl space-y-4">
            <h3 className="font-serif-display text-base font-bold text-[#1f1b17] flex items-center space-x-1">
              <Plus className="w-5 h-5 text-[#99462a]" />
              <span>Register new craft</span>
            </h3>

            {addSuccessMsg && (
              <div className="bg-green-100 border border-green-200 text-green-800 p-3 rounded-xl text-xs flex items-center space-x-2">
                <Check className="w-4 h-4 text-green-600" />
                <span>Craft successfully added to our digital directory!</span>
              </div>
            )}

            <form onSubmit={handleProductSubmit} className="space-y-4 text-xs">
              <div className="space-y-1.5">
                <label className="block text-[10px] uppercase font-bold text-[#88726c]">Craft Title</label>
                <input
                  type="text"
                  required
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  placeholder="e.g. Masterclass in Symmetrical Warping"
                  className="w-full px-4 py-2.5 bg-[#fff8f4] border border-[#dbc1b9] rounded-xl focus:outline-none focus:ring-1 focus:ring-[#99462a]"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="block text-[10px] uppercase font-bold text-[#88726c]">Pricing ($)</label>
                  <input
                    type="number"
                    required
                    min={1}
                    value={newPrice}
                    onChange={(e) => setNewPrice(Number(e.target.value))}
                    className="w-full px-4 py-2.5 bg-[#fff8f4] border border-[#dbc1b9] rounded-xl focus:outline-none"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="block text-[10px] uppercase font-bold text-[#88726c]">Category</label>
                  <select
                    value={newCategory}
                    onChange={(e) => setNewCategory(e.target.value as any)}
                    className="w-full px-4 py-2.5 bg-[#fff8f4] border border-[#dbc1b9] rounded-xl focus:outline-none"
                  >
                    <option value="video">Video Series</option>
                    <option value="digital">PDF Guide</option>
                    <option value="asset">Digital Asset</option>
                    <option value="live">Live Course</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="block text-[10px] uppercase font-bold text-[#88726c]">Format / Duration</label>
                  <input
                    type="text"
                    required
                    value={newDuration}
                    onChange={(e) => setNewDuration(e.target.value)}
                    placeholder="e.g. 4.5 Hours video, 120 PNGs"
                    className="w-full px-4 py-2.5 bg-[#fff8f4] border border-[#dbc1b9] rounded-xl focus:outline-none"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="block text-[10px] uppercase font-bold text-[#88726c]">Visual Tag</label>
                  <input
                    type="text"
                    required
                    value={newTag}
                    onChange={(e) => setNewTag(e.target.value)}
                    placeholder="e.g. Organic, Sustainable, Pro"
                    className="w-full px-4 py-2.5 bg-[#fff8f4] border border-[#dbc1b9] rounded-xl focus:outline-none"
                  />
                </div>
              </div>

              {/* Description & AI suggest helper */}
              <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <label className="block text-[10px] uppercase font-bold text-[#88726c]">Craft Description</label>
                  <button
                    type="button"
                    onClick={handleGenerateDescription}
                    disabled={isGeneratingDesc || !newTitle}
                    className="text-[#99462a] hover:text-[#99462a]/85 font-semibold flex items-center space-x-1 hover:underline disabled:opacity-50"
                  >
                    {isGeneratingDesc ? (
                      <>
                        <RefreshCw className="w-3 h-3 animate-spin" />
                        <span>Drafting...</span>
                      </>
                    ) : (
                      <>
                        <Sparkles className="w-3 h-3" />
                        <span>AI Auto-Suggest</span>
                      </>
                    )}
                  </button>
                </div>
                {descError && (
                  <span className="block text-[10px] text-red-600">{descError}</span>
                )}
                <textarea
                  required
                  rows={4}
                  value={newDescription}
                  onChange={(e) => setNewDescription(e.target.value)}
                  placeholder="Explain the poetic and technical aspects of this digital item..."
                  className="w-full px-4 py-2.5 bg-[#fff8f4] border border-[#dbc1b9] rounded-xl focus:outline-none focus:ring-1 focus:ring-[#99462a] placeholder-[#88726c]/40"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-[#99462a] hover:bg-[#99462a]/95 text-[#fff8f4] py-3.5 rounded-full font-semibold uppercase tracking-wider text-[10px] transition-all duration-300"
              >
                Register Craft Item
              </button>
            </form>
          </div>

        </div>
      )}

      {/* Tab: FEEDBACK & AUTO REPLY SUGGEST */}
      {activeTab === 'feedback' && (
        <div className="space-y-6">
          <div className="max-w-3xl space-y-4">
            <h3 className="font-serif-display text-lg font-bold text-[#1f1b17]">Support Q&A Queue</h3>

            {feedbacks.map((fb) => (
              <div key={fb.id} className="bg-[#fff8f4] border border-[#eae1da] p-6 rounded-2xl space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <div className="w-6 h-6 rounded-full bg-[#eae1da] flex items-center justify-center font-bold text-[10px] text-[#55433d]">
                      {fb.username.substring(0, 2).toUpperCase()}
                    </div>
                    <span className="text-xs font-bold text-[#1f1b17]">@{fb.username}</span>
                  </div>
                  <div className="flex space-x-0.5">
                    {Array.from({ length: 5 }).map((_, idx) => (
                      <Star
                        key={idx}
                        className={`w-3.5 h-3.5 ${
                          idx < fb.rating ? 'fill-[#99462a] text-[#99462a]' : 'text-[#dbc1b9]'
                        }`}
                      />
                    ))}
                  </div>
                </div>

                <p className="text-xs text-[#55433d] leading-relaxed italic pr-4 bg-[#fbf2eb] p-3 rounded-xl border border-[#eae1da]/40">
                  "{fb.comment}"
                </p>

                {/* Existing Replies */}
                {fb.replies && fb.replies.length > 0 && (
                  <div className="space-y-2.5 pl-6 border-l-2 border-[#dbc1b9]">
                    {fb.replies.map((rep, idx) => (
                      <div key={idx} className="flex items-start space-x-2 text-xs text-[#55433d]">
                        <CornerDownRight className="w-4 h-4 text-[#88726c] mt-0.5 shrink-0" />
                        <div>
                          <span className="font-bold text-[#99462a]">Amara Habib (Creator):</span>
                          <p className="mt-0.5 leading-relaxed">{rep}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {/* AI suggested action triggers */}
                <div className="pt-2">
                  {suggestedReplies[fb.id] ? (
                    <div className="bg-[#fbf2eb] border border-[#dbc1b9] p-4 rounded-xl space-y-3">
                      <div className="flex items-center justify-between text-[10px] uppercase font-bold text-[#99462a]">
                        <span className="flex items-center space-x-1">
                          <Sparkles className="w-3.5 h-3.5 text-[#99462a]" />
                          <span>Suggested Reply (Gemini Server-Side)</span>
                        </span>
                        <span>In Character Draft</span>
                      </div>
                      <textarea
                        rows={2}
                        value={suggestedReplies[fb.id]}
                        onChange={(e) => {
                          const val = e.target.value;
                          setSuggestedReplies(prev => ({ ...prev, [fb.id]: val }));
                        }}
                        className="w-full p-2.5 text-xs bg-[#fff8f4] border border-[#dbc1b9] rounded-lg focus:outline-none"
                      />
                      <div className="flex items-center space-x-2 justify-end">
                        <button
                          onClick={() => {
                            setSuggestedReplies(prev => {
                              const copy = { ...prev };
                              delete copy[fb.id];
                              return copy;
                            });
                          }}
                          className="px-3 py-1.5 rounded-full hover:bg-red-50 text-red-600 text-[10px] font-bold"
                        >
                          Discard
                        </button>
                        <button
                          onClick={() => handlePostReplySubmit(fb.id)}
                          className="bg-[#496455] hover:bg-[#496455]/95 text-[#fff8f4] px-4 py-1.5 rounded-full text-[10px] font-bold flex items-center space-x-1"
                        >
                          <Check className="w-3 h-3" />
                          <span>Post Reply</span>
                        </button>
                      </div>
                    </div>
                  ) : (
                    <button
                      onClick={() => handleAISuggestReply(fb)}
                      disabled={loadingSuggestions[fb.id]}
                      className="inline-flex items-center space-x-1.5 text-xs font-bold uppercase tracking-wider text-[#99462a] hover:text-[#99462a]/90 hover:underline disabled:opacity-50"
                    >
                      {loadingSuggestions[fb.id] ? (
                        <>
                          <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                          <span>Drafting with Gemini...</span>
                        </>
                      ) : (
                        <>
                          <Sparkles className="w-3.5 h-3.5" />
                          <span>AI Suggested Response</span>
                        </>
                      )}
                    </button>
                  )}
                </div>

              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tab: SHOPIFY EXPORTER */}
      {activeTab === 'shopify' && (
        <div className="space-y-8 animation-fade-in">
          {/* Section description */}
          <div className="bg-gradient-to-br from-[#99462a]/10 via-transparent to-[#496455]/5 border border-[#eae1da] p-6 rounded-3xl space-y-3">
            <div className="flex items-center space-x-2 text-[#99462a]">
              <Store className="w-6 h-6" />
              <h3 className="font-serif-display text-xl font-bold text-[#1f1b17]">Exportador de Canal Shopify</h3>
            </div>
            <p className="text-xs text-[#55433d] leading-relaxed max-w-3xl">
              ¡Lleva el estilo artesanal de <strong>Habibis</strong> directamente a tu tienda Shopify! Este espacio de integración te permite preparar archivos listos para importar. Configura la estética de tu tema, genera el código Liquid de plantillas responsivas y exporta tu catálogo de productos completo en formato CSV compatible con Shopify.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Left Column - Customizer & Live Theme Grid Mockup */}
            <div className="lg:col-span-6 space-y-6">
              
              {/* Visual Configurator */}
              <div className="bg-[#fff8f4] border border-[#eae1da] p-6 rounded-2xl space-y-4 shadow-sm">
                <h4 className="font-serif-display text-sm font-bold text-[#1f1b17] flex items-center space-x-2 pb-2 border-b border-[#f5ece5]">
                  <Settings className="w-4 h-4 text-[#99462a]" />
                  <span>Configuración Visual del Tema</span>
                </h4>

                <div className="grid grid-cols-3 gap-4">
                  <div className="space-y-1">
                    <label className="block text-[10px] uppercase font-bold text-[#88726c]">Color de Acento</label>
                    <div className="flex items-center space-x-2">
                      <input
                        type="color"
                        value={shopifyThemeAccent}
                        onChange={(e) => setShopifyThemeAccent(e.target.value)}
                        className="w-8 h-8 rounded border border-gray-300 cursor-pointer"
                      />
                      <span className="text-[10px] font-mono text-[#55433d]">{shopifyThemeAccent}</span>
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="block text-[10px] uppercase font-bold text-[#88726c]">Color Fondo</label>
                    <div className="flex items-center space-x-2">
                      <input
                        type="color"
                        value={shopifyThemeBg}
                        onChange={(e) => setShopifyThemeBg(e.target.value)}
                        className="w-8 h-8 rounded border border-gray-300 cursor-pointer"
                      />
                      <span className="text-[10px] font-mono text-[#55433d]">{shopifyThemeBg}</span>
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="block text-[10px] uppercase font-bold text-[#88726c]">Color Texto</label>
                    <div className="flex items-center space-x-2">
                      <input
                        type="color"
                        value={shopifyThemeText}
                        onChange={(e) => setShopifyThemeText(e.target.value)}
                        className="w-8 h-8 rounded border border-gray-300 cursor-pointer"
                      />
                      <span className="text-[10px] font-mono text-[#55433d]">{shopifyThemeText}</span>
                    </div>
                  </div>
                </div>

                {/* Accent Presets */}
                <div className="pt-2">
                  <span className="block text-[10px] uppercase font-bold text-[#88726c] mb-1.5">Paletas Preestablecidas (Artisanal Palettes)</span>
                  <div className="flex gap-2">
                    {[
                      { name: 'Clay Terracotta', accent: '#99462a', bg: '#fff8f4', text: '#1f1b17' },
                      { name: 'Sartorial Sage', accent: '#496455', bg: '#f4f6f4', text: '#111e16' },
                      { name: 'Ochre Sand', accent: '#bfa054', bg: '#fffdf9', text: '#211c12' },
                      { name: 'Midnight Charcoal', accent: '#99462a', bg: '#141414', text: '#eaeaea' }
                    ].map((palette) => (
                      <button
                        key={palette.name}
                        type="button"
                        onClick={() => {
                          setShopifyThemeAccent(palette.accent);
                          setShopifyThemeBg(palette.bg);
                          setShopifyThemeText(palette.text);
                        }}
                        className="px-2.5 py-1 text-[10px] font-medium border border-[#eae1da] rounded-lg hover:border-[#99462a] transition-all bg-[#fff8f4] text-[#55433d]"
                      >
                        {palette.name}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Dynamic Theme Mockup Grid */}
              <div 
                className="border border-[#eae1da] rounded-2xl p-6 space-y-4 shadow-sm transition-colors duration-300"
                style={{ backgroundColor: shopifyThemeBg, color: shopifyThemeText }}
              >
                <div className="text-center space-y-1">
                  <span className="text-[9px] uppercase tracking-widest font-bold" style={{ color: shopifyThemeAccent }}>
                    VISTA PREVIA DEL TEMA SHOPIFY
                  </span>
                  <h5 className="font-serif-display text-lg font-bold">Catálogo de Alta Resolución</h5>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  {products.slice(0, 2).map(p => (
                    <div key={p.id} className="bg-white border border-[#eae1da] rounded-xl overflow-hidden flex flex-col justify-between" style={{ color: '#1f1b17' }}>
                      <div className="h-28 bg-[#f5ece5]">
                        <img src={p.imageUrl} alt={p.title} className="w-full h-full object-cover" />
                      </div>
                      <div className="p-3 space-y-1">
                        <span className="text-[8px] uppercase font-extrabold tracking-wider" style={{ color: shopifyThemeAccent }}>
                          {p.categoryLabel}
                        </span>
                        <h6 className="font-serif-display text-xs font-bold truncate text-[#1f1b17]">{p.title}</h6>
                        <div className="flex justify-between items-center pt-1 border-t border-[#f5ece5] mt-1">
                          <span className="text-xs font-bold" style={{ color: shopifyThemeAccent }}>${p.price.toFixed(2)}</span>
                          <span className="text-[8px] uppercase font-bold text-gray-400">Ver</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

            </div>

            {/* Right Column - File Downloader widgets */}
            <div className="lg:col-span-6 space-y-6">
              
              {/* Card 1: CSV Catalog File */}
              <div className="bg-[#fff8f4] border border-[#eae1da] p-6 rounded-2xl space-y-4 shadow-sm">
                <div className="flex justify-between items-start">
                  <div className="space-y-1">
                    <span className="inline-flex items-center space-x-1 text-[9px] font-bold text-[#496455] bg-[#ccead6] px-2 py-0.5 rounded-full uppercase">
                      <FileSpreadsheet className="w-3 h-3" />
                      <span>Catálogo de Productos</span>
                    </span>
                    <h4 className="font-serif-display text-base font-bold text-[#1f1b17]">CSV de Productos de Shopify</h4>
                  </div>
                  <FileSpreadsheet className="w-8 h-8 text-[#496455]" />
                </div>
                <p className="text-xs text-[#55433d] leading-relaxed">
                  Exporta todos tus productos activos en este panel en un archivo CSV formateado con las columnas oficiales de Shopify. Incluye imágenes con hosting seguro de Google, precios, descripciones de masterclass y configuraciones de envío digital.
                </p>

                <button
                  onClick={handleDownloadShopifyCSV}
                  className="w-full bg-[#496455] hover:bg-[#496455]/95 text-[#fff8f4] py-3 rounded-xl font-bold uppercase tracking-wider text-[11px] flex items-center justify-center space-x-2 transition-all shadow-sm"
                >
                  {shopifyCopiedCSV ? (
                    <>
                      <Check className="w-4 h-4 text-green-300" />
                      <span>¡CSV Descargado Exitosamente!</span>
                    </>
                  ) : (
                    <>
                      <Download className="w-4 h-4" />
                      <span>Descargar CSV para Shopify ({products.length} Items)</span>
                    </>
                  )}
                </button>
              </div>

              {/* Card 2: Liquid Theme Customizer Section */}
              <div className="bg-[#fff8f4] border border-[#eae1da] p-6 rounded-2xl space-y-4 shadow-sm">
                <div className="flex justify-between items-start">
                  <div className="space-y-1">
                    <span className="inline-flex items-center space-x-1 text-[9px] font-bold text-[#99462a] bg-[#f9e9e4] px-2 py-0.5 rounded-full uppercase">
                      <Code2 className="w-3 h-3" />
                      <span>Shopify Liquid 2.0</span>
                    </span>
                    <h4 className="font-serif-display text-base font-bold text-[#1f1b17]">Sección Liquid: habibis-grid.liquid</h4>
                  </div>
                  <Code2 className="w-8 h-8 text-[#99462a]" />
                </div>
                <p className="text-xs text-[#55433d] leading-relaxed">
                  Crea una sección de cuadrícula responsiva nativa para temas modernos de Shopify (Dawn, Sense, etc.). Este fragmento de código inyectará el diseño con el color de acento <span className="font-bold" style={{ color: shopifyThemeAccent }}>{shopifyThemeAccent}</span> de forma dinámica.
                </p>

                {/* Small Code Preview block */}
                <div className="bg-gray-900 rounded-xl p-3 text-[10px] font-mono text-gray-300 overflow-x-auto max-h-32">
                  <pre>{`{% comment %} Habibis Section {% endcomment %}
<div class="habibis-section" style="background: ${shopifyThemeBg}">
  <h2 style="color: ${shopifyThemeAccent}">{{ section.settings.heading }}</h2>
  <!-- Grid rendering logic -->
</div>`}</pre>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <button
                    onClick={handleCopyLiquidCode}
                    className="bg-white border border-[#dbc1b9] hover:bg-[#fbf2eb] text-[#55433d] py-2.5 rounded-xl font-bold uppercase tracking-wider text-[10px] flex items-center justify-center space-x-1.5 transition-all"
                  >
                    {shopifyCopiedLiquid ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-green-600" />
                        <span>¡Copiado!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>Copiar Código</span>
                      </>
                    )}
                  </button>
                  <button
                    onClick={handleDownloadLiquid}
                    className="bg-[#99462a] hover:bg-[#99462a]/95 text-[#fff8f4] py-2.5 rounded-xl font-bold uppercase tracking-wider text-[10px] flex items-center justify-center space-x-1.5 transition-all"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Descargar .liquid</span>
                  </button>
                </div>
              </div>

              {/* Card 3: Tutorial on how to upload */}
              <div className="bg-[#fbf2eb] border border-[#dbc1b9] p-6 rounded-2xl space-y-4">
                <h4 className="font-serif-display text-sm font-bold text-[#1f1b17] flex items-center space-x-2">
                  <HelpCircle className="w-4 h-4 text-[#99462a]" />
                  <span>Guía para Subir a Shopify (Paso a Paso)</span>
                </h4>

                <ol className="space-y-3.5 text-xs text-[#55433d]">
                  <li className="flex items-start space-x-2">
                    <span className="w-5 h-5 bg-[#99462a] text-[#fff8f4] rounded-full flex items-center justify-center text-[10px] font-extrabold shrink-0 mt-0.5">1</span>
                    <div>
                      <strong className="text-[#1f1b17]">Sube tus Productos:</strong>
                      <p className="mt-0.5 text-[11px] leading-relaxed">
                        Ve a tu Administrador de Shopify &gt; <strong className="font-semibold text-stone-800">Productos</strong> &gt; haz clic en <strong className="font-semibold text-stone-800">Importar</strong> y selecciona el archivo <span className="font-mono text-[#99462a]">shopify_habibis_products.csv</span> que descargaste arriba.
                      </p>
                    </div>
                  </li>

                  <li className="flex items-start space-x-2">
                    <span className="w-5 h-5 bg-[#99462a] text-[#fff8f4] rounded-full flex items-center justify-center text-[10px] font-extrabold shrink-0 mt-0.5">2</span>
                    <div>
                      <strong className="text-[#1f1b17]">Instala la Plantilla del Tema:</strong>
                      <p className="mt-0.5 text-[11px] leading-relaxed">
                        Ve a tu Administrador de Shopify &gt; <strong className="font-semibold text-stone-800">Canales de Venta (Online Store)</strong> &gt; <strong className="font-semibold text-stone-800">Temas</strong> &gt; <strong className="font-semibold text-stone-800">Editar Código</strong>. En la carpeta de <strong className="font-semibold text-[#496455]">Sections</strong>, crea un nuevo archivo llamado <span className="font-mono text-[#99462a]">habibis-grid.liquid</span> y pega nuestro código inyectable.
                      </p>
                    </div>
                  </li>

                  <li className="flex items-start space-x-2">
                    <span className="w-5 h-5 bg-[#99462a] text-[#fff8f4] rounded-full flex items-center justify-center text-[10px] font-extrabold shrink-0 mt-0.5">3</span>
                    <div>
                      <strong className="text-[#1f1b17]">Agrega la sección en tu Personalizador:</strong>
                      <p className="mt-0.5 text-[11px] leading-relaxed">
                        Abre el Personalizador de Temas de Shopify, selecciona <strong className="font-semibold text-stone-800">Añadir Sección</strong> en cualquier plantilla, escribe <strong className="italic text-stone-800">"Habibis Artisanal Grid"</strong>, ¡y listo! Tus productos y diseño lucirán idénticos a Habibis.
                      </p>
                    </div>
                  </li>
                </ol>
              </div>

            </div>

          </div>
        </div>
      )}

    </div>
  );
};
