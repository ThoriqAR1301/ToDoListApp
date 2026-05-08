import React, { ReactNode } from 'react';
import { View, StyleSheet } from 'react-native';
import { LoadingSpinner } from '../ui/LoadingSpinner';
import { ErrorMessage } from '../error/ErrorMessage';
import { EmptyState } from '../ui/EmptyState';

interface ScreenStateProps {
  isLoading?: boolean;
  error?: string | null;
  isEmpty?: boolean;
  onRetry?: () => void;
  loadingMessage?: string;
  emptyIcon?: string;
  emptyTitle?: string;
  emptyDescription?: string;
  emptyActionLabel?: string;
  onEmptyAction?: () => void;
  children: ReactNode;
}

export function ScreenState({
  isLoading = false,
  error = null,
  isEmpty = false,
  onRetry,
  loadingMessage,
  emptyIcon,
  emptyTitle = 'Tidak Ada Data',
  emptyDescription,
  emptyActionLabel,
  onEmptyAction,
  children,
}: ScreenStateProps) {
  if (isLoading) {
    return (
      <View style={styles.center}>
        <LoadingSpinner message={loadingMessage} />
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.center}>
        <ErrorMessage
          message={error}
          onRetry={onRetry}
        />
      </View>
    );
  }

  if (isEmpty) {
    return (
      <View style={styles.center}>
        <EmptyState
          icon={emptyIcon}
          title={emptyTitle}
          description={emptyDescription}
          actionLabel={emptyActionLabel}
          onAction={onEmptyAction}
        />
      </View>
    );
  }

  return <>{children}</>;
}

const styles = StyleSheet.create({
  center: { flex: 1 },
});