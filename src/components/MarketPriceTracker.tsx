import { useState, useMemo, useEffect } from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, TrendingDown, Minus, Search, IndianRupee, BarChart3 } from 'lucide-react';
import { getMarketPrices, getPriceHistory, getStates, getUniqueCrops, CropPrice } from '@/data/marketPrices';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

interface MarketPriceTrackerProps {
  locationState?: string;
}

const MarketPriceTracker = ({ locationState }: MarketPriceTrackerProps) => {
  const [selectedState, setSelectedState] = useState(locationState || '');
  const [selectedCrop, setSelectedCrop] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [chartCrop, setChartCrop] = useState('Rice');


  useEffect(() => {
    if (locationState) setSelectedState(locationState);
  }, [locationState]);

  const states = getStates();
  const uniqueCrops = getUniqueCrops();
  const allPrices = useMemo(() => getMarketPrices(selectedState || undefined), [selectedState]);
  const priceHistory = useMemo(() => getPriceHistory(chartCrop), [chartCrop]);

  const filteredPrices = useMemo(() => {
    return allPrices.filter(p => {
      if (selectedCrop && p.crop !== selectedCrop) return false;
      if (searchQuery) {
        const q = searchQuery.toLowerCase();
        return p.crop.toLowerCase().includes(q) || p.mandi.toLowerCase().includes(q) || p.variety.toLowerCase().includes(q);
      }
      return true;
    }).slice(0, 20);
  }, [allPrices, selectedCrop, searchQuery]);

  const TrendIcon = ({ trend }: { trend: string }) => {
    if (trend === 'up') return <TrendingUp className="w-4 h-4 text-primary" />;
    if (trend === 'down') return <TrendingDown className="w-4 h-4 text-destructive" />;
    return <Minus className="w-4 h-4 text-muted-foreground" />;
  };

  return (
    <section id="market-prices" className="py-20 bg-gradient-to-b from-muted/30 to-background">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 bg-secondary/10 px-4 py-2 rounded-full mb-4">
            <IndianRupee className="w-4 h-4 text-secondary" />
            <span className="text-sm font-semibold text-secondary">Live Mandi Prices</span>
          </div>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground mb-4">
            Market Price Tracker
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Track real-time crop prices across Indian mandis. Compare rates and find the best market for your produce.
          </p>
        </motion.div>

        {/* Filters */}
        <div className="max-w-5xl mx-auto mb-8 flex flex-wrap gap-3 items-center">
          <div className="relative flex-1 min-w-[200px]">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search crops or mandis..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-card border border-border rounded-xl pl-10 pr-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30"
            />
          </div>
          <select
            value={selectedState}
            onChange={(e) => setSelectedState(e.target.value)}
            className="bg-card border border-border rounded-xl px-4 py-2.5 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/30"
          >
            <option value="">All States</option>
            {states.map(s => <option key={s} value={s}>{s}</option>)}
          </select>
          <select
            value={selectedCrop}
            onChange={(e) => setSelectedCrop(e.target.value)}
            className="bg-card border border-border rounded-xl px-4 py-2.5 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/30"
          >
            <option value="">All Crops</option>
            {uniqueCrops.map(c => <option key={c} value={c}>{c}</option>)}
          </select>
        </div>

        <div className="max-w-5xl mx-auto grid lg:grid-cols-3 gap-8">
          {/* Price Table */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-2 bg-card rounded-2xl border border-border shadow-card overflow-hidden"
          >
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-border bg-muted/50">
                    <th className="text-left px-4 py-3 font-semibold text-foreground">Crop</th>
                    <th className="text-left px-4 py-3 font-semibold text-foreground hidden sm:table-cell">Mandi</th>
                    <th className="text-right px-4 py-3 font-semibold text-foreground">Price (₹/Q)</th>
                    <th className="text-right px-4 py-3 font-semibold text-foreground">Trend</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredPrices.map((price, i) => (
                    <motion.tr
                      key={price.id}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: i * 0.03 }}
                      className="border-b border-border/50 hover:bg-muted/30 transition-colors cursor-pointer"
                      onClick={() => setChartCrop(price.crop)}
                    >
                      <td className="px-4 py-3">
                        <p className="font-medium text-foreground">{price.crop}</p>
                        <p className="text-xs text-muted-foreground">{price.variety}</p>
                      </td>
                      <td className="px-4 py-3 text-muted-foreground hidden sm:table-cell">
                        <p>{price.mandi}</p>
                        <p className="text-xs">{price.state}</p>
                      </td>
                      <td className="px-4 py-3 text-right">
                        <p className="font-semibold text-foreground">₹{price.modalPrice.toLocaleString()}</p>
                        <p className="text-xs text-muted-foreground">₹{price.minPrice.toLocaleString()} - ₹{price.maxPrice.toLocaleString()}</p>
                      </td>
                      <td className="px-4 py-3 text-right">
                        <div className="flex items-center justify-end gap-1">
                          <TrendIcon trend={price.trend} />
                          <span className={`text-xs font-medium ${price.trend === 'up' ? 'text-primary' : price.trend === 'down' ? 'text-destructive' : 'text-muted-foreground'}`}>
                            {price.changePercent > 0 ? '+' : ''}{price.changePercent}%
                          </span>
                        </div>
                      </td>
                    </motion.tr>
                  ))}
                </tbody>
              </table>
            </div>
          </motion.div>

          {/* Price Chart */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-card rounded-2xl border border-border shadow-card p-5"
          >
            <div className="flex items-center gap-2 mb-4">
              <BarChart3 className="w-5 h-5 text-primary" />
              <h3 className="font-display text-lg font-semibold text-foreground">{chartCrop} Price Trend</h3>
            </div>
            <p className="text-xs text-muted-foreground mb-4">12-month price trend (₹ per Quintal)</p>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={priceHistory}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                  <XAxis dataKey="date" tick={{ fontSize: 11, fill: 'hsl(var(--muted-foreground))' }} />
                  <YAxis tick={{ fontSize: 11, fill: 'hsl(var(--muted-foreground))' }} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: 'hsl(var(--card))',
                      border: '1px solid hsl(var(--border))',
                      borderRadius: '8px',
                      fontSize: '12px',
                    }}
                    formatter={(value: number) => [`₹${value.toLocaleString()}`, 'Price']}
                  />
                  <Line type="monotone" dataKey="price" stroke="hsl(var(--primary))" strokeWidth={2} dot={{ r: 3, fill: 'hsl(var(--primary))' }} />
                </LineChart>
              </ResponsiveContainer>
            </div>

            {/* Quick crop selector */}
            <div className="mt-4 flex flex-wrap gap-2">
              {['Rice', 'Wheat', 'Cotton', 'Onion', 'Tomato'].map(c => (
                <button
                  key={c}
                  onClick={() => setChartCrop(c)}
                  className={`text-xs px-3 py-1.5 rounded-full border transition-colors ${
                    chartCrop === c
                      ? 'bg-primary text-primary-foreground border-primary'
                      : 'bg-background border-border text-muted-foreground hover:border-primary/50'
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default MarketPriceTracker;
