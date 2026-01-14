import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Search, QrCode } from 'lucide-react';
import { useSlips } from '@/context/SlipContext';
import { Slip } from '@/lib/slipUtils';

interface VerifySlipFormProps {
  onSlipFound: (slip: Slip) => void;
  onNotFound: () => void;
}

const VerifySlipForm: React.FC<VerifySlipFormProps> = ({ onSlipFound, onNotFound }) => {
  const { getSlipByCode } = useSlips();
  const [code, setCode] = useState('');
  const [isSearching, setIsSearching] = useState(false);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!code.trim()) return;

    setIsSearching(true);
    
    // Simulate network delay
    await new Promise((resolve) => setTimeout(resolve, 500));

    const slip = getSlipByCode(code.trim());
    setIsSearching(false);

    if (slip) {
      onSlipFound(slip);
    } else {
      onNotFound();
    }
  };

  return (
    <Card className="w-full max-w-md mx-auto shadow-medium">
      <CardHeader className="text-center">
        <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
          <QrCode className="h-8 w-8 text-primary" />
        </div>
        <CardTitle className="text-xl">Verify Slip Code</CardTitle>
        <p className="text-sm text-muted-foreground mt-2">
          Enter the slip code shared by the supplier
        </p>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSearch} className="space-y-4">
          <Input
            placeholder="e.g., WS-A1B2-C3D4"
            value={code}
            onChange={(e) => setCode(e.target.value.toUpperCase())}
            className="text-center font-mono text-lg tracking-wider h-14"
          />
          <Button
            type="submit"
            className="w-full"
            size="lg"
            disabled={isSearching || !code.trim()}
          >
            {isSearching ? (
              <span className="animate-pulse">Searching...</span>
            ) : (
              <>
                <Search className="h-4 w-4 mr-2" />
                Verify Slip
              </>
            )}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
};

export default VerifySlipForm;
