import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { QrCode, FileText, History, LogOut } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useSlips } from '@/context/SlipContext';
import { useToast } from '@/hooks/use-toast';
import VerifySlipForm from '@/components/VerifySlipForm';
import SlipCard from '@/components/SlipCard';
import SlipDetail from '@/components/SlipDetail';
import { Slip } from '@/lib/slipUtils';
import PayButton from "@/components/PayButton";


const WorkshopDashboard: React.FC = () => {
  const navigate = useNavigate();
  const { slips, updateSlipStatus } = useSlips();
  const { toast } = useToast();
  const [activeTab, setActiveTab] = useState('verify');
  const [selectedSlip, setSelectedSlip] = useState<Slip | null>(null);

  // Filter slips for this workshop (in real app, would be based on auth)
  const workshopSlips = slips.filter((s) => s.workshopName === 'Sharma Auto Works');

  const handleSlipFound = (slip: Slip) => {
    setSelectedSlip(slip);
  };

  const handleNotFound = () => {
    toast({
      title: 'Slip Not Found',
      description: 'No slip found with this code. Please check and try again.',
      variant: 'destructive',
    });
  };

  const handleAccept = () => {
    if (selectedSlip) {
      updateSlipStatus(selectedSlip.id, 'accepted');
      toast({
        title: 'Slip Accepted',
        description: 'The slip has been accepted successfully.',
      });
      setSelectedSlip({ ...selectedSlip, status: 'accepted' });
    }
  };

  const handleReject = () => {
    if (selectedSlip) {
      updateSlipStatus(selectedSlip.id, 'rejected');
      toast({
        title: 'Slip Rejected',
        description: 'The slip has been rejected.',
        variant: 'destructive',
      });
      setSelectedSlip(null);
    }
  };

  const handlePay = () => {
    if (selectedSlip) {
      // In real app, this would open payment gateway
      toast({
        title: 'Payment Gateway',
        description: 'Redirecting to payment...',
      });
      setTimeout(() => {
        updateSlipStatus(selectedSlip.id, 'paid');
        toast({
          title: 'Payment Successful',
          description: 'Your payment has been processed.',
        });
        setSelectedSlip({ ...selectedSlip, status: 'paid' });
      }, 1500);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-card/80 backdrop-blur-xl border-b border-border">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-accent flex items-center justify-center">
              <QrCode className="h-5 w-5 text-accent-foreground" />
            </div>
            <div>
              <h1 className="font-bold text-lg">SlipManager</h1>
              <p className="text-xs text-muted-foreground">Workshop Portal</p>
            </div>
          </div>
          <Button variant="ghost" size="sm" onClick={() => navigate('/')}>
            <LogOut className="h-4 w-4 mr-2" />
            Exit
          </Button>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-6">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="bg-muted/50">
            <TabsTrigger value="verify" className="gap-2">
              <QrCode className="h-4 w-4" />
              <span className="hidden sm:inline">Verify Slip</span>
            </TabsTrigger>
            <TabsTrigger value="pending" className="gap-2">
              <FileText className="h-4 w-4" />
              <span className="hidden sm:inline">Pending</span>
            </TabsTrigger>
            <TabsTrigger value="history" className="gap-2">
              <History className="h-4 w-4" />
              <span className="hidden sm:inline">History</span>
            </TabsTrigger>
          </TabsList>

          {/* Verify Tab */}
          <TabsContent value="verify" className="space-y-6">
            <div className="text-center mb-8">
              <h2 className="text-2xl font-bold mb-2">Verify Supplier Slip</h2>
              <p className="text-muted-foreground">
                Enter the slip code to view and accept deliveries
              </p>
            </div>
            <VerifySlipForm onSlipFound={handleSlipFound} onNotFound={handleNotFound} />
          </TabsContent>

          {/* Pending Tab */}
          <TabsContent value="pending" className="space-y-4">
            <h2 className="text-xl font-semibold">Pending Slips</h2>
            {workshopSlips.filter((s) => s.status === 'pending' || s.status === 'accepted').length ===
            0 ? (
              <div className="text-center py-12 text-muted-foreground">
                <FileText className="h-12 w-12 mx-auto mb-4 opacity-50" />
                <p>No pending slips</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {workshopSlips
                  .filter((s) => s.status === 'pending' || s.status === 'accepted')
                  .map((slip, index) => (
                    <div
                      key={slip.id}
                      className="animate-fade-in"
                      style={{ animationDelay: `${index * 50}ms` }}
                    >
                      <SlipCard
                        slip={slip}
                        onClick={() => setSelectedSlip(slip)}
                        showWorkshop={false}
                      />
                    </div>
                  ))}
              </div>
            )}
          </TabsContent>

          {/* History Tab */}
          <TabsContent value="history" className="space-y-4">
            <h2 className="text-xl font-semibold">Slip History</h2>
            {workshopSlips.length === 0 ? (
              <div className="text-center py-12 text-muted-foreground">
                <History className="h-12 w-12 mx-auto mb-4 opacity-50" />
                <p>No slip history</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {workshopSlips.map((slip, index) => (
                  <div
                    key={slip.id}
                    className="animate-fade-in"
                    style={{ animationDelay: `${index * 50}ms` }}
                  >
                    <SlipCard
                      slip={slip}
                      onClick={() => setSelectedSlip(slip)}
                      showWorkshop={false}
                    />
                  </div>
                ))}
              </div>
            )}
          </TabsContent>
        </Tabs>
      </main>

      {/* Slip Detail Modal */}
      {selectedSlip && (
        <SlipDetail
          slip={selectedSlip}
          onClose={() => setSelectedSlip(null)}
          onAccept={handleAccept}
          onReject={handleReject}
          onPay={handlePay}
          isWorkshopView
        />
      )}
    </div>
  );
};

export default WorkshopDashboard;
