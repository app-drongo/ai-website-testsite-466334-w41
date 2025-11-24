'use client';

import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Zap, Shield, Smartphone, BarChart3, Users, Clock } from 'lucide-react';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';

const DEFAULT_FEATURES = {
  title: 'Powerful Features Built for You',
  subtitle: 'Everything you need to succeed, all in one comprehensive platform',
  ctaText: 'Explore All Features',
  ctaHref: '/features',
  features: [
    {
      icon: 'Zap',
      title: 'Lightning Fast Performance',
      description:
        'Experience blazing-fast speeds with our optimized infrastructure and cutting-edge technology stack.',
      badge: 'Performance',
    },
    {
      icon: 'Shield',
      title: 'Enterprise Security',
      description:
        'Bank-level security protocols protect your data with end-to-end encryption and advanced threat detection.',
      badge: 'Security',
    },
    {
      icon: 'Smartphone',
      title: 'Mobile-First Design',
      description:
        'Seamlessly access all features across devices with our responsive, mobile-optimized interface.',
      badge: 'Mobile',
    },
    {
      icon: 'BarChart3',
      title: 'Advanced Analytics',
      description:
        'Make data-driven decisions with comprehensive insights and real-time performance metrics.',
      badge: 'Analytics',
    },
    {
      icon: 'Users',
      title: 'Team Collaboration',
      description:
        'Work together efficiently with real-time collaboration tools and seamless team management features.',
      badge: 'Collaboration',
    },
    {
      icon: 'Clock',
      title: '24/7 Support',
      description:
        'Get help whenever you need it with our round-the-clock expert support team and comprehensive documentation.',
      badge: 'Support',
    },
  ],
} as const;

type FeaturesProps = Partial<typeof DEFAULT_FEATURES>;

const iconMap = {
  Zap,
  Shield,
  Smartphone,
  BarChart3,
  Users,
  Clock,
};

export default function Features(props: FeaturesProps) {
  const config = { ...DEFAULT_FEATURES, ...props };
  const navigate = useSmartNavigation();

  const handleCTAClick = () => {
    navigate(config.ctaHref);
  };

  return (
    <section id="features" className="bg-background text-foreground py-20 lg:py-32">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            <span data-editable="title">{config.title}</span>
          </h2>
          <p className="text-lg sm:text-xl text-muted-foreground leading-relaxed">
            <span data-editable="subtitle">{config.subtitle}</span>
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3 mb-16">
          {config.features.map((feature, idx) => {
            const IconComponent = iconMap[feature.icon as keyof typeof iconMap];

            return (
              <Card
                key={idx}
                className="bg-card text-card-foreground border-border hover:bg-accent/5 transition-all duration-300 group"
              >
                <CardContent className="p-8">
                  {/* Icon and Badge */}
                  <div className="flex items-center justify-between mb-6">
                    <div className="bg-primary/10 text-primary p-3 rounded-lg group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-300">
                      {IconComponent && <IconComponent className="w-6 h-6" />}
                    </div>
                    <Badge variant="secondary" className="bg-secondary text-secondary-foreground">
                      <span data-editable={`features[${idx}].badge`}>{feature.badge}</span>
                    </Badge>
                  </div>

                  {/* Content */}
                  <h3 className="text-xl font-semibold mb-4 group-hover:text-primary transition-colors duration-300">
                    <span data-editable={`features[${idx}].title`}>{feature.title}</span>
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    <span data-editable={`features[${idx}].description`}>
                      {feature.description}
                    </span>
                  </p>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* CTA Section */}
        <div className="text-center">
          <Button
            onClick={handleCTAClick}
            size="lg"
            className="bg-primary text-primary-foreground hover:bg-primary/90 px-8 py-6 text-lg font-medium transition-all duration-300 hover:scale-105"
            data-editable-href="ctaHref"
            data-href={config.ctaHref}
          >
            <span data-editable="ctaText">{config.ctaText}</span>
          </Button>
        </div>
      </div>
    </section>
  );
}
