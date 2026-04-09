import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { motion } from 'motion/react';

interface RiskProfileFormProps {
  onSubmit: (data: any) => void;
}

export const RiskProfileForm: React.FC<RiskProfileFormProps> = ({ onSubmit }) => {
  const [formData, setFormData] = useState({
    name: '',
    age: '',
    monthlyIncome: '',
    savings: '',
    investmentAmount: '',
    duration: '',
    goals: '',
    riskTolerance: 'medium',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSelectChange = (name: string, value: string) => {
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <Card className="max-w-2xl mx-auto border-none shadow-xl bg-white/80 backdrop-blur-md">
        <CardHeader>
          <CardTitle className="text-3xl font-bold tracking-tight text-slate-900">Investor Risk Profiling</CardTitle>
          <CardDescription className="text-slate-500">
            Tell us about your financial situation and goals so we can tailor your investment recommendations.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="name">Full Name</Label>
                <Input id="name" name="name" placeholder="John Doe" required value={formData.name} onChange={handleChange} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="age">Age</Label>
                <Input id="age" name="age" type="number" placeholder="30" required value={formData.age} onChange={handleChange} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="monthlyIncome">Monthly Income ($)</Label>
                <Input id="monthlyIncome" name="monthlyIncome" type="number" placeholder="5000" required value={formData.monthlyIncome} onChange={handleChange} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="savings">Total Savings ($)</Label>
                <Input id="savings" name="savings" type="number" placeholder="20000" required value={formData.savings} onChange={handleChange} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="investmentAmount">Amount to Invest ($)</Label>
                <Input id="investmentAmount" name="investmentAmount" type="number" placeholder="5000" required value={formData.investmentAmount} onChange={handleChange} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="duration">Investment Duration (Years)</Label>
                <Input id="duration" name="duration" type="number" placeholder="5" required value={formData.duration} onChange={handleChange} />
              </div>
              <div className="space-y-2 md:col-span-2">
                <Label htmlFor="goals">Financial Goals</Label>
                <Input id="goals" name="goals" placeholder="Retirement, Buying a house, etc." required value={formData.goals} onChange={handleChange} />
              </div>
              <div className="space-y-2 md:col-span-2">
                <Label htmlFor="riskTolerance">Risk Tolerance</Label>
                <Select value={formData.riskTolerance} onValueChange={(v) => handleSelectChange('riskTolerance', v)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select your risk tolerance" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="low">Low (Conservative)</SelectItem>
                    <SelectItem value="medium">Medium (Moderate)</SelectItem>
                    <SelectItem value="high">High (Aggressive)</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <Button type="submit" className="w-full h-12 text-lg font-semibold bg-indigo-600 hover:bg-indigo-700 transition-colors">
              Generate My Investment Plan
            </Button>
          </form>
        </CardContent>
      </Card>
    </motion.div>
  );
};
