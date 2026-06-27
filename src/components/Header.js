import React from 'react';
import { StyleSheet, Text, View, Image, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../theme/colors';

export default function Header({ title, subtitle, onNotificationPress, onProfilePress }) {
  return (
    <View style={styles.headerContainer}>
      <View style={styles.leftSection}>
        {title ? (
          <>
            <Text style={styles.titleText}>{title}</Text>
            {subtitle && <Text style={styles.subtitleText}>{subtitle}</Text>}
          </>
        ) : (
          <>
            <Text style={styles.welcomeText}>Hello, Alex 👋</Text>
            <Text style={styles.dateText}>Saturday, Jun 27</Text>
          </>
        )}
      </View>

      <View style={styles.rightSection}>
        <TouchableOpacity 
          style={styles.iconContainer} 
          onPress={onNotificationPress}
          activeOpacity={0.7}
        >
          <Ionicons name="notifications-outline" size={22} color={colors.text} />
          <View style={styles.badge} />
        </TouchableOpacity>

        <TouchableOpacity 
          style={styles.avatarContainer} 
          onPress={onProfilePress}
          activeOpacity={0.7}
        >
          <Image 
            source={{ uri: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&q=80' }} 
            style={styles.avatar} 
          />
          <View style={styles.onlineIndicator} />
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  headerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingTop: 55, // Extra padding for status bar safety area
    paddingBottom: 15,
    backgroundColor: colors.background,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  leftSection: {
    flex: 1,
  },
  welcomeText: {
    fontSize: 20,
    fontWeight: 'bold',
    color: colors.text,
  },
  dateText: {
    fontSize: 13,
    color: colors.textMuted,
    marginTop: 4,
  },
  titleText: {
    fontSize: 22,
    fontWeight: 'bold',
    color: colors.text,
  },
  subtitleText: {
    fontSize: 13,
    color: colors.textMuted,
    marginTop: 2,
  },
  rightSection: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  iconContainer: {
    width: 44,
    height: 44,
    borderRadius: 14,
    backgroundColor: colors.cardBg,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: colors.border,
    position: 'relative',
  },
  badge: {
    position: 'absolute',
    top: 12,
    right: 12,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: colors.primaryLight,
  },
  avatarContainer: {
    position: 'relative',
  },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: 14,
    borderWidth: 1.5,
    borderColor: colors.primary,
  },
  onlineIndicator: {
    position: 'absolute',
    bottom: -1,
    right: -1,
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: colors.success,
    borderWidth: 2,
    borderColor: colors.background,
  },
});
