import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, Legend } from 'recharts';
import { TrendingUp, TrendingDown, Shield, Target, Zap, MessageSquare } from 'lucide-react';
import { motion } from 'motion/react';

interface DashboardProps {
  analysis: any;
  marketTrending: any[];
}

const COLORS = ['#6366f1', '#8b5cf6', '#ec4899', '#f43f5e', '#f59e0b', '#10b981'];

export const Dashboard: React.FC<DashboardProps> = ({ analysis, marketTrending }) => {
  const chartData = analysis.recommendations.map((rec: any) => ({
    name: rec.assetName,
    value: rec.allocation,
  }));

  const growthData = [
    { name: 'Year 1', growth: analysis.projectedGrowth.year1 },
    { name: 'Year 3', growth: analysis.projectedGrowth.year3 },
    { name: 'Year 5', growth: analysis.projectedGrowth.year5 },
  ];

  return (
    <div className="space-y-8 pb-12">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="bg-gradient-to-br from-indigo-500 to-indigo-600 text-white border-none shadow-lg">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium opacity-80 uppercase tracking-wider">Portfolio Risk Score</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-4xl font-bold">{analysis.riskScore}/100</div>
            <p className="text-xs mt-2 opacity-80">Based on your profiling and asset selection</p>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-emerald-500 to-emerald-600 text-white border-none shadow-lg">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium opacity-80 uppercase tracking-wider">Expected Annual Return</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-4xl font-bold">{analysis.recommendations[0]?.expectedReturn || '8.5%'}</div>
            <p className="text-xs mt-2 opacity-80">Projected based on historical performance</p>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-amber-500 to-amber-600 text-white border-none shadow-lg">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium opacity-80 uppercase tracking-wider">Diversification Level</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-4xl font-bold">High</div>
            <p className="text-xs mt-2 opacity-80">Spread across {analysis.recommendations.length} asset classes</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <Card className="border-none shadow-md bg-white">
          <CardHeader>
            <CardTitle className="text-xl font-bold text-slate-800 flex items-center gap-2">
              <Shield className="w-5 h-5 text-indigo-500" />
              Optimal Asset Allocation
            </CardTitle>
          </CardHeader>
          <CardContent className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={chartData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {chartData.map((entry: any, index: number) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="border-none shadow-md bg-white">
          <CardHeader>
            <CardTitle className="text-xl font-bold text-slate-800 flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-emerald-500" />
              Projected Portfolio Growth
            </CardTitle>
          </CardHeader>
          <CardContent className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={growthData}>
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="growth" fill="#10b981" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <h3 className="text-2xl font-bold text-slate-800">Recommended Assets</h3>
          {analysis.recommendations.map((rec: any, i: number) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.1 }}
            >
              <Card className="border-none shadow-sm hover:shadow-md transition-shadow bg-white overflow-hidden">
                <div className="flex flex-col md:flex-row">
                  <div className="w-full md:w-1/4 bg-slate-50 p-6 flex flex-col items-center justify-center border-r border-slate-100">
                    <div className="text-2xl font-bold text-indigo-600">{rec.symbol}</div>
                    <div className="text-xs text-slate-500 text-center mt-1">{rec.assetName}</div>
                    <Badge variant="secondary" className="mt-3 bg-indigo-100 text-indigo-700 hover:bg-indigo-100">
                      {rec.allocation}% Allocation
                    </Badge>
                  </div>
                  <CardContent className="flex-1 p-6">
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <h4 className="font-bold text-slate-800">Why this asset?</h4>
                        <p className="text-sm text-slate-600 mt-1 leading-relaxed">{rec.reason}</p>
                      </div>
                      <Badge className={rec.riskLevel.toLowerCase() === 'low' ? 'bg-emerald-100 text-emerald-700' : rec.riskLevel.toLowerCase() === 'high' ? 'bg-rose-100 text-rose-700' : 'bg-amber-100 text-amber-700'}>
                        {rec.riskLevel} Risk
                      </Badge>
                    </div>
                  </CardContent>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>

        <div className="space-y-6">
          <h3 className="text-2xl font-bold text-slate-800">Market Trends</h3>
          <Card className="border-none shadow-md bg-white">
            <CardContent className="p-0">
              {marketTrending.map((asset, i) => (
                <div key={i} className={`p-4 flex items-center justify-between ${i !== marketTrending.length - 1 ? 'border-bottom border-slate-100' : ''}`}>
                  <div>
                    <div className="font-bold text-slate-800">{asset.symbol}</div>
                    <div className="text-xs text-slate-500">{asset.name}</div>
                  </div>
                  <div className="text-right">
                    <div className="font-medium text-slate-800">${asset.price}</div>
                    <div className={`text-xs flex items-center justify-end gap-1 ${asset.trend === 'up' ? 'text-emerald-600' : 'text-rose-600'}`}>
                      {asset.trend === 'up' ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                      {asset.change}%
                    </div>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card className="border-none shadow-md bg-indigo-900 text-white">
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <Zap className="w-5 h-5 text-amber-400" />
                AI Insight
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm opacity-90 leading-relaxed">
                {analysis.summary}
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};
