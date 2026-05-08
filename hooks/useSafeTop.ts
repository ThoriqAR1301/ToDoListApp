import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Spacing } from '../constants/theme';

export function useSafeTop(extra: number = 0) {
  const insets = useSafeAreaInsets();
  return insets.top + extra;
}