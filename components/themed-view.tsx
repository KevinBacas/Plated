import { View, type ViewProps } from 'react-native';

import { AppColors } from '@/constants/app-theme';

export function ThemedView({ style, ...otherProps }: ViewProps) {
  return <View style={[{ backgroundColor: AppColors.background }, style]} {...otherProps} />;
}
