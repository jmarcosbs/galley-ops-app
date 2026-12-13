const getEnv = (value: string | undefined, fallback: string) => {
  return typeof value === 'string' && value.trim() !== '' ? value.trim() : fallback;
};

export const brandConfig = {
  name: getEnv(process.env.NEXT_PUBLIC_BRAND_NAME, 'Seu Restaurante'),
  shortName: getEnv(process.env.NEXT_PUBLIC_BRAND_SHORT_NAME, 'Seu Restaurante'),
  descriptor: getEnv(process.env.NEXT_PUBLIC_BRAND_DESCRIPTOR, 'Pedidos internos'),
  badgeLabel: getEnv(process.env.NEXT_PUBLIC_BRAND_BADGE_LABEL, 'Pedidos internos'),
  categoryLabel: getEnv(process.env.NEXT_PUBLIC_BRAND_CATEGORY_LABEL, 'Restaurante'),
  tagline: getEnv(
    process.env.NEXT_PUBLIC_BRAND_TAGLINE,
    'Operação digital completa para qualquer restaurante.',
  ),
};

export const pwaConfig = {
  name: getEnv(process.env.NEXT_PUBLIC_PWA_NAME, `${brandConfig.name} · Pedidos`),
  shortName: getEnv(process.env.NEXT_PUBLIC_PWA_SHORT_NAME, brandConfig.shortName),
  description: getEnv(
    process.env.NEXT_PUBLIC_PWA_DESCRIPTION,
    'Acompanhe mesas, pedidos e dashboards pelo app interno.',
  ),
};
