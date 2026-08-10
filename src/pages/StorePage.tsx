import { useState } from 'react'
import { PageHeader, MetricCard, Card, StatusBadge, EmptyState } from '@/components/ui'
import {
  Package,
  ShoppingCart,
  DollarSign,
  Users,
  Plus,
  Search,
  Filter,
  ExternalLink,
  Edit,
} from 'lucide-react'

interface Product {
  id: string
  name: string
  category: string
  price: string
  stock: string
  status: 'published' | 'draft' | 'review'
  statusLabel: string
  emoji: string
  gradient: string
  salesCount: number
}

const sampleProducts: Product[] = [
  {
    id: '1',
    name: 'Oceans Vinyl LP (Limited Edition)',
    category: 'Physical Vinyl',
    price: '$35.00',
    stock: '42 left',
    status: 'published',
    statusLabel: 'Active',
    emoji: '💿',
    gradient: 'from-[#4c1d95] to-[#06b6d4]',
    salesCount: 158,
  },
  {
    id: '2',
    name: 'Lagos Nights Heavyweight Hoodie',
    category: 'Apparel & Merch',
    price: '$65.00',
    stock: '18 left',
    status: 'published',
    statusLabel: 'Active',
    emoji: '🧥',
    gradient: 'from-[#831843] to-[#7c3aed]',
    salesCount: 84,
  },
  {
    id: '3',
    name: 'Campus Pro Drum Kit & Stems Vol. 1',
    category: 'Digital Download',
    price: '$29.99',
    stock: 'Digital (Unlimited)',
    status: 'published',
    statusLabel: 'Active',
    emoji: '🥁',
    gradient: 'from-[#065f46] to-[#0284c7]',
    salesCount: 210,
  },
  {
    id: '4',
    name: 'VIP Backstage Pass & Meet Bundle',
    category: 'Experience & Pass',
    price: '$120.00',
    stock: '5 left',
    status: 'published',
    statusLabel: 'Low Stock',
    emoji: '🎟️',
    gradient: 'from-[#78350f] to-[#b45309]',
    salesCount: 25,
  },
  {
    id: '5',
    name: 'Signed Album Cover Art Print',
    category: 'Posters & Art',
    price: '$45.00',
    stock: '0 (Sold Out)',
    status: 'draft',
    statusLabel: 'Draft',
    emoji: '🎨',
    gradient: 'from-[#312e81] to-[#4338ca]',
    salesCount: 50,
  },
  {
    id: '6',
    name: 'Acoustic Master Stems Pack (FLAC)',
    category: 'Digital Audio',
    price: '$19.99',
    stock: 'Digital (Unlimited)',
    status: 'published',
    statusLabel: 'Active',
    emoji: '🎵',
    gradient: 'from-[#1e1b4b] to-[#06b6d4]',
    salesCount: 112,
  },
]

export function StorePage() {
  const [searchTerm, setSearchTerm] = useState('')
  const [categoryFilter, setCategoryFilter] = useState('all')

  const filteredProducts = sampleProducts.filter((p) => {
    const matchesSearch = p.name.toLowerCase().includes(searchTerm.toLowerCase()) || p.category.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory = categoryFilter === 'all' || p.category.toLowerCase().includes(categoryFilter.toLowerCase())
    return matchesSearch && matchesCategory
  })

  return (
    <div className="space-y-5">
      <PageHeader
        title="Store"
        subtitle="Sell products, merch, and digital goods"
        actions={
          <button className="c9-btn c9-btn-primary flex items-center gap-1.5">
            <Plus className="w-3.5 h-3.5" />
            Add Product
          </button>
        }
      />

      {/* 4 Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
        <MetricCard label="Products" value="18" delta="+3 new this month" deltaPositive={true} icon={Package} />
        <MetricCard label="Orders" value="342" delta="18.2% vs last month" deltaPositive={true} icon={ShoppingCart} />
        <MetricCard label="Revenue" value="$6.4K" delta="22.5% vs last month" deltaPositive={true} icon={DollarSign} />
        <MetricCard label="Customers" value="218" delta="15.4% vs last month" deltaPositive={true} icon={Users} />
      </div>

      {/* Filter and Search Toolbar */}
      <Card flush className="p-3 bg-panel-2/40">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="relative flex-1 min-w-[220px]">
            <Search className="w-3.5 h-3.5 absolute left-3 top-2.5 text-muted" />
            <input
              type="text"
              placeholder="Search product name, merch type, or SKU..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full h-8 bg-panel border border-line rounded-[8px] pl-9 pr-3 text-xs outline-none focus:border-primary/50 text-foreground placeholder:text-muted"
            />
          </div>

          <div className="flex items-center gap-2">
            <Filter className="w-3.5 h-3.5 text-muted" />
            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              className="bg-panel border border-line rounded-[8px] px-2.5 py-1 text-xs text-foreground outline-none cursor-pointer"
            >
              <option value="all">All Categories</option>
              <option value="vinyl">Vinyl & Physical</option>
              <option value="apparel">Apparel & Merch</option>
              <option value="digital">Digital Downloads</option>
              <option value="experience">Experiences</option>
            </select>
          </div>
        </div>
      </Card>

      {/* Product Grid */}
      {filteredProducts.length === 0 ? (
        <Card>
          <EmptyState
            icon={Package}
            title="No Products Match Filter"
            description="No items found in your store catalog matching the search query or category filter."
            action={
              <button onClick={() => { setSearchTerm(''); setCategoryFilter('all'); }} className="c9-btn c9-btn-primary">
                Clear Filters
              </button>
            }
          />
        </Card>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredProducts.map((product) => (
            <div
              key={product.id}
              className="c9-card group hover:border-primary/50 transition-all flex flex-col justify-between"
            >
              <div>
                {/* Product Image / Banner with Emoji */}
                <div
                  className={`w-full h-36 rounded-xl bg-gradient-to-br ${product.gradient} border border-line/50 grid place-items-center relative overflow-hidden mb-3.5 shadow-inner`}
                >
                  <span className="text-5xl group-hover:scale-110 transition-transform duration-300">
                    {product.emoji}
                  </span>
                  <div className="absolute top-2.5 right-2.5">
                    <StatusBadge status={product.status} label={product.statusLabel} />
                  </div>
                  <div className="absolute bottom-2.5 left-2.5 px-2 py-0.5 rounded-md bg-black/40 backdrop-blur-md text-[9px] text-white/90 border border-white/10 font-medium">
                    {product.category}
                  </div>
                </div>

                {/* Name & Details */}
                <div className="space-y-1 mb-3">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="font-bold text-xs text-foreground group-hover:text-cyan transition-colors line-clamp-1">
                      {product.name}
                    </h3>
                  </div>
                  <div className="flex items-center justify-between text-[10px]">
                    <span className="text-muted">Stock: <b className="text-foreground">{product.stock}</b></span>
                    <span className="text-muted"><b className="text-foreground">{product.salesCount}</b> sold</span>
                  </div>
                </div>
              </div>

              {/* Price & Actions Footer */}
              <div className="pt-3 border-t border-line flex items-center justify-between mt-1">
                <span className="text-base font-extrabold text-foreground">{product.price}</span>
                <div className="flex items-center gap-1.5">
                  <button
                    className="p-1.5 bg-panel border border-line rounded-lg hover:bg-panel-2 text-muted hover:text-foreground transition-colors"
                    title="Edit Product"
                  >
                    <Edit className="w-3.5 h-3.5" />
                  </button>
                  <button
                    className="p-1.5 bg-panel border border-line rounded-lg hover:bg-panel-2 text-muted hover:text-foreground transition-colors"
                    title="View Store Page"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
