import React, { createContext, useContext, useState, useCallback, useRef } from 'react';
import { View, Text, StyleSheet, Platform, Dimensions } from 'react-native';
import { spacing, radius, fontSize } from '../theme';

interface TooltipData {
  text: string;
  x: number; // center x of the anchor word (page coordinates)
  y: number; // bottom y of the anchor word (page coordinates)
}

interface TooltipContextValue {
  showTooltip: (data: TooltipData) => void;
  hideTooltip: () => void;
}

const TooltipContext = createContext<TooltipContextValue>({
  showTooltip: () => {},
  hideTooltip: () => {},
});

export function useTooltip() {
  return useContext(TooltipContext);
}

export function TooltipProvider({ children }: { children: React.ReactNode }) {
  const [tooltip, setTooltip] = useState<TooltipData | null>(null);
  const hideTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const showTooltip = useCallback((data: TooltipData) => {
    if (hideTimerRef.current) {
      clearTimeout(hideTimerRef.current);
      hideTimerRef.current = null;
    }
    setTooltip(data);

    // Auto-hide after 3 seconds (for tap on mobile)
    hideTimerRef.current = setTimeout(() => {
      setTooltip(null);
    }, 3000);
  }, []);

  const hideTooltip = useCallback(() => {
    if (hideTimerRef.current) {
      clearTimeout(hideTimerRef.current);
      hideTimerRef.current = null;
    }
    setTooltip(null);
  }, []);

  return (
    <TooltipContext.Provider value={{ showTooltip, hideTooltip }}>
      {children}
      {/* Global tooltip overlay — rendered OUTSIDE all other content */}
      {tooltip && <TooltipOverlay tooltip={tooltip} />}
    </TooltipContext.Provider>
  );
}

function TooltipOverlay({ tooltip }: { tooltip: TooltipData }) {
  const screenWidth = Dimensions.get('window').width;

  // Clamp tooltip so it doesn't go off-screen
  const tooltipWidth = 150;
  let left = tooltip.x - tooltipWidth / 2;
  if (left < 8) left = 8;
  if (left + tooltipWidth > screenWidth - 8) left = screenWidth - 8 - tooltipWidth;

  const tooltipStyle = Platform.OS === 'web'
    ? {
        position: 'fixed' as any,
        top: tooltip.y + 6,
        left: left,
        minWidth: 80,
        maxWidth: 220,
        zIndex: 999999,
        pointerEvents: 'none' as any,
        boxShadow: '0 4px 12px rgba(0,0,0,0.4)',
      }
    : {
        position: 'absolute' as any,
        top: tooltip.y + 6,
        left: left,
        minWidth: 80,
        maxWidth: 220,
        zIndex: 999999,
        elevation: 50,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.3,
        shadowRadius: 4,
      };

  // Arrow position relative to tooltip
  const arrowLeft = tooltip.x - left;

  return (
    <View style={[styles.tooltip, tooltipStyle]} pointerEvents="none">
      <View style={[styles.tooltipArrow, { left: arrowLeft - 4 }]} />
      <Text style={styles.tooltipText}>{tooltip.text}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  tooltip: {
    backgroundColor: '#1A1A2E',
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: radius.sm,
    alignItems: 'center',
  },
  tooltipArrow: {
    position: 'absolute',
    top: -4,
    width: 0,
    height: 0,
    borderLeftWidth: 5,
    borderRightWidth: 5,
    borderBottomWidth: 5,
    borderLeftColor: 'transparent',
    borderRightColor: 'transparent',
    borderBottomColor: '#1A1A2E',
  },
  tooltipText: {
    color: '#FFFFFF',
    fontSize: fontSize.xs,
    fontWeight: '600',
    textAlign: 'center',
  },
});
