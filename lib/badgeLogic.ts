
export function getBadgesForProduct(p: any) {
  const badges: string[] = [];

  if (p.rate_apr <= 8) badges.push('Low APR');
  if (!p.prepayment_allowed) badges.push('No Prepayment');
  if (p.disbursal_speed === 'fast') badges.push('Fast Disbursal');
  if (p.tenure_max_months - p.tenure_min_months >= 60) badges.push('Flexible Tenure');
  if (p.docs_level === 'low' || p.docs_level === 'minimal') badges.push('Low Docs');

  return badges.slice(0, 4); // limit to 4 badges
}
