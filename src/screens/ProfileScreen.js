import React, { useState } from 'react';
import { StyleSheet, Text, View, ScrollView, TouchableOpacity, Image, Switch, Modal, TextInput } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../theme/colors';

export default function ProfileScreen({ onLogout, user }) {
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const [biometricsEnabled, setBiometricsEnabled] = useState(false);
  const [darkModeEnabled, setDarkModeEnabled] = useState(true);

  // Pharmacy lookup states
  const [showPharmacyModal, setShowPharmacyModal] = useState(false);
  const [pharmacies, setPharmacies] = useState([
    { id: 'p1', name: 'CVS Pharmacy #4823', address: '1024 Broadway St, New York, NY', phone: '(212) 555-0190', openHours: '8:00 AM - 9:00 PM' },
    { id: 'p2', name: 'Walgreens Pharmacy #1204', address: '550 5th Ave, New York, NY', phone: '(212) 555-0322', openHours: 'Open 24 Hours' },
    { id: 'p3', name: 'Methodist Health Shared Pharmacy', address: '888 Park Ave, New York, NY', phone: '(212) 555-9000', openHours: '9:00 AM - 7:00 PM' }
  ]);
  const [selectedPharmacy, setSelectedPharmacy] = useState({
    id: 'p1',
    name: 'CVS Pharmacy #4823',
    address: '1024 Broadway St, New York, NY',
    phone: '(212) 555-0190',
    openHours: '8:00 AM - 9:00 PM'
  });
  const [pharmacySearchQuery, setPharmacySearchQuery] = useState('');

  const filteredPharmacies = pharmacies.filter(p => 
    p.name.toLowerCase().includes(pharmacySearchQuery.toLowerCase()) ||
    p.address.toLowerCase().includes(pharmacySearchQuery.toLowerCase())
  );

  const handleSelectPharmacy = (pharm) => {
    setSelectedPharmacy(pharm);
    setShowPharmacyModal(false);
  };

  return (
    <View style={styles.container}>
      {/* Header section with cover overlay */}
      <View style={styles.profileHeader}>
        <View style={styles.headerTitleRow}>
          <Text style={styles.headerTitle}>My Profile</Text>
          <TouchableOpacity onPress={onLogout} style={styles.logoutIconBtn}>
            <Ionicons name="log-out-outline" size={20} color={colors.danger} />
          </TouchableOpacity>
        </View>

        <View style={styles.profileCard}>
          <Image 
            source={{ uri: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=120&q=80' }} 
            style={styles.avatar} 
          />
          <View style={styles.patientMeta}>
            <Text style={styles.patientName}>{user?.name || 'Alex Jones'}</Text>
            <Text style={styles.patientId}>ID: AH-9028-482 • Blue Cross PPO</Text>
            <View style={styles.emailContainer}>
              <Ionicons name="mail" size={13} color={colors.textMuted} />
              <Text style={styles.emailText}>{user?.email || 'alex.jones@gmail.com'}</Text>
            </View>
          </View>
        </View>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* Linked Pharmacy Details */}
        <Text style={styles.sectionTitle}>LINKED PHARMACY</Text>
        <View style={styles.pharmacyCard}>
          <View style={styles.pharmacyHeader}>
            <View style={styles.pharmacyIconBox}>
              <Ionicons name="business" size={20} color={colors.primaryLight} />
            </View>
            <View style={styles.pharmacyNameBlock}>
              <Text style={styles.pharmacyName}>{selectedPharmacy.name}</Text>
              <Text style={styles.pharmacyAddress}>{selectedPharmacy.address}</Text>
            </View>
          </View>

          <View style={styles.pharmacyMetaGrid}>
            <View style={styles.metaCell}>
              <Text style={styles.metaCellLabel}>PHONE</Text>
              <Text style={styles.metaCellVal}>{selectedPharmacy.phone}</Text>
            </View>
            <View style={styles.metaCell}>
              <Text style={styles.metaCellLabel}>HOURS TODAY</Text>
              <Text style={styles.metaCellVal}>{selectedPharmacy.openHours}</Text>
            </View>
          </View>

          <TouchableOpacity 
            style={styles.changePharmacyBtn}
            onPress={() => setShowPharmacyModal(true)}
          >
            <Text style={styles.changePharmacyText}>Change Linked Pharmacy</Text>
            <Ionicons name="chevron-forward" size={14} color={colors.primaryLight} />
          </TouchableOpacity>
        </View>

        {/* Account Settings */}
        <Text style={styles.sectionTitle}>PORTAL SETTINGS</Text>
        <View style={styles.settingsGroup}>
          <View style={styles.settingRow}>
            <View style={styles.settingLeft}>
              <View style={[styles.settingIconBox, { backgroundColor: 'rgba(25, 148, 148, 0.1)' }]}>
                <Ionicons name="notifications-outline" size={18} color={colors.primaryLight} />
              </View>
              <View>
                <Text style={styles.settingLabel}>Push Notifications</Text>
                <Text style={styles.settingSub}>Meds reminders, doctor chats</Text>
              </View>
            </View>
            <Switch
              value={notificationsEnabled}
              onValueChange={setNotificationsEnabled}
              trackColor={{ false: colors.border, true: colors.primary }}
              thumbColor={colors.text}
            />
          </View>

          <View style={styles.settingDivider} />

          <View style={styles.settingRow}>
            <View style={styles.settingLeft}>
              <View style={[styles.settingIconBox, { backgroundColor: 'rgba(59, 130, 246, 0.1)' }]}>
                <Ionicons name="finger-print-outline" size={18} color={colors.info} />
              </View>
              <View>
                <Text style={styles.settingLabel}>Biometric Sign In</Text>
                <Text style={styles.settingSub}>Face ID / Touch ID unlock</Text>
              </View>
            </View>
            <Switch
              value={biometricsEnabled}
              onValueChange={setBiometricsEnabled}
              trackColor={{ false: colors.border, true: colors.primary }}
              thumbColor={colors.text}
            />
          </View>

          <View style={styles.settingDivider} />

          <View style={styles.settingRow}>
            <View style={styles.settingLeft}>
              <View style={[styles.settingIconBox, { backgroundColor: 'rgba(245, 158, 11, 0.1)' }]}>
                <Ionicons name="moon-outline" size={18} color={colors.warning} />
              </View>
              <View>
                <Text style={styles.settingLabel}>Dark Mode (Default)</Text>
                <Text style={styles.settingSub}>Reduce eye strain at night</Text>
              </View>
            </View>
            <Switch
              value={darkModeEnabled}
              onValueChange={setDarkModeEnabled}
              trackColor={{ false: colors.border, true: colors.primary }}
              thumbColor={colors.text}
            />
          </View>
        </View>

        {/* Support & Actions */}
        <Text style={styles.sectionTitle}>SUPPORT</Text>
        <View style={styles.settingsGroup}>
          <TouchableOpacity style={styles.supportRow} onPress={() => alert('Opening Help Center...')}>
            <View style={styles.supportLeft}>
              <Ionicons name="help-circle-outline" size={20} color={colors.textMuted} />
              <Text style={styles.supportLabel}>Help Center & FAQ</Text>
            </View>
            <Ionicons name="chevron-forward" size={16} color={colors.textMuted} />
          </TouchableOpacity>

          <View style={styles.settingDivider} />

          <TouchableOpacity style={styles.supportRow} onPress={() => alert('Opening Privacy settings...')}>
            <View style={styles.supportLeft}>
              <Ionicons name="lock-closed-outline" size={20} color={colors.textMuted} />
              <Text style={styles.supportLabel}>Privacy Policy</Text>
            </View>
            <Ionicons name="chevron-forward" size={16} color={colors.textMuted} />
          </TouchableOpacity>
        </View>

        <TouchableOpacity 
          style={styles.logoutBtn}
          onPress={onLogout}
          activeOpacity={0.8}
        >
          <Ionicons name="power" size={18} color={colors.textInverse} />
          <Text style={styles.logoutBtnText}>Sign Out Account</Text>
        </TouchableOpacity>

        <View style={{ height: 120 }} />
      </ScrollView>

      {/* Pharmacy Selection lookup modal */}
      <Modal
        animationType="slide"
        transparent={true}
        visible={showPharmacyModal}
        onRequestClose={() => setShowPharmacyModal(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Select Clinic Pharmacy</Text>
              <TouchableOpacity onPress={() => setShowPharmacyModal(false)} style={styles.closeBtn}>
                <Ionicons name="close" size={24} color={colors.text} />
              </TouchableOpacity>
            </View>

            <View style={styles.searchWrapper}>
              <Ionicons name="search" size={18} color={colors.textMuted} />
              <TextInput
                style={styles.searchInput}
                placeholder="Search pharmacy by name, address..."
                placeholderTextColor={colors.textMuted}
                value={pharmacySearchQuery}
                onChangeText={setPharmacySearchQuery}
              />
            </View>

            <ScrollView style={styles.pharmacyList} showsVerticalScrollIndicator={false}>
              {filteredPharmacies.length === 0 ? (
                <Text style={styles.emptySearchText}>No pharmacies match your search.</Text>
              ) : (
                filteredPharmacies.map((pharm) => {
                  const isCurrent = selectedPharmacy.id === pharm.id;
                  return (
                    <TouchableOpacity
                      key={pharm.id}
                      style={[styles.pharmItem, isCurrent && styles.pharmItemCurrent]}
                      onPress={() => handleSelectPharmacy(pharm)}
                    >
                      <View style={styles.pharmItemLeft}>
                        <Ionicons name="business" size={18} color={isCurrent ? colors.primaryLight : colors.textMuted} />
                        <View>
                          <Text style={styles.pharmItemName}>{pharm.name}</Text>
                          <Text style={styles.pharmItemAddr}>{pharm.address}</Text>
                          <Text style={styles.pharmItemHours}>Hours: {pharm.openHours}</Text>
                        </View>
                      </View>
                      {isCurrent ? (
                        <View style={styles.activeCheck}>
                          <Ionicons name="checkmark" size={14} color={colors.primaryLight} />
                        </View>
                      ) : (
                        <Ionicons name="chevron-forward" size={16} color={colors.textMuted} />
                      )}
                    </TouchableOpacity>
                  );
                })
              )}
            </ScrollView>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  profileHeader: {
    backgroundColor: colors.cardBg,
    paddingTop: 55,
    paddingHorizontal: 20,
    paddingBottom: 20,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  headerTitleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: colors.text,
  },
  logoutIconBtn: {
    padding: 6,
  },
  profileCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },
  avatar: {
    width: 60,
    height: 60,
    borderRadius: 16,
    borderWidth: 2,
    borderColor: colors.primary,
  },
  patientMeta: {
    flex: 1,
  },
  patientName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.text,
  },
  patientId: {
    fontSize: 12,
    color: colors.textMuted,
    marginTop: 2,
  },
  emailContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginTop: 4,
  },
  emailText: {
    fontSize: 12,
    color: colors.textMuted,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: 20,
  },
  sectionTitle: {
    fontSize: 10,
    fontWeight: '700',
    color: colors.textMuted,
    letterSpacing: 1,
    marginBottom: 10,
    marginTop: 10,
  },
  pharmacyCard: {
    backgroundColor: colors.cardBg,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 16,
    marginBottom: 20,
  },
  pharmacyHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  pharmacyIconBox: {
    width: 40,
    height: 40,
    borderRadius: 10,
    backgroundColor: colors.primaryMuted,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pharmacyNameBlock: {
    flex: 1,
  },
  pharmacyName: {
    fontSize: 15,
    fontWeight: 'bold',
    color: colors.text,
  },
  pharmacyAddress: {
    fontSize: 12,
    color: colors.textMuted,
    marginTop: 2,
  },
  pharmacyMetaGrid: {
    flexDirection: 'row',
    backgroundColor: colors.background,
    borderRadius: 12,
    padding: 12,
    marginTop: 14,
    borderWidth: 0.5,
    borderColor: colors.border,
  },
  metaCell: {
    flex: 1,
  },
  metaCellLabel: {
    fontSize: 8,
    fontWeight: '700',
    color: colors.textMuted,
    letterSpacing: 0.5,
  },
  metaCellVal: {
    fontSize: 12,
    fontWeight: '600',
    color: colors.text,
    marginTop: 2,
  },
  changePharmacyBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 14,
    borderTopWidth: 1,
    borderTopColor: colors.border,
    paddingTop: 12,
  },
  changePharmacyText: {
    fontSize: 13,
    color: colors.primaryLight,
    fontWeight: '600',
  },
  // Settings Group Styles
  settingsGroup: {
    backgroundColor: colors.cardBg,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: 16,
    marginBottom: 20,
  },
  settingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 14,
  },
  settingLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  settingIconBox: {
    width: 36,
    height: 36,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  settingLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.text,
  },
  settingSub: {
    fontSize: 11,
    color: colors.textMuted,
    marginTop: 2,
  },
  settingDivider: {
    height: 1,
    backgroundColor: colors.border,
  },
  supportRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 14,
  },
  supportLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  supportLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.text,
  },
  logoutBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.danger,
    borderRadius: 14,
    height: 52,
    gap: 8,
    marginTop: 10,
    shadowColor: colors.danger,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 6,
    elevation: 3,
  },
  logoutBtnText: {
    color: colors.text,
    fontSize: 15,
    fontWeight: 'bold',
  },
  // Modal Styles
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(5, 7, 13, 0.85)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    width: '100%',
    height: '75%',
    backgroundColor: colors.cardBg,
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    borderWidth: 1.5,
    borderColor: colors.border,
    padding: 24,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    width: '100%',
    marginBottom: 16,
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.text,
  },
  closeBtn: {
    padding: 4,
  },
  searchWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.background,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: 14,
    height: 48,
    gap: 8,
    marginBottom: 16,
  },
  searchInput: {
    flex: 1,
    color: colors.text,
    fontSize: 14,
  },
  pharmacyList: {
    flex: 1,
  },
  emptySearchText: {
    color: colors.textMuted,
    fontSize: 13,
    textAlign: 'center',
    marginTop: 30,
  },
  pharmItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  pharmItemCurrent: {
    borderBottomColor: colors.primary,
  },
  pharmItemLeft: {
    flexDirection: 'row',
    gap: 12,
    flex: 0.9,
  },
  pharmItemName: {
    fontSize: 14,
    fontWeight: 'bold',
    color: colors.text,
  },
  pharmItemAddr: {
    fontSize: 12,
    color: colors.textMuted,
    marginTop: 2,
  },
  pharmItemHours: {
    fontSize: 11,
    color: colors.primaryLight,
    marginTop: 2,
    fontWeight: '500',
  },
  activeCheck: {
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: colors.primaryMuted,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
