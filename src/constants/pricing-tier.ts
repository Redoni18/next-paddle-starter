export interface Tier {
  name: string;
  id: 'starter' | 'pro' | 'advanced';
  icon: string;
  description: string;
  features: string[];
  featured: boolean;
  priceId: Record<string, string>;
}

export const PricingTier: Tier[] = [
  {
    name: 'Starter',
    id: 'starter',
    icon: '/assets/icons/price-tiers/free-icon.svg',
    description: 'Ideal for parents who want to use AI to generate course content for their children.',
    features: ['3 courses per month', 'Whiteboard mode'],
    featured: false,
    priceId: { month: 'pri_01kep0vfw9fancsyg5d6zcaepj'},
  },
  {
    name: 'Pro',
    id: 'pro',
    icon: '/assets/icons/price-tiers/basic-icon.svg',
    description: 'Ideal for parents who want to use AI to generate course content for their children.',
    features: ['Everything in Starter', '10 courses per month', 'Export course content to PDF', 'Explore other public courses'],
    featured: true,
    priceId: { month: 'pri_01kep0yfk0vvex25qgjebnbdcj'},
  },
  // {
  //   name: 'Advanced',
  //   id: 'advanced',
  //   icon: '/assets/icons/price-tiers/pro-icon.svg',
  //   description: 'Powerful tools designed for extensive collaboration and customization.',
  //   features: [
  //     'Single sign on (SSO)',
  //     'Advanced version control',
  //     'Assets library',
  //     'Guest accounts',
  //     'Everything in Pro',
  //   ],
  //   featured: false,
  //   priceId: { month: 'pri_01hsxyff091kyc9rjzx7zm6yqh', year: 'pri_01hsxyfysbzf90tkh2wqbfxwa5' },
  // },
];
