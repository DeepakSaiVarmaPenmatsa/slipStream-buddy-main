import React from 'react';
import { Slip, formatDate, formatCurrency, getStatusColor } from '@/lib/slipUtils';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Package, Calendar, Phone, Building2 } from 'lucide-react';

interface SlipCardProps {
  slip: Slip;
  onClick?: () => void;
  showWorkshop?: boolean;
}

const SlipCard: React.FC<SlipCardProps> = ({ slip, onClick, showWorkshop = true }) => {
  return (
    <Card
      className="card-hover cursor-pointer border-border/50 bg-card"
      onClick={onClick}
    >
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between">
          <div>
            <p className="slip-code text-sm">{slip.code}</p>
          </div>
          <Badge
            variant="outline"
            className={`${getStatusColor(slip.status)} capitalize font-medium`}
          >
            {slip.status}
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="space-y-3">
        {showWorkshop && (
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Building2 className="h-4 w-4" />
            <span>{slip.workshopName}</span>
          </div>
        )}
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Phone className="h-4 w-4" />
          <span>{slip.workshopPhone}</span>
        </div>
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Package className="h-4 w-4" />
          <span>{slip.items.length} items</span>
        </div>
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Calendar className="h-4 w-4" />
          <span>{formatDate(slip.createdAt)}</span>
        </div>
        <div className="pt-3 border-t border-border">
          <div className="flex items-center justify-between">
            <span className="text-sm text-muted-foreground">Total Amount</span>
            <span className="text-lg font-bold text-foreground">
              {formatCurrency(slip.totalAmount)}
            </span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default SlipCard;
