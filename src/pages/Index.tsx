import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import {
  Building2,
  Wrench,
  FileText,
  QrCode,
  CreditCard,
  BarChart3,
  ArrowRight,
  CheckCircle2,
} from 'lucide-react';

const Index: React.FC = () => {
  const navigate = useNavigate();

  const features = [
    {
      icon: FileText,
      title: 'Digital Slips',
      description: 'Create and manage supply slips digitally with auto-generated unique codes',
    },
    {
      icon: QrCode,
      title: 'Easy Verification',
      description: 'Workshop owners verify slips instantly using simple code lookup',
    },
    {
      icon: CreditCard,
      title: 'Integrated Payments',
      description: 'Accept payments directly through the platform with secure gateway',
    },
    {
      icon: BarChart3,
      title: 'Reports & Analytics',
      description: 'Monthly summaries and insights to track your business performance',
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23000000' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }}
        />
        <div className="container mx-auto px-4 py-20 md:py-32 relative">
          <div className="max-w-3xl mx-auto text-center space-y-6 animate-fade-in">
            <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium">
              <CheckCircle2 className="h-4 w-4" />
              Digital Slip Management Made Simple
            </div>
            <h1 className="text-4xl md:text-6xl font-bold tracking-tight">
              Streamline Your{' '}
              <span className="gradient-text">Workshop Supplies</span>
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
              Eliminate paper-based slips. Create, verify, and track supply deliveries
              digitally with unique codes and integrated payments.
            </p>
          </div>

          {/* Role Selection Cards */}
          <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto mt-12">
            <Card
              className="group card-hover cursor-pointer border-2 border-transparent hover:border-primary/30 animate-fade-in"
              style={{ animationDelay: '100ms' }}
              onClick={() => navigate('/company')}
            >
              <CardContent className="p-8 text-center space-y-4">
                <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto group-hover:scale-110 transition-transform duration-300">
                  <Building2 className="h-8 w-8 text-primary" />
                </div>
                <h2 className="text-2xl font-bold">Company Owner</h2>
                <p className="text-muted-foreground">
                  Create supply slips, add items with quantities, generate unique codes
                  and share with workshops
                </p>
                <Button variant="default" className="w-full group-hover:bg-primary/90">
                  Enter as Company
                  <ArrowRight className="h-4 w-4 ml-2 group-hover:translate-x-1 transition-transform" />
                </Button>
              </CardContent>
            </Card>

            <Card
              className="group card-hover cursor-pointer border-2 border-transparent hover:border-accent/30 animate-fade-in"
              style={{ animationDelay: '200ms' }}
              onClick={() => navigate('/workshop')}
            >
              <CardContent className="p-8 text-center space-y-4">
                <div className="w-16 h-16 rounded-2xl bg-accent/10 flex items-center justify-center mx-auto group-hover:scale-110 transition-transform duration-300">
                  <Wrench className="h-8 w-8 text-accent" />
                </div>
                <h2 className="text-2xl font-bold">Workshop Owner</h2>
                <p className="text-muted-foreground">
                  Verify slips using codes, accept deliveries, and complete payments
                  through integrated gateway
                </p>
                <Button variant="accent" className="w-full">
                  Enter as Workshop
                  <ArrowRight className="h-4 w-4 ml-2 group-hover:translate-x-1 transition-transform" />
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Everything You Need</h2>
            <p className="text-muted-foreground max-w-xl mx-auto">
              A complete solution for managing supply chain between companies and workshops
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <Card
                key={feature.title}
                className="card-hover animate-fade-in"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <CardContent className="p-6 space-y-3">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                    <feature.icon className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="font-semibold text-lg">{feature.title}</h3>
                  <p className="text-sm text-muted-foreground">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 border-t border-border">
        <div className="container mx-auto px-4 text-center text-sm text-muted-foreground">
          <p>© 2024 SlipManager. Streamlining workshop supply management.</p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
