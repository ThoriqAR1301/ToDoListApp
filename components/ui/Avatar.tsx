import React from 'react';
import { View, Text, Image, StyleSheet, ViewStyle, TouchableOpacity } from 'react-native';
import { Colors, Radius } from '../../constants/theme';

type AvatarSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl';

interface AvatarProps {
  name?: string;
  uri?: string;
  size?: AvatarSize;
  style?: ViewStyle;
  onPress?: () => void;
  showEditIcon?: boolean;
}

const SIZE_MAP: Record<AvatarSize, number> = {
  xs: 24,
  sm: 36,
  md: 48,
  lg: 72,
  xl: 100,
};

function getInitials(name: string): string {
  return name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);
}

function getColorFromName(name: string): string {
  const colors = [
    '#6B5CE7', '#FF6B9D', '#1D9E75',
    '#F59E0B', '#3B82F6', '#EC4899',
  ];
  const index = name.charCodeAt(0) % colors.length;
  return colors[index];
}

export function Avatar({
  name = 'User',
  uri,
  size = 'md',
  style,
  onPress,
  showEditIcon = false,
}: AvatarProps) {
  const dimension = SIZE_MAP[size];
  const fontSize = dimension * 0.36;
  const bgColor = getColorFromName(name);

  const content = (
    <View style={[styles.container, { width: dimension, height: dimension, borderRadius: dimension / 2 }, style]}>
      {uri ? (
        <Image
          source={{ uri }}
          style={[styles.image, { width: dimension, height: dimension, borderRadius: dimension / 2 }]}
          resizeMode="cover"
        />
      ) : (
        <View style={[styles.placeholder, { backgroundColor: bgColor, borderRadius: dimension / 2 }]}>
          <Text style={[styles.initials, { fontSize }]}>
            {getInitials(name)}
          </Text>
        </View>
      )}
      {showEditIcon && (
        <View style={styles.editBadge}>
          <Text style={styles.editIcon}>✎</Text>
        </View>
      )}
    </View>
  );

  if (onPress) {
    return (
      <TouchableOpacity onPress={onPress} activeOpacity={0.8}>
        {content}
      </TouchableOpacity>
    );
  }

  return content;
}

interface AvatarGroupProps {
  names: string[];
  uris?: string[];
  max?: number;
  size?: AvatarSize;
}

export function AvatarGroup({ names, uris = [], max = 3, size = 'sm' }: AvatarGroupProps) {
  const dimension = SIZE_MAP[size];
  const visible = names.slice(0, max);
  const remaining = names.length - max;

  return (
    <View style={styles.groupContainer}>
      {visible.map((name, index) => (
        <View
          key={index}
          style={[
            styles.groupItem,
            { marginLeft: index === 0 ? 0 : -(dimension * 0.3) },
          ]}
        >
          <Avatar
            name={name}
            uri={uris[index]}
            size={size}
            style={styles.groupAvatar}
          />
        </View>
      ))}
      {remaining > 0 && (
        <View
          style={[
            styles.remainingBadge,
            {
              width: dimension,
              height: dimension,
              borderRadius: dimension / 2,
              marginLeft: -(dimension * 0.3),
            },
          ]}
        >
          <Text style={styles.remainingText}>+{remaining}</Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { overflow: 'hidden' },
  image: {},
  placeholder: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  initials: {
    color: Colors.textOnPrimary,
    fontWeight: '700',
  },
  editBadge: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: Colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: Colors.surface,
  },
  editIcon: {
    fontSize: 12,
    color: Colors.textOnPrimary,
  },
  groupContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  groupItem: { zIndex: 1 },
  groupAvatar: {
    borderWidth: 2,
    borderColor: Colors.surface,
  },
  remainingBadge: {
    backgroundColor: Colors.primaryLight,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: Colors.surface,
    zIndex: 0,
  },
  remainingText: {
    fontSize: 11,
    fontWeight: '700',
    color: Colors.primary,
  },
});