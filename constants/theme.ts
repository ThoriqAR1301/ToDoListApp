export const LightColors = {
  primary:          '#6B5CE7',
  primaryLight:     '#EAE8FF',
  primaryDark:      '#4B3CC7',
  accent:           '#FF6B9D',
  accentLight:      '#FFE8F0',

  background:       '#F0F0F5',
  surface:          '#FFFFFF',
  surfaceSecondary: '#F7F7FA',
  surfaceElevated:  '#FFFFFF',

  textPrimary:      '#1A1A2E',
  textSecondary:    '#6B6B8A',
  textTertiary:     '#A0A0B8',
  textOnPrimary:    '#FFFFFF',

  success:          '#1D9E75',
  successLight:     '#E1F5EE',
  warning:          '#F59E0B',
  warningLight:     '#FEF3C7',
  danger:           '#E24B4A',
  dangerLight:      '#FCEBEB',

  border:           '#E8E8F0',
  borderLight:      '#F0F0F8',

  highPriority:     '#FF6B9D',
  highPriorityBg:   '#FFE8F0',
  deepWork:         '#A78BFA',
  deepWorkBg:       '#EDE9FE',
};

export const DarkColors = {
  primary:          '#8B7FF0',
  primaryLight:     '#2D2A4A',
  primaryDark:      '#6B5CE7',
  accent:           '#FF8FB3',
  accentLight:      '#3D1F2C',

  background:       '#0F0F14',
  surface:          '#1A1A24',
  surfaceSecondary: '#22222E',
  surfaceElevated:  '#2A2A38',

  textPrimary:      '#F0F0F8',
  textSecondary:    '#9090B0',
  textTertiary:     '#606080',
  textOnPrimary:    '#FFFFFF',

  success:          '#34C895',
  successLight:     '#0D2B22',
  warning:          '#FBB040',
  warningLight:     '#2D2210',
  danger:           '#F06B6A',
  dangerLight:      '#2D1515',

  border:           '#2A2A38',
  borderLight:      '#222230',

  highPriority:     '#FF8FB3',
  highPriorityBg:   '#3D1F2C',
  deepWork:         '#B8A4FA',
  deepWorkBg:       '#2A2245',
};

export const Colors = LightColors;

export const Spacing = {
  xs: 4, sm: 8, md: 16, lg: 24, xl: 32, xxl: 48,
};

export const Radius = {
  sm: 8, md: 12, lg: 16, xl: 24, full: 999,
};

export const Typography = {
  h1: { fontSize: 32, fontWeight: '700' as const, lineHeight: 40 },
  h2: { fontSize: 24, fontWeight: '700' as const, lineHeight: 32 },
  h3: { fontSize: 18, fontWeight: '600' as const, lineHeight: 26 },
  body: { fontSize: 15, fontWeight: '400' as const, lineHeight: 22 },
  bodySmall: { fontSize: 13, fontWeight: '400' as const, lineHeight: 18 },
  label: { fontSize: 11, fontWeight: '600' as const, lineHeight: 16, letterSpacing: 0.8 },
};