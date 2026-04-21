export const product = {
  name: 'Prime Ice Pop',
  price: '$20.00',
  priceNumber: 20,
  colors: {
    arcticBlue: '#0072BC',
    racingRed: '#E31C23',
    white: '#FFFFFF',
  },
  assets: {
    staticBottle: '/images/prime-bottle-static.png?v=2',
    finalTagline: 'THE ULTIMATE FREEZE. HYDRATE NOW.',
  },
  specs: [
    { label: '10%', description: 'Coconut Water' },
    { label: '834mg', description: 'Electrolytes' },
    { label: '250mg', description: 'BCAAs' },
    { label: '0g', description: 'Sugar' },
  ],
  storySections: [
    'The Arctic Blast.',
    'Triple Flavor Threat.',
    'Zero Sugar. Pure Fuel.',
    'Hydrate. Dominate.',
  ],
  postSequenceSections: [
    {
      id: 'hydration-specs',
      title: 'HYDRATION SPECS',
      subtitle: 'ENGINEERED FOR PERFORMANCE',
      description:
        'Every bottle is loaded with a scientifically formulated blend of electrolytes, BCAAs, and coconut water. Designed to replenish what your body loses during intense activity — faster than water alone.',
      stats: [
        { value: '834mg', label: 'Electrolytes per bottle' },
        { value: '250mg', label: 'BCAAs for recovery' },
        { value: '10%', label: 'Coconut water base' },
        { value: '0g', label: 'Added sugar' },
      ],
    },
    {
      id: 'athlete-tested',
      title: 'ATHLETE TESTED',
      subtitle: 'PROVEN BY THE PROS',
      description:
        'From the octagon to the pitch, Prime Ice Pop is the fuel of choice for elite athletes worldwide. Tested under extreme conditions, trusted for ultimate performance.',
      stats: [
        { value: '100+', label: 'Pro athletes' },
        { value: '50M+', label: 'Bottles sold' },
        { value: '#1', label: 'Sports hydration' },
        { value: '5★', label: 'Average rating' },
      ],
    },
  ],
};

export const TOTAL_FRAMES = 192;
export const SEQUENCE_PATH = '/images/sequence/';
