/**
 * StatusIndicator Component - Shows app status and sensor availability
 */

import React, { memo } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { COLORS, SPACING, FONT_SIZES, RADIUS } from '../constants';

interface StatusIndicatorProps {
  sensorsAvailable: boolean;
  isRecording: boolean;
  message?: string;
}

export const StatusIndicator: React.FC<StatusIndicatorProps> = memo(({
  sensorsAvailable,
  isRecording,
  message,
}) => {
  const statusColor = !sensorsAvailable
    ? COLORS.error
    : isRecording
      ? COLORS.recording
      : COLORS.success;
  const statusText = !sensorsAvailable
    ? 'Sensors Unavailable'
    : isRecording
      ? 'Recording...'
      : 'Ready';

  return (
    <View
      style={[styles.container, { borderColor: statusColor + '50' }]}
      accessibilityRole="text"
      accessibilityLabel={message ? `${statusText}. ${message}` : statusText}
      accessibilityLiveRegion="polite"
    >
      <View style={[styles.dotContainer, { backgroundColor: statusColor + '20' }]}>
        <View style={[styles.dot, { backgroundColor: statusColor }]} />
      </View>
      <View style={styles.textContainer}>
        <Text style={[styles.statusText, { color: statusColor }]}>
          {statusText}
        </Text>
        {message && (
          <Text style={styles.messageText}>{message}</Text>
        )}
      </View>
    </View>
  );
});

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    flexShrink: 1,
    backgroundColor: COLORS.surfaceLight,
    paddingHorizontal: SPACING.sm,
    paddingVertical: SPACING.sm,
    borderRadius: RADIUS.full,
    borderWidth: 1,
    gap: SPACING.sm,
  },
  dotContainer: {
    width: 20,
    height: 20,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  textContainer: {
    flexShrink: 1,
  },
  statusText: {
    fontSize: FONT_SIZES.sm,
    fontWeight: '600',
    flexShrink: 1,
  },
  messageText: {
    fontSize: FONT_SIZES.xs,
    color: COLORS.textMuted,
    marginTop: 2,
  },
});

StatusIndicator.displayName = 'StatusIndicator';
export default StatusIndicator;
