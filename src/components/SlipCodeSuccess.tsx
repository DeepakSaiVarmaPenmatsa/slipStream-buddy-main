import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { CheckCircle2, Copy, Share2, ArrowLeft } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

interface SlipCodeSuccessProps {
  code: string;
  onBack: () => void;
}

const SlipCodeSuccess: React.FC<SlipCodeSuccessProps> = ({ code, onBack }) => {
  const { toast } = useToast();

  const handleCopy = () => {
    navigator.clipboard.writeText(code);
    toast({
      title: 'Copied!',
      description: 'Slip code copied to clipboard',
    });
  };

  const handleShare = () => {
    const message = `Your workshop slip code is: ${code}\n\nUse this code to verify and accept the delivery.`;
    if (navigator.share) {
      navigator.share({ title: 'Workshop Slip Code', text: message });
    } else {
      navigator.clipboard.writeText(message);
      toast({
        title: 'Copied!',
        description: 'Share message copied to clipboard',
      });
    }
  };

  return (
    <div className="min-h-[60vh] flex items-center justify-center animate-fade-in">
      <Card className="w-full max-w-md text-center shadow-medium">
        <CardContent className="p-8 space-y-6">
          <div className="w-20 h-20 rounded-full bg-success/10 flex items-center justify-center mx-auto">
            <CheckCircle2 className="h-10 w-10 text-success" />
          </div>

          <div className="space-y-2">
            <h2 className="text-2xl font-bold">Slip Created Successfully!</h2>
            <p className="text-muted-foreground">
              Share this code with the workshop owner
            </p>
          </div>

          <div className="py-6">
            <p className="text-sm text-muted-foreground mb-2">Slip Code</p>
            <p className="slip-code text-2xl font-mono tracking-[0.3em] bg-muted p-4 rounded-xl">
              {code}
            </p>
          </div>

          <div className="flex gap-3">
            <Button variant="outline" className="flex-1" onClick={handleCopy}>
              <Copy className="h-4 w-4 mr-2" />
              Copy Code
            </Button>
            <Button variant="accent" className="flex-1" onClick={handleShare}>
              <Share2 className="h-4 w-4 mr-2" />
              Share
            </Button>
          </div>

          <Button variant="ghost" onClick={onBack} className="w-full">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Create Another Slip
          </Button>
        </CardContent>
      </Card>
    </div>
  );
};

export default SlipCodeSuccess;
