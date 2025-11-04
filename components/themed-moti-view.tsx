import { type ViewProps } from 'react-native';
import { MotiView } from 'moti'

import { StyleSheet } from 'react-native-unistyles';

export type ThemedMotiViewProps = ViewProps & {
  lightColor?: string;
  darkColor?: string;
};

export function ThemedMotiView({ style, lightColor, darkColor, ...otherProps }: ThemedMotiViewProps) {

  return <MotiView style={styles.viewStyle} {...otherProps} />;
}

const styles = StyleSheet.create((theme) => ({
  viewStyle: {
    backgroundColor: 'blue',
    width: 400,
    height: 400
  }
}))