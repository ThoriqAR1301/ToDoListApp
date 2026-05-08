import { useMemo } from 'react';
import { StyleSheet } from 'react-native';
import { useColors } from '../context/ThemeContext';
import { Spacing, Radius, Typography } from '../constants/theme';

type StyleCreator<T> = (
  colors: ReturnType<typeof useColors>,
  spacing: typeof Spacing,
  radius: typeof Radius,
  typography: typeof Typography
) => T;

export function useThemedStyles<T extends StyleSheet.NamedStyles<T>>(
  creator: StyleCreator<T>
): T {
  const colors = useColors();

  return useMemo(
    () => StyleSheet.create(creator(colors, Spacing, Radius, Typography)),
    [colors]
  );
}