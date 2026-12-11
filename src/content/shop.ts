export type UpgradeId = 'desktop-wallpaper' | 'office-color-pack';

export type ShopUpgrade = {
  id: UpgradeId;
  name: string;
  requiredCredits: number;
};

export const shopUpgrades: readonly ShopUpgrade[] = [
  // { name: 'Smart Reject', requiredCredits: 60 },
  { id: 'desktop-wallpaper', name: 'Desktop Wallpaper', requiredCredits: 20 },
  { id: 'office-color-pack', name: 'Office Color Pack', requiredCredits: 40 },
  // { name: 'Talent Pool', requiredCredits: 80 },
  // { name: 'Culture Fit Oracle', requiredCredits: 100 },
  // { name: 'Buzzword Bingo', requiredCredits: 120 },
  // { name: 'Open Role', requiredCredits: 140 },
  // { name: 'JD Optimizer', requiredCredits: 180 },
  // { name: 'Lo-Fi Beats to Reject To', requiredCredits: 160 },
  // { name: 'Kevin the Succulent', requiredCredits: 140 },
  // { name: 'Brewtus the Coffee Machine', requiredCredits: 180 },
  // { name: 'Compassion Engine™', requiredCredits: 180 },
  // { name: 'Your AI Interviewer', requiredCredits: 220 },
  // { name: 'The Funnel', requiredCredits: 240 },
  // { name: 'Fairness Certificate', requiredCredits: 220 },
  // { name: 'Org Chart', requiredCredits: 240 },
  // { name: '#wins Channel', requiredCredits: 200 },
  // { name: 'Humbled & Honored™', requiredCredits: 220 },
  // { name: 'Mandatory Fun Cannon', requiredCredits: 280 },
  // { name: 'Calm Corner', requiredCredits: 160 },
  // { name: 'Swag Lootbox', requiredCredits: 300 },
  // { name: 'Headcount', requiredCredits: 320 },
  // { name: 'Productivity Eye', requiredCredits: 240 },
  // { name: 'Mouse Jiggler Duck', requiredCredits: 260 },
  // { name: 'Hot-Desk Roulette', requiredCredits: 360 },
  // { name: 'Re: Your Application', requiredCredits: 280 },
];
