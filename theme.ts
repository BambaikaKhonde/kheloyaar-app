/**
 * KheloYaar Design System — colors, fonts, spacing
 */
export const Colors = {
  // Brand
  saffron:    '#FF8C00',
  saffronDark:'#E07000',
  gold:       '#FFD700',
  purple:     '#8B5CF6',
  purpleDark: '#6D28D9',
  teal:       '#00C9A7',
  deepBlue:   '#3B82F6',
  rose:       '#F43F5E',
  green:      '#10B981',

  // Backgrounds
  bg:         '#0f0120',
  bg2:        '#1a0533',
  bg3:        '#22064a',

  // Surfaces
  card:       'rgba(255,255,255,0.06)',
  cardHover:  'rgba(255,255,255,0.10)',
  border:     'rgba(255,255,255,0.10)',

  // Text
  text:       '#F3F4F6',
  muted:      '#9CA3AF',
  dim:        '#6B7280',
  white:      '#FFFFFF',

  // Chess board
  chessLight: '#F0D9B5',
  chessDark:  '#B58863',
  chessHL:    'rgba(255,213,0,0.75)',
  chessMove:  'rgba(0,201,167,0.6)',
};

export const Fonts = {
  regular:    'Poppins_400Regular',
  medium:     'Poppins_500Medium',
  semiBold:   'Poppins_600SemiBold',
  bold:       'Poppins_700Bold',
  extraBold:  'Poppins_800ExtraBold',
  brand:      'BalooDa2_700Bold',
};

export const Spacing = {
  xs:  4,
  sm:  8,
  md:  12,
  lg:  16,
  xl:  20,
  xxl: 28,
  xxxl:40,
};

export const Radius = {
  sm:   8,
  md:   14,
  lg:   20,
  full: 999,
};

export const Shadow = {
  card: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 12,
    elevation: 8,
  },
};

// Gradient presets (for LinearGradient)
export const Gradients = {
  saffron:  ['#FF8C00', '#FF5500'] as const,
  purple:   ['#8B5CF6', '#6D28D9'] as const,
  teal:     ['#00C9A7', '#059669'] as const,
  chess:    ['#1a1040', '#2a1560'] as const,
  ludo:     ['#0a2a1a', '#0a3060'] as const,
  bg:       ['#1a0040', '#0f0120', '#0a1628'] as const,
  banner:   ['#2d0566', '#0f2566'] as const,
  danger:   ['#F43F5E', '#be123c'] as const,
};
