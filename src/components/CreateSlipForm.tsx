import React, { useState } from 'react';
import { SlipItem, calculateTotal, formatCurrency } from '@/lib/slipUtils';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Plus, Trash2, Package } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { useSlips } from '@/context/SlipContext';

interface CreateSlipFormProps {
  onSuccess: (code: string) => void;
}

const CreateSlipForm: React.FC<CreateSlipFormProps> = ({ onSuccess }) => {
  const { addSlip } = useSlips();
  const { toast } = useToast();

  const [workshopName, setWorkshopName] = useState('');
  const [workshopPhone, setWorkshopPhone] = useState('');
  const [notes, setNotes] = useState('');
  const [items, setItems] = useState<SlipItem[]>([
    { id: '1', name: '', quantity: 1, unit: 'pcs', rate: 0 },
  ]);

  const addItem = () => {
    setItems([
      ...items,
      { id: Date.now().toString(), name: '', quantity: 1, unit: 'pcs', rate: 0 },
    ]);
  };

  const removeItem = (id: string) => {
    if (items.length > 1) {
      setItems(items.filter((item) => item.id !== id));
    }
  };

  const updateItem = (id: string, field: keyof SlipItem, value: string | number) => {
    setItems(
      items.map((item) =>
        item.id === id ? { ...item, [field]: value } : item
      )
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Validation
    if (!workshopName.trim() || !workshopPhone.trim()) {
      toast({
        title: 'Missing Information',
        description: 'Please fill in workshop details',
        variant: 'destructive',
      });
      return;
    }

    const validItems = items.filter((item) => item.name.trim() && item.quantity > 0);
    if (validItems.length === 0) {
      toast({
        title: 'No Items',
        description: 'Please add at least one item',
        variant: 'destructive',
      });
      return;
    }

    const total = calculateTotal(validItems);

    const newSlip = addSlip({
      companyName: 'Steel Solutions Pvt Ltd', // Would come from auth context
      workshopName,
      workshopPhone,
      items: validItems,
      totalAmount: total,
      status: 'pending',
      notes: notes.trim() || undefined,
    });

    toast({
      title: 'Slip Created!',
      description: `Code: ${newSlip.code}`,
    });

    onSuccess(newSlip.code);
  };

  const total = calculateTotal(items.filter((item) => item.name.trim() && item.quantity > 0));

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Workshop Details */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Workshop Details</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="workshopName">Workshop Name</Label>
              <Input
                id="workshopName"
                placeholder="Enter workshop name"
                value={workshopName}
                onChange={(e) => setWorkshopName(e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="workshopPhone">Phone Number</Label>
              <Input
                id="workshopPhone"
                placeholder="+91 98765 43210"
                value={workshopPhone}
                onChange={(e) => setWorkshopPhone(e.target.value)}
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Items */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle className="text-lg flex items-center gap-2">
            <Package className="h-5 w-5" />
            Supply Items
          </CardTitle>
          <Button type="button" variant="outline" size="sm" onClick={addItem}>
            <Plus className="h-4 w-4 mr-1" />
            Add Item
          </Button>
        </CardHeader>
        <CardContent className="space-y-4">
          {items.map((item, index) => (
            <div
              key={item.id}
              className="grid grid-cols-12 gap-3 p-4 bg-muted/30 rounded-lg animate-fade-in"
            >
              <div className="col-span-12 md:col-span-4 space-y-1">
                <Label className="text-xs text-muted-foreground">Item Name</Label>
                <Input
                  placeholder="e.g., Hex Bolts M10"
                  value={item.name}
                  onChange={(e) => updateItem(item.id, 'name', e.target.value)}
                />
              </div>
              <div className="col-span-4 md:col-span-2 space-y-1">
                <Label className="text-xs text-muted-foreground">Quantity</Label>
                <Input
                  type="number"
                  min="1"
                  value={item.quantity}
                  onChange={(e) =>
                    updateItem(item.id, 'quantity', parseInt(e.target.value) || 0)
                  }
                />
              </div>
              <div className="col-span-4 md:col-span-2 space-y-1">
                <Label className="text-xs text-muted-foreground">Unit</Label>
                <Input
                  placeholder="pcs"
                  value={item.unit}
                  onChange={(e) => updateItem(item.id, 'unit', e.target.value)}
                />
              </div>
              <div className="col-span-4 md:col-span-3 space-y-1">
                <Label className="text-xs text-muted-foreground">Rate (₹)</Label>
                <Input
                  type="number"
                  min="0"
                  value={item.rate}
                  onChange={(e) =>
                    updateItem(item.id, 'rate', parseFloat(e.target.value) || 0)
                  }
                />
              </div>
              <div className="col-span-12 md:col-span-1 flex items-end justify-end">
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  onClick={() => removeItem(item.id)}
                  disabled={items.length === 1}
                  className="text-destructive hover:text-destructive"
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Notes */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Additional Notes</CardTitle>
        </CardHeader>
        <CardContent>
          <Textarea
            placeholder="Any special instructions or notes..."
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            rows={3}
          />
        </CardContent>
      </Card>

      {/* Summary & Submit */}
      <div className="flex items-center justify-between p-6 bg-card rounded-xl border border-border shadow-soft">
        <div>
          <p className="text-sm text-muted-foreground">Total Amount</p>
          <p className="text-3xl font-bold">{formatCurrency(total)}</p>
        </div>
        <Button type="submit" variant="accent" size="lg">
          Generate Slip
        </Button>
      </div>
    </form>
  );
};

export default CreateSlipForm;
