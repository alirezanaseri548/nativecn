import React from 'react';
import { View, ViewProps } from 'react-native';
import { cn } from '../../../lib/utils';

import { progressClassNames } from './styles';

// Clamp the incoming value to the [0, 100] range so the indicator never
// overflows the track or collapses to a negative width.
const clamp = (value: number, min = 0, max = 100) => Math.min(Math.max(value, min), max);

export interface ProgressProps extends ViewProps {
  /**
   * The current progress value, from 0 to 100 (inclusive).
   * Values outside this range are clamped automatically.
   * @default 0
   */
  value?: number;
  /** Theme mode. @default 'light' */
  mode?: 'light' | 'dark';
  className?: string;
  /** Optional extra className applied to the filled indicator. */
  indicatorClassName?: string;
}

/**
 * Progress
 *
 * A horizontal progress bar that visually represents the completion
 * percentage of a task (0–100). Mirrors the shadcn/ui Progress API so it
 * feels familiar to web contributors, while rendering native Views.
 */
export const Progress: React.FC<ProgressProps> = ({
  value = 0,
  mode = 'light',
  className,
  indicatorClassName,
  ...props
}) => {
  const safeValue = clamp(value);

  return (
    <View
      className={cn(progressClassNames.base, progressClassNames[mode].track, className)}
      accessibilityRole="progressbar"
      accessibilityValue={{ min: 0, max: 100, now: safeValue }}
      {...props}
    >
      <View
        className={cn(
          progressClassNames.indicator,
          progressClassNames[mode].indicator,
          indicatorClassName
        )}
        style={{ width: `${safeValue}%` }}
      />
    </View>
  );
};

export default Progress;
