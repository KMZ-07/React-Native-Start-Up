import React from 'react';
import { StyleSheet, Text, View, TouchableOpacity, Dimensions } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../theme/colors';

const { width } = Dimensions.get('window');

export default function BottomTabBar({ activeTab, setActiveTab }) {
  const tabs = [
    { id: 'home', label: 'Home', icon: 'grid', iconOutline: 'grid-outline' },
    { id: 'prescriptions', label: 'Rx', icon: 'document-text', iconOutline: 'document-text-outline' },
    { id: 'appointments', label: 'Book', icon: 'calendar', iconOutline: 'calendar-outline' },
    { id: 'messages', label: 'Chat', icon: 'chatbubbles', iconOutline: 'chatbubbles-outline' },
    { id: 'profile', label: 'Profile', icon: 'person', iconOutline: 'person-outline' },
  ];

  return (
    <View style={styles.container}>
      <View style={styles.tabBar}>
        {tabs.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <TouchableOpacity
              key={tab.id}
              style={styles.tabItem}
              onPress={() => setActiveTab(tab.id)}
              activeOpacity={0.7}
            >
              <View style={[styles.iconWrapper, isActive && styles.activeIconWrapper]}>
                <Ionicons
                  name={isActive ? tab.icon : tab.iconOutline}
                  size={isActive ? 22 : 20}
                  color={isActive ? colors.primaryLight : colors.textMuted}
                />
              </View>
              <Text style={[styles.tabLabel, isActive && styles.activeTabLabel]}>
                {tab.label}
              </Text>
              {isActive && <View style={styles.activeLine} />}
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    bottom: 25,
    left: 0,
    right: 0,
    alignItems: 'center',
    justifyContent: 'center',
  },
  tabBar: {
    flexDirection: 'row',
    width: width - 40,
    height: 72,
    backgroundColor: 'rgba(19, 26, 46, 0.95)',
    borderRadius: 24,
    borderWidth: 1.5,
    borderColor: colors.border,
    paddingHorizontal: 12,
    alignItems: 'center',
    justifyContent: 'space-between',
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.3,
    shadowRadius: 16,
    elevation: 8,
  },
  tabItem: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    height: '100%',
    position: 'relative',
    paddingTop: 4,
  },
  iconWrapper: {
    width: 38,
    height: 38,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 2,
  },
  activeIconWrapper: {
    backgroundColor: colors.primaryMuted,
  },
  tabLabel: {
    fontSize: 10,
    fontWeight: '500',
    color: colors.textMuted,
  },
  activeTabLabel: {
    color: colors.primaryLight,
    fontWeight: '700',
  },
  activeLine: {
    position: 'absolute',
    bottom: 8,
    width: 14,
    height: 3,
    borderRadius: 2,
    backgroundColor: colors.primaryLight,
  },
});
