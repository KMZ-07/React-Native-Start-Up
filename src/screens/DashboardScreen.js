import React, { useState } from 'react';
import { StyleSheet, Text, View, ScrollView, TouchableOpacity, Image, Modal, Dimensions } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../theme/colors';
import Header from '../components/Header';

const { width } = Dimensions.get('window');

export default function DashboardScreen({ onNavigate, user }) {
  const [showHealthCard, setShowHealthCard] = useState(false);

  const quickActions = [
    { id: 'appointments', label: 'Book Visit', icon: 'calendar', color: colors.primary, tab: 'appointments' },
    { id: 'prescriptions', label: 'Refills', icon: 'medical', color: colors.warning, tab: 'prescriptions' },
    { id: 'messages', label: 'Ask Doctor', icon: 'chatbubble-ellipses', color: colors.info, tab: 'messages' },
    { id: 'healthcard', label: 'Health Card', icon: 'qr-code', color: colors.success, action: () => setShowHealthCard(true) },
  ];

  const medications = [
    { id: '1', name: 'Atorvastatin (Lipitor)', dosage: '20mg - Daily', refillsLeft: 3, progress: 0.75, status: 'Active' },
    { id: '2', name: 'Albuterol Inhaler', dosage: '90mcg - As Needed', refillsLeft: 1, progress: 0.25, status: 'Needs Refill' },
    { id: '3', name: 'Lisinopril', dosage: '10mg - Daily', refillsLeft: 0, progress: 0.0, status: 'Expired' },
  ];

  return (
    <View style={styles.container}>
      <Header 
        onNotificationPress={() => alert('Notifications coming soon!')}
        onProfilePress={() => onNavigate('profile')}
      />

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* Banner Card */}
        <View style={styles.bannerCard}>
          <View style={styles.bannerLeft}>
            <Text style={styles.bannerTitle}>Virtual Consultations</Text>
            <Text style={styles.bannerSubtitle}>Connect with doctors from your home 24/7.</Text>
            <TouchableOpacity 
              style={styles.bannerBtn} 
              onPress={() => onNavigate('appointments')}
              activeOpacity={0.8}
            >
              <Text style={styles.bannerBtnText}>Start Now</Text>
              <Ionicons name="chevron-forward" size={14} color={colors.primary} />
            </TouchableOpacity>
          </View>
          <View style={styles.bannerRight}>
            <View style={styles.bannerIconCircle}>
              <Ionicons name="videocam" size={32} color={colors.primaryLight} />
            </View>
          </View>
        </View>

        {/* Quick Actions */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Quick Actions</Text>
        </View>
        <View style={styles.grid}>
          {quickActions.map((action, index) => (
            <TouchableOpacity
              key={action.id}
              style={styles.gridItem}
              onPress={action.tab ? () => onNavigate(action.tab) : action.action}
              activeOpacity={0.7}
            >
              <View style={[styles.gridIconContainer, { backgroundColor: `${action.color}15` }]}>
                <Ionicons name={action.icon} size={24} color={action.color} />
              </View>
              <Text style={styles.gridLabel}>{action.label}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Upcoming Appointment */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Upcoming Appointment</Text>
          <TouchableOpacity onPress={() => onNavigate('appointments')}>
            <Text style={styles.seeAllText}>View All</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.appointmentCard}>
          <View style={styles.doctorInfo}>
            <Image 
              source={{ uri: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=120&q=80' }} 
              style={styles.doctorAvatar} 
            />
            <View style={styles.doctorDetails}>
              <Text style={styles.doctorName}>Dr. Sarah Jenkins</Text>
              <Text style={styles.doctorSpecialty}>Cardiologist • MD</Text>
              <View style={styles.ratingRow}>
                <Ionicons name="star" size={12} color="#F59E0B" />
                <Text style={styles.ratingText}>4.9 (124 reviews)</Text>
              </View>
            </View>
            <View style={styles.telehealthBadge}>
              <Ionicons name="videocam" size={12} color={colors.primaryLight} />
              <Text style={styles.telehealthText}>Video</Text>
            </View>
          </View>

          <View style={styles.divider} />

          <View style={styles.appointmentTimeRow}>
            <View style={styles.timeBlock}>
              <Ionicons name="calendar-outline" size={16} color={colors.textMuted} />
              <Text style={styles.timeText}>Mon, Jun 29</Text>
            </View>
            <View style={styles.timeBlock}>
              <Ionicons name="time-outline" size={16} color={colors.textMuted} />
              <Text style={styles.timeText}>10:30 AM</Text>
            </View>
          </View>

          <TouchableOpacity 
            style={styles.joinButton}
            onPress={() => alert('Launching telehealth consult room...')}
          >
            <Text style={styles.joinButtonText}>Launch Telehealth Room</Text>
            <Ionicons name="arrow-forward" size={16} color={colors.textInverse} />
          </TouchableOpacity>
        </View>

        {/* Active Medications */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Active Medications</Text>
          <TouchableOpacity onPress={() => onNavigate('prescriptions')}>
            <Text style={styles.seeAllText}>Manage</Text>
          </TouchableOpacity>
        </View>

        <ScrollView 
          horizontal 
          showsHorizontalScrollIndicator={false} 
          contentContainerStyle={styles.medicationScroll}
        >
          {medications.map((med) => {
            const isNeedsRefill = med.status === 'Needs Refill';
            const isExpired = med.status === 'Expired';
            let statusColor = colors.success;
            let statusBg = colors.successMuted;

            if (isNeedsRefill) {
              statusColor = colors.warning;
              statusBg = colors.warningMuted;
            } else if (isExpired) {
              statusColor = colors.danger;
              statusBg = 'rgba(239, 68, 68, 0.15)';
            }

            return (
              <View key={med.id} style={styles.medCard}>
                <View style={styles.medHeader}>
                  <View style={[styles.statusBadge, { backgroundColor: statusBg }]}>
                    <Text style={[styles.statusText, { color: statusColor }]}>{med.status}</Text>
                  </View>
                  <Ionicons name="leaf-outline" size={16} color={colors.textMuted} />
                </View>
                
                <Text style={styles.medName} numberOfLines={1}>{med.name}</Text>
                <Text style={styles.medDosage}>{med.dosage}</Text>

                <View style={styles.refillRow}>
                  <Text style={styles.refillsLabel}>Refills left:</Text>
                  <Text style={[styles.refillsVal, { color: isExpired ? colors.danger : colors.text }]}>{med.refillsLeft}</Text>
                </View>

                {/* Progress bar */}
                <View style={styles.progressBarBg}>
                  <View style={[styles.progressBarFill, { width: `${med.progress * 100}%`, backgroundColor: statusColor }]} />
                </View>
              </View>
            );
          })}
        </ScrollView>

        <View style={{ height: 120 }} />
      </ScrollView>

      {/* Digital Health ID Card Modal */}
      <Modal
        animationType="slide"
        transparent={true}
        visible={showHealthCard}
        onRequestClose={() => setShowHealthCard(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Digital Health Card</Text>
              <TouchableOpacity onPress={() => setShowHealthCard(false)} style={styles.closeBtn}>
                <Ionicons name="close" size={24} color={colors.text} />
              </TouchableOpacity>
            </View>

            <View style={styles.idCard}>
              <View style={styles.idCardHeader}>
                <Ionicons name="heart-half-outline" size={26} color={colors.primaryLight} />
                <Text style={styles.idCardLogo}>AURA HEALTH</Text>
              </View>

              <Text style={styles.idCardName}>{user?.name || 'Alex Jones'}</Text>
              <Text style={styles.idCardSub}>Patient ID: AH-9028-482</Text>

              <View style={styles.idDivider} />

              <View style={styles.idGrid}>
                <View style={styles.idGridItem}>
                  <Text style={styles.idGridLabel}>DOB</Text>
                  <Text style={styles.idGridVal}>08/14/1990</Text>
                </View>
                <View style={styles.idGridItem}>
                  <Text style={styles.idGridLabel}>BLOOD GROUP</Text>
                  <Text style={styles.idGridVal}>O-Positive</Text>
                </View>
                <View style={styles.idGridItem}>
                  <Text style={styles.idGridLabel}>INSURANCE</Text>
                  <Text style={styles.idGridVal}>Blue Cross PPO</Text>
                </View>
                <View style={styles.idGridItem}>
                  <Text style={styles.idGridLabel}>RX BIN</Text>
                  <Text style={styles.idGridVal}>610014</Text>
                </View>
              </View>

              <View style={styles.qrContainer}>
                {/* Mock QR Code representation */}
                <View style={styles.qrCodeBox}>
                  {[...Array(6)].map((_, r) => (
                    <View key={r} style={styles.qrRow}>
                      {[...Array(6)].map((_, c) => (
                        <View 
                          key={c} 
                          style={[
                            styles.qrPixel, 
                            { backgroundColor: (r+c) % 2 === 0 || (r===0 && c===0) || (r===5 && c===5) || (r===0 && c===5) || (r===5 && c===0) ? colors.textInverse : 'transparent' }
                          ]} 
                        />
                      ))}
                    </View>
                  ))}
                </View>
                <Text style={styles.qrText}>Scan at pharmacy counter for quick check-in</Text>
              </View>
            </View>

            <TouchableOpacity 
              style={styles.modalActionBtn}
              onPress={() => setShowHealthCard(false)}
            >
              <Text style={styles.modalActionText}>Done</Text>
            </TouchableOpacity>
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
  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: 15,
  },
  bannerCard: {
    flexDirection: 'row',
    backgroundColor: colors.cardBg,
    borderRadius: 20,
    borderWidth: 1.5,
    borderColor: colors.border,
    padding: 18,
    marginBottom: 25,
    alignItems: 'center',
  },
  bannerLeft: {
    flex: 1.3,
  },
  bannerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.text,
  },
  bannerSubtitle: {
    fontSize: 12,
    color: colors.textMuted,
    marginTop: 6,
    lineHeight: 16,
  },
  bannerBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.text,
    alignSelf: 'flex-start',
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 10,
    marginTop: 14,
    gap: 4,
  },
  bannerBtnText: {
    color: colors.primary,
    fontSize: 12,
    fontWeight: 'bold',
  },
  bannerRight: {
    flex: 0.7,
    alignItems: 'flex-end',
  },
  bannerIconCircle: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: colors.primaryMuted,
    alignItems: 'center',
    justifyContent: 'center',
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 14,
  },
  sectionTitle: {
    fontSize: 17,
    fontWeight: 'bold',
    color: colors.text,
    letterSpacing: 0.5,
  },
  seeAllText: {
    fontSize: 13,
    color: colors.primaryLight,
    fontWeight: '600',
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
    marginBottom: 25,
  },
  gridItem: {
    width: (width - 52) / 2,
    backgroundColor: colors.cardBg,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  gridIconContainer: {
    width: 48,
    height: 48,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 10,
  },
  gridLabel: {
    color: colors.text,
    fontSize: 13,
    fontWeight: '600',
  },
  appointmentCard: {
    backgroundColor: colors.cardBg,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 16,
    marginBottom: 25,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.15,
    shadowRadius: 10,
    elevation: 3,
  },
  doctorInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    position: 'relative',
  },
  doctorAvatar: {
    width: 50,
    height: 50,
    borderRadius: 12,
  },
  doctorDetails: {
    marginLeft: 12,
    flex: 1,
  },
  doctorName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.text,
  },
  doctorSpecialty: {
    fontSize: 12,
    color: colors.textMuted,
    marginTop: 2,
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
    gap: 4,
  },
  ratingText: {
    fontSize: 11,
    color: colors.textMuted,
  },
  telehealthBadge: {
    position: 'absolute',
    top: 0,
    right: 0,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.primaryMuted,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
    gap: 4,
  },
  telehealthText: {
    color: colors.primaryLight,
    fontSize: 10,
    fontWeight: '700',
  },
  divider: {
    height: 1,
    backgroundColor: colors.border,
    marginVertical: 14,
  },
  appointmentTimeRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 14,
  },
  timeBlock: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  timeText: {
    fontSize: 13,
    color: colors.text,
    fontWeight: '500',
  },
  joinButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.primary,
    paddingVertical: 12,
    borderRadius: 12,
    gap: 6,
  },
  joinButtonText: {
    color: colors.textInverse,
    fontSize: 13,
    fontWeight: 'bold',
  },
  medicationScroll: {
    gap: 12,
    paddingRight: 20,
  },
  medCard: {
    width: 200,
    backgroundColor: colors.cardBg,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 14,
  },
  medHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  statusBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  statusText: {
    fontSize: 10,
    fontWeight: 'bold',
  },
  medName: {
    fontSize: 15,
    fontWeight: 'bold',
    color: colors.text,
    marginBottom: 2,
  },
  medDosage: {
    fontSize: 12,
    color: colors.textMuted,
    marginBottom: 14,
  },
  refillRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  refillsLabel: {
    fontSize: 11,
    color: colors.textMuted,
  },
  refillsVal: {
    fontSize: 11,
    fontWeight: 'bold',
  },
  progressBarBg: {
    height: 5,
    borderRadius: 2.5,
    backgroundColor: colors.border,
    overflow: 'hidden',
  },
  progressBarFill: {
    height: '100%',
    borderRadius: 2.5,
  },
  // Modal Styles
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(5, 7, 13, 0.85)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  modalContent: {
    width: '100%',
    backgroundColor: colors.cardBg,
    borderRadius: 24,
    borderWidth: 1.5,
    borderColor: colors.border,
    padding: 24,
    alignItems: 'center',
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    width: '100%',
    marginBottom: 20,
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.text,
  },
  closeBtn: {
    padding: 4,
  },
  idCard: {
    width: '100%',
    backgroundColor: 'linear-gradient(135deg, #1E3A5F 0%, #131A2E 100%)', // Fallback backings
    backgroundColor: colors.cardBgSecondary,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 20,
    shadowColor: colors.primary,
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.15,
    shadowRadius: 15,
    elevation: 8,
    marginBottom: 20,
  },
  idCardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 18,
  },
  idCardLogo: {
    fontSize: 15,
    fontWeight: '800',
    letterSpacing: 1.5,
    color: colors.text,
  },
  idCardName: {
    fontSize: 20,
    fontWeight: 'bold',
    color: colors.text,
  },
  idCardSub: {
    fontSize: 12,
    color: colors.textMuted,
    marginTop: 2,
    marginBottom: 16,
  },
  idDivider: {
    height: 1,
    backgroundColor: colors.border,
    marginBottom: 16,
  },
  idGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    rowGap: 14,
    columnGap: 20,
    marginBottom: 20,
  },
  idGridItem: {
    width: '45%',
  },
  idGridLabel: {
    fontSize: 9,
    color: colors.textMuted,
    fontWeight: '700',
    letterSpacing: 0.8,
  },
  idGridVal: {
    fontSize: 13,
    fontWeight: '600',
    color: colors.text,
    marginTop: 2,
  },
  qrContainer: {
    alignItems: 'center',
    backgroundColor: colors.text,
    borderRadius: 14,
    padding: 14,
    marginTop: 10,
  },
  qrCodeBox: {
    width: 70,
    height: 70,
    padding: 4,
    flexDirection: 'column',
    justifyContent: 'space-between',
  },
  qrRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    height: 8,
  },
  qrPixel: {
    width: 8,
    height: 8,
    borderRadius: 1,
  },
  qrText: {
    fontSize: 10,
    color: colors.secondary,
    fontWeight: '600',
    marginTop: 10,
    textAlign: 'center',
  },
  modalActionBtn: {
    backgroundColor: colors.primary,
    width: '100%',
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
  },
  modalActionText: {
    color: colors.textInverse,
    fontSize: 15,
    fontWeight: 'bold',
  },
});
