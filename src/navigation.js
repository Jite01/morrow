export const appPaths = {
  overview: '/app',
  accounts: '/app/accounts',
  transactions: '/app/transactions',
  move: '/app/move-money',
  goals: '/app/goals',
  cards: '/app/cards',
  investing: '/app/investing',
  credit: '/app/credit',
  borrowing: '/app/borrowing',
  insights: '/app/insights',
  settings: '/app/settings',
  support: '/app/help',
};

export const appNavGroups = [
  { label: 'Home', items: [{ id: 'overview', label: 'Overview', icon: 'grid' }] },
  {
    label: 'Money',
    items: [
      { id: 'accounts', label: 'Accounts', icon: 'wallet' },
      { id: 'transactions', label: 'Transactions', icon: 'list' },
      { id: 'move', label: 'Move money', icon: 'arrow' },
      { id: 'goals', label: 'Goals', icon: 'target' },
    ],
  },
  {
    label: 'Products',
    items: [
      { id: 'cards', label: 'Cards', icon: 'card' },
      { id: 'investing', label: 'Investing', icon: 'chart' },
      { id: 'credit', label: 'Credit', icon: 'shield' },
      { id: 'borrowing', label: 'Borrowing', icon: 'percent' },
    ],
  },
  { label: 'Insights', items: [{ id: 'insights', label: 'Insights', icon: 'spark' }] },
];

export const navItems = appNavGroups.flatMap((group) => group.items);
export const audienceLinks = ['personal', 'business', 'company'];

export const productGroups = {
  personal: [
    {
      label: 'Everyday money',
      icon: 'wallet',
      items: [
        { label: 'Checking', to: '/banking' },
        { label: 'Savings', to: '/savings' },
        { label: 'Goals', to: appPaths.goals },
        { label: 'Transactions', to: appPaths.transactions },
        { label: 'Move money', to: appPaths.move },
      ],
    },
    {
      label: 'Cards',
      icon: 'card',
      items: [
        { label: 'Debit card', to: '/cards' },
        { label: 'Credit card', to: '/cards' },
        { label: 'Card controls', to: appPaths.cards },
      ],
    },
    { label: 'Investing', icon: 'chart', items: [{ label: 'Morrow Investing', to: '/investing' }] },
    {
      label: 'Credit & borrowing',
      icon: 'percent',
      items: [
        { label: 'Credit score', to: '/credit' },
        { label: 'Personal loans', to: '/borrowing' },
      ],
    },
    {
      label: 'Insights',
      icon: 'spark',
      items: [{ label: 'Spending insights', to: appPaths.insights }],
    },
    {
      label: 'Help & security',
      icon: 'shield',
      items: [
        { label: 'Security center', to: '/security' },
        { label: 'Help Center', to: '/help' },
      ],
    },
  ],
  business: [
    {
      label: 'Business services',
      icon: 'wallet',
      items: [{ label: 'Business banking' }, { label: 'Business cards' }, { label: 'Cash flow tools' }],
    },
    {
      label: 'Talk with us',
      icon: 'info',
      items: [{ label: 'Contact support', to: '/help' }, { label: 'Personal banking', to: '/banking' }],
    },
  ],
  company: [
    {
      label: 'Morrow Bank',
      icon: 'home',
      items: [{ label: 'About Morrow' }, { label: 'Security', to: '/security' }, { label: 'Help Center', to: '/help' }],
    },
  ],
};
