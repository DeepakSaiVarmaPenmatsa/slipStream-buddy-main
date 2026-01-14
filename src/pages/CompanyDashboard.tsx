import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Plus, FileText, BarChart3, LogOut } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useSlips } from '@/context/SlipContext';
import DashboardStats from '@/components/DashboardStats';
import SlipCard from '@/components/SlipCard';
import SlipDetail from '@/components/SlipDetail';
import CreateSlipForm from '@/components/CreateSlipForm';
import SlipCodeSuccess from '@/components/SlipCodeSuccess';
import { Slip } from '@/lib/slipUtils';

const CompanyDashboard: React.FC = () => {
  const navigate = useNavigate();
  const { slips } = useSlips();
  const [activeTab, setActiveTab] = useState('slips');
  const [selectedSlip, setSelectedSlip] = useState<Slip | null>(null);
  const [createdCode, setCreatedCode] = useState<string | null>(null);

  const handleSlipCreated = (code: string) => {
    setCreatedCode(code);
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-card/80 backdrop-blur-xl border-b border-border">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-primary flex items-center justify-center">
              <FileText className="h-5 w-5 text-primary-foreground" />
            </div>
            <div>
              <h1 className="font-bold text-lg">SlipManager</h1>
              <p className="text-xs text-muted-foreground">Company Portal</p>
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
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <TabsList className="bg-muted/50">
              <TabsTrigger value="slips" className="gap-2">
                <FileText className="h-4 w-4" />
                <span className="hidden sm:inline">All Slips</span>
              </TabsTrigger>
              <TabsTrigger value="create" className="gap-2">
                <Plus className="h-4 w-4" />
                <span className="hidden sm:inline">Create Slip</span>
              </TabsTrigger>
              <TabsTrigger value="reports" className="gap-2">
                <BarChart3 className="h-4 w-4" />
                <span className="hidden sm:inline">Reports</span>
              </TabsTrigger>
            </TabsList>
          </div>

          {/* Stats */}
          <DashboardStats />

          {/* Slips Tab */}
          <TabsContent value="slips" className="space-y-4">
            <h2 className="text-xl font-semibold">Recent Slips</h2>
            {slips.length === 0 ? (
              <div className="text-center py-12 text-muted-foreground">
                <FileText className="h-12 w-12 mx-auto mb-4 opacity-50" />
                <p>No slips created yet</p>
                <Button
                  variant="link"
                  onClick={() => setActiveTab('create')}
                  className="mt-2"
                >
                  Create your first slip
                </Button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {slips.map((slip, index) => (
                  <div
                    key={slip.id}
                    className="animate-fade-in"
                    style={{ animationDelay: `${index * 50}ms` }}
                  >
                    <SlipCard slip={slip} onClick={() => setSelectedSlip(slip)} />
                  </div>
                ))}
              </div>
            )}
          </TabsContent>

          {/* Create Tab */}
          <TabsContent value="create">
            {createdCode ? (
              <SlipCodeSuccess
                code={createdCode}
                onBack={() => setCreatedCode(null)}
              />
            ) : (
              <CreateSlipForm onSuccess={handleSlipCreated} />
            )}
          </TabsContent>

          {/* Reports Tab */}
          <TabsContent value="reports" className="space-y-6">
            <h2 className="text-xl font-semibold">Monthly Summary</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="p-6 bg-card rounded-xl border border-border">
                <h3 className="font-medium mb-4">Slip Status Breakdown</h3>
                <div className="space-y-3">
                  {['pending', 'accepted', 'paid', 'rejected'].map((status) => {
                    const count = slips.filter((s) => s.status === status).length;
                    const percentage = slips.length > 0 ? (count / slips.length) * 100 : 0;
                    return (
                      <div key={status} className="space-y-1">
                        <div className="flex justify-between text-sm">
                          <span className="capitalize">{status}</span>
                          <span>{count}</span>
                        </div>
                        <div className="h-2 bg-muted rounded-full overflow-hidden">
                          <div
                            className={`h-full transition-all duration-500 ${
                              status === 'pending'
                                ? 'bg-amber-500'
                                : status === 'accepted'
                                ? 'bg-blue-500'
                                : status === 'paid'
                                ? 'bg-green-500'
                                : 'bg-red-500'
                            }`}
                            style={{ width: `${percentage}%` }}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
              <div className="p-6 bg-card rounded-xl border border-border">
                <h3 className="font-medium mb-4">Top Workshops</h3>
                <div className="space-y-3">
                  {Array.from(new Set(slips.map((s) => s.workshopName))).map(
                    (workshop, i) => {
                      const workshopSlips = slips.filter((s) => s.workshopName === workshop);
                      const total = workshopSlips.reduce((sum, s) => sum + s.totalAmount, 0);
                      return (
                        <div
                          key={workshop}
                          className="flex items-center justify-between p-3 bg-muted/50 rounded-lg"
                        >
                          <div className="flex items-center gap-3">
                            <span className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center text-xs font-medium">
                              {i + 1}
                            </span>
                            <span className="font-medium">{workshop}</span>
                          </div>
                          <span className="text-sm text-muted-foreground">
                            {workshopSlips.length} slips
                          </span>
                        </div>
                      );
                    }
                  )}
                </div>
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </main>

      {/* Slip Detail Modal */}
      {selectedSlip && (
        <SlipDetail slip={selectedSlip} onClose={() => setSelectedSlip(null)} />
      )}
    </div>
  );
};

export default CompanyDashboard;
