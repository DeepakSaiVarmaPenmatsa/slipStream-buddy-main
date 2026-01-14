import React from 'react';
import { Slip, formatDate, formatCurrency, getStatusColor } from '@/lib/slipUtils';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { X, Check, CreditCard, Copy, Share2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

interface SlipDetailProps {
  slip: Slip;
  onClose: () => void;
  onAccept?: () => void;
  onReject?: () => void;
  onPay?: () => void;
  isWorkshopView?: boolean;
}

const SlipDetail: React.FC<SlipDetailProps> = ({
  slip,
  onClose,
  onAccept,
  onReject,
  onPay,
  isWorkshopView = false,
}) => {
  const { toast } = useToast();

  const handleCopyCode = () => {
    navigator.clipboard.writeText(slip.code);
    toast({
      title: 'Copied!',
      description: 'Slip code copied to clipboard',
    });
  };

  const handleShare = () => {
    const message = `Workshop Slip: ${slip.code}\nTotal: ${formatCurrency(slip.totalAmount)}\nItems: ${slip.items.length}`;
    if (navigator.share) {
      navigator.share({ title: 'Workshop Slip', text: message });
    } else {
      navigator.clipboard.writeText(message);
      toast({
        title: 'Copied!',
        description: 'Slip details copied to clipboard',
      });
    }
  };

  return (
    <div className="fixed inset-0 bg-foreground/20 backdrop-blur-sm flex items-center justify-center p-4 z-50 animate-fade-in">
      <Card className="w-full max-w-2xl max-h-[90vh] overflow-auto bg-card shadow-medium animate-scale-in">
        <CardHeader className="sticky top-0 bg-card z-10 border-b border-border">
          <div className="flex items-center justify-between">
            <div className="space-y-1">
              <CardTitle className="text-xl">Slip Details</CardTitle>
              <div className="flex items-center gap-2">
                <span className="slip-code">{slip.code}</span>
                <Button variant="ghost" size="icon" onClick={handleCopyCode}>
                  <Copy className="h-4 w-4" />
                </Button>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Badge
                variant="outline"
                className={`${getStatusColor(slip.status)} capitalize`}
              >
                {slip.status}
              </Badge>
              <Button variant="ghost" size="icon" onClick={onClose}>
                <X className="h-5 w-5" />
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent className="p-6 space-y-6">
          {/* Info Grid */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1">
              <p className="text-sm text-muted-foreground">Company</p>
              <p className="font-medium">{slip.companyName}</p>
            </div>
            <div className="space-y-1">
              <p className="text-sm text-muted-foreground">Workshop</p>
              <p className="font-medium">{slip.workshopName}</p>
            </div>
            <div className="space-y-1">
              <p className="text-sm text-muted-foreground">Contact</p>
              <p className="font-medium">{slip.workshopPhone}</p>
            </div>
            <div className="space-y-1">
              <p className="text-sm text-muted-foreground">Date</p>
              <p className="font-medium">{formatDate(slip.createdAt)}</p>
            </div>
          </div>

          {/* Items Table */}
          <div className="rounded-lg border border-border overflow-hidden">
            <Table>
              <TableHeader>
                <TableRow className="bg-muted/50">
                  <TableHead>Item</TableHead>
                  <TableHead className="text-center">Qty</TableHead>
                  <TableHead className="text-center">Unit</TableHead>
                  <TableHead className="text-right">Rate</TableHead>
                  <TableHead className="text-right">Amount</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {slip.items.map((item) => (
                  <TableRow key={item.id}>
                    <TableCell className="font-medium">{item.name}</TableCell>
                    <TableCell className="text-center">{item.quantity}</TableCell>
                    <TableCell className="text-center">{item.unit}</TableCell>
                    <TableCell className="text-right">
                      {formatCurrency(item.rate)}
                    </TableCell>
                    <TableCell className="text-right font-medium">
                      {formatCurrency(item.quantity * item.rate)}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>

          {/* Total */}
          <div className="flex items-center justify-between p-4 bg-muted/50 rounded-lg">
            <span className="text-lg font-medium">Total Amount</span>
            <span className="text-2xl font-bold">{formatCurrency(slip.totalAmount)}</span>
          </div>

          {/* Notes */}
          {slip.notes && (
            <div className="p-4 bg-muted/30 rounded-lg">
              <p className="text-sm text-muted-foreground mb-1">Notes</p>
              <p>{slip.notes}</p>
            </div>
          )}

          {/* Actions */}
          <div className="flex flex-wrap gap-3 pt-4 border-t border-border">
            {!isWorkshopView && (
              <Button variant="outline" onClick={handleShare} className="flex-1">
                <Share2 className="h-4 w-4 mr-2" />
                Share Slip
              </Button>
            )}

            {isWorkshopView && slip.status === 'pending' && (
              <>
                <Button
                  variant="destructive"
                  onClick={onReject}
                  className="flex-1"
                >
                  <X className="h-4 w-4 mr-2" />
                  Reject
                </Button>
                <Button
                  variant="success"
                  onClick={onAccept}
                  className="flex-1"
                >
                  <Check className="h-4 w-4 mr-2" />
                  Accept
                </Button>
              </>
            )}

            {isWorkshopView && slip.status === 'accepted' && (
              <Button variant="accent" onClick={onPay} className="flex-1">
                <CreditCard className="h-4 w-4 mr-2" />
                Pay {formatCurrency(slip.totalAmount)}
              </Button>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default SlipDetail;
