import React, { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { colors } from './src/theme/colors';

// Import Screens
import WelcomeScreen from './src/screens/WelcomeScreen';
import DashboardScreen from './src/screens/DashboardScreen';
import PrescriptionsScreen from './src/screens/PrescriptionsScreen';
import AppointmentsScreen from './src/screens/AppointmentsScreen';
import MessagesScreen from './src/screens/MessagesScreen';
import ProfileScreen from './src/screens/ProfileScreen';

// Import Components
import BottomTabBar from './src/components/BottomTabBar';

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [user, setUser] = useState(null);
  const [activeTab, setActiveTab] = useState('home');

  const handleLogin = (userData) => {
    setUser(userData);
    setIsAuthenticated(true);
    setActiveTab('home');
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setUser(null);
  };

  const renderActiveScreen = () => {
    switch (activeTab) {
      case 'home':
        return <DashboardScreen onNavigate={setActiveTab} user={user} />;
      case 'prescriptions':
        return <PrescriptionsScreen />;
      case 'appointments':
        return <AppointmentsScreen />;
      case 'messages':
        return <MessagesScreen />;
      case 'profile':
        return <ProfileScreen onLogout={handleLogout} user={user} />;
      default:
        return <DashboardScreen onNavigate={setActiveTab} user={user} />;
    }
  };

  return (
    <View style={styles.container}>
      {/* Light status bar icons for premium dark background */}
      <StatusBar style="light" translucent backgroundColor="transparent" />

      {isAuthenticated ? (
        <>
          {renderActiveScreen()}
          <BottomTabBar activeTab={activeTab} setActiveTab={setActiveTab} />
        </>
      ) : (
        <WelcomeScreen onLogin={handleLogin} />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
});