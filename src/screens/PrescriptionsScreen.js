import React, { useState } from 'react';
import { StyleSheet, Text, View, ScrollView, TouchableOpacity, TextInput, Modal, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../theme/colors';
import Header from '../components/Header';

export default function PrescriptionsScreen() {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState('All');
  const [selectedPrescription, setSelectedPrescription] = useState(null);
  const [showRefillModal, setShowRefillModal] = useState(false);
  const [selectedPharmacy, setSelectedPharmacy] = useState('cvs'); // default cvs
  const [refillNote, setRefillNote] = useState('');

  // Initial prescriptions state to simulate state changes on refill requests
  const [prescriptions, setPrescriptions] = useState([
    { 
      id: 'rx-1', 
      name: 'Atorvastatin (Lipitor)', 
      dosage: '20mg - Oral Tablet', 
      frequency: 'Once daily at bedtime', 
      prescribedBy: 'Dr. Sarah Jenkins',
      refillsLeft: 3, 
      status: 'Active', 
      rxNumber: 'RX-9821734',
      pharmacyName: 'CVS Pharmacy #4823',
      pharmacyAddress: '1024 Broadway St, New York, NY'
    },
    { 
      id: 'rx-2', 
      name: 'Albuterol HFA Inhaler', 
      dosage: '90mcg/actuation', 
      frequency: '2 puffs every 4-6 hours as needed', 
      prescribedBy: 'Dr. Robert Chen',
      refillsLeft: 1, 
      status: 'Refill Needed', 
      rxNumber: 'RX-4418290',
      pharmacyName: 'CVS Pharmacy #4823',
      pharmacyAddress: '1024 Broadway St, New York, NY'
    },
    { 
      id: 'rx-3', 
      name: 'Lisinopril (Zestril)', 
      dosage: '10mg - Oral Tablet', 
      frequency: 'Once daily in the morning', 
      prescribedBy: 'Dr. Sarah Jenkins',
      refillsLeft: 0, 
      status: 'Expired', 
      rxNumber: 'RX-1029837',
      pharmacyName: 'Walgreens Pharmacy #1204',
      pharmacyAddress: '550 5th Ave, New York, NY'
    },
    { 
      id: 'rx-4', 
      name: 'Amoxicillin', 
      dosage: '500mg - Capsule', 
      frequency: 'Three times daily for 10 days', 
      prescribedBy: 'Dr. Julia Adams',
      refillsLeft: 0, 
      status: 'Completed', 
      rxNumber: 'RX-6712903',
      pharmacyName: 'CVS Pharmacy #4823',
      pharmacyAddress: '1024 Broadway St, New York, NY'
    }
  ]);

  const pharmacies = [
    { id: 'cvs', name: 'CVS Pharmacy #4823', address: '1024 Broadway St, New York, NY', phone: '(212) 555-0190' },
    { id: 'walgreens', name: 'Walgreens Pharmacy #1204', address: '550 5th Ave, New York, NY', phone: '(212) 555-0322' },
    { id: 'custom', name: 'Methodist Health Shared Pharmacy', address: '888 Park Ave, New York, NY', phone: '(212) 555-9000' }
  ];

  const handleRefillSubmit = () => {
    if (!selectedPrescription) return;

    const pharmacy = pharmacies.find(p => p.id === selectedPharmacy);

    // Update prescription status locally
    setPrescriptions(prev => prev.map(rx => {
      if (rx.id === selectedPrescription.id) {
        return {
          ...rx,
          status: 'Refill Pending',
          pharmacyName: pharmacy.name,
          pharmacyAddress: pharmacy.address
        };
      }
      return rx;
    }));

    setShowRefillModal(false);
    setRefillNote('');
    
    Alert.alert(
      "Refill Requested",
      `Your request for ${selectedPrescription.name} has been sent to ${pharmacy.name}. The clinic and pharmacist will verify details shortly.`,
      [{ text: "OK" }]
    );
  };

  const openRefillModal = (rx) => {
    setSelectedPrescription(rx);
    // Auto-select match if possible
    const matchingPharm = pharmacies.find(p => rx.pharmacyName.includes(p.name.split(' ')[0]));
    if (matchingPharm) {
      setSelectedPharmacy(matchingPharm.id);
    }
    setShowRefillModal(true);
  };

  // Filtering & Searching logic
  const filteredPrescriptions = prescriptions.filter(rx => {
    const matchesSearch = rx.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          rx.rxNumber.toLowerCase().includes(searchQuery.toLowerCase());
    
    if (!matchesSearch) return false;
    if (activeFilter === 'All') return true;
    if (activeFilter === 'Active') return rx.status === 'Active';
    if (activeFilter === 'Refills') return rx.status === 'Refill Needed' || rx.status === 'Refill Pending';
    if (activeFilter === 'History') return rx.status === 'Expired' || rx.status === 'Completed';
    return true;
  });

  const getStatusStyle = (status) => {
    switch (status) {
      case 'Active':
        return { color: colors.success, bg: colors.successMuted };
      case 'Refill Needed':
        return { color: colors.warning, bg: colors.warningMuted };
      case 'Refill Pending':
        return { color: colors.info, bg: 'rgba(59, 130, 246, 0.15)' };
      case 'Expired':
        return { color: colors.danger, bg: 'rgba(239, 68, 68, 0.15)' };
      default:
        return { color: colors.textMuted, bg: colors.border };
    }
  };

  return (
    <View style={styles.container}>
      <Header title="Prescriptions" subtitle="Manage meds and order refills" />

      {/* Search and Filters */}
      <View style={styles.topContainer}>
        <View style={styles.searchWrapper}>
          <Ionicons name="search" size={18} color={colors.textMuted} />
          <TextInput
            style={styles.searchInput}
            placeholder="Search by medicine name or Rx..."
            placeholderTextColor={colors.textMuted}
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
          {searchQuery ? (
            <TouchableOpacity onPress={() => setSearchQuery('')}>
              <Ionicons name="close-circle" size={18} color={colors.textMuted} />
            </TouchableOpacity>
          ) : null}
        </View>

        <View style={styles.filterRow}>
          {['All', 'Active', 'Refills', 'History'].map(filter => (
            <TouchableOpacity
              key={filter}
              style={[styles.filterBtn, activeFilter === filter && styles.filterBtnActive]}
              onPress={() => setActiveFilter(filter)}
            >
              <Text style={[styles.filterBtnText, activeFilter === filter && styles.filterBtnTextActive]}>
                {filter}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      {/* Main List */}
      <ScrollView contentContainerStyle={styles.scrollList} showsVerticalScrollIndicator={false}>
        {filteredPrescriptions.length === 0 ? (
          <View style={styles.emptyContainer}>
            <Ionicons name="document-text-outline" size={48} color={colors.border} />
            <Text style={styles.emptyText}>No prescriptions found</Text>
            <Text style={styles.emptySubText}>Try searching for a different drug or changing your filter.</Text>
          </View>
        ) : (
          filteredPrescriptions.map(rx => {
            const stylesColor = getStatusStyle(rx.status);
            const canRequestRefill = rx.refillsLeft > 0 && rx.status !== 'Refill Pending';

            return (
              <View key={rx.id} style={styles.rxCard}>
                <View style={styles.rxCardHeader}>
                  <View>
                    <Text style={styles.rxName}>{rx.name}</Text>
                    <Text style={styles.rxNumberText}>Rx: {rx.rxNumber}</Text>
                  </View>
                  <View style={[styles.badge, { backgroundColor: stylesColor.bg }]}>
                    <Text style={[styles.badgeText, { color: stylesColor.color }]}>{rx.status}</Text>
                  </View>
                </View>

                <View style={styles.rxDetails}>
                  <View style={styles.detailRow}>
                    <Ionicons name="flask-outline" size={16} color={colors.primaryLight} style={styles.detailIcon} />
                    <View>
                      <Text style={styles.detailLabel}>Dosage & Type</Text>
                      <Text style={styles.detailVal}>{rx.dosage}</Text>
                    </View>
                  </View>

                  <View style={styles.detailRow}>
                    <Ionicons name="time-outline" size={16} color={colors.primaryLight} style={styles.detailIcon} />
                    <View>
                      <Text style={styles.detailLabel}>Directions</Text>
                      <Text style={styles.detailVal}>{rx.frequency}</Text>
                    </View>
                  </View>

                  <View style={styles.detailRow}>
                    <Ionicons name="business-outline" size={16} color={colors.primaryLight} style={styles.detailIcon} />
                    <View>
                      <Text style={styles.detailLabel}>Assigned Pharmacy</Text>
                      <Text style={styles.detailVal} numberOfLines={1}>{rx.pharmacyName}</Text>
                      <Text style={styles.pharmacySubVal} numberOfLines={1}>{rx.pharmacyAddress}</Text>
                    </View>
                  </View>
                </View>

                <View style={styles.rxFooter}>
                  <View style={styles.refillsCounter}>
                    <Text style={styles.refillsCountLabel}>Refills Remaining</Text>
                    <Text style={styles.refillsCountVal}>{rx.refillsLeft}</Text>
                  </View>

                  {canRequestRefill ? (
                    <TouchableOpacity 
                      style={styles.refillBtn}
                      onPress={() => openRefillModal(rx)}
                    >
                      <Text style={styles.refillBtnText}>Request Refill</Text>
                      <Ionicons name="sync-outline" size={14} color={colors.textInverse} />
                    </TouchableOpacity>
                  ) : rx.status === 'Refill Pending' ? (
                    <View style={styles.pendingStatusBox}>
                      <Ionicons name="hourglass-outline" size={14} color={colors.info} />
                      <Text style={styles.pendingStatusText}>Refill Pending Review</Text>
                    </View>
                  ) : (
                    <TouchableOpacity 
                      style={styles.disabledBtn}
                      disabled={true}
                    >
                      <Text style={styles.disabledBtnText}>No Refills Left</Text>
                    </TouchableOpacity>
                  )}
                </View>
              </View>
            );
          })
        )}
        <View style={{ height: 120 }} />
      </ScrollView>

      {/* Refill Request Dialog Modal */}
      <Modal
        animationType="slide"
        transparent={true}
        visible={showRefillModal}
        onRequestClose={() => setShowRefillModal(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Refill Verification</Text>
              <TouchableOpacity onPress={() => setShowRefillModal(false)} style={styles.closeBtn}>
                <Ionicons name="close" size={24} color={colors.text} />
              </TouchableOpacity>
            </View>

            {selectedPrescription && (
              <ScrollView style={styles.modalForm} showsVerticalScrollIndicator={false}>
                <View style={styles.confirmBox}>
                  <Text style={styles.confirmLabel}>MEDICATION</Text>
                  <Text style={styles.confirmRxName}>{selectedPrescription.name}</Text>
                  <Text style={styles.confirmRxSub}>{selectedPrescription.dosage} • Rx {selectedPrescription.rxNumber}</Text>
                  <Text style={styles.confirmDoctor}>Prescribed by: {selectedPrescription.prescribedBy}</Text>
                </View>

                {/* Shared Pharmacy Selector */}
                <Text style={styles.fieldLabel}>CHOOSE PHARMACY FOR PICKUP</Text>
                {pharmacies.map((pharm) => {
                  const isSelected = selectedPharmacy === pharm.id;
                  return (
                    <TouchableOpacity
                      key={pharm.id}
                      style={[styles.pharmacyOption, isSelected && styles.pharmacyOptionSelected]}
                      onPress={() => setSelectedPharmacy(pharm.id)}
                    >
                      <View style={styles.radioCircle}>
                        {isSelected && <View style={styles.radioDot} />}
                      </View>
                      <View style={styles.pharmacyOptionDetails}>
                        <Text style={styles.pharmName}>{pharm.name}</Text>
                        <Text style={styles.pharmAddr}>{pharm.address}</Text>
                        <Text style={styles.pharmPhone}>{pharm.phone}</Text>
                      </View>
                    </TouchableOpacity>
                  );
                })}

                <Text style={styles.fieldLabel}>ADDITIONAL NOTES FOR PHARMACIST</Text>
                <TextInput
                  style={styles.notesInput}
                  multiline={true}
                  numberOfLines={3}
                  placeholder="E.g., I'd like generic brand only, or please package for early morning pickup..."
                  placeholderTextColor={colors.textMuted}
                  value={refillNote}
                  onChangeText={setRefillNote}
                />

                <TouchableOpacity 
                  style={styles.submitBtn}
                  onPress={handleRefillSubmit}
                >
                  <Text style={styles.submitBtnText}>Submit Refill Request</Text>
                  <Ionicons name="checkmark-circle" size={18} color={colors.textInverse} />
                </TouchableOpacity>

                <View style={{ height: 20 }} />
              </ScrollView>
            )}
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
  topContainer: {
    paddingHorizontal: 20,
    paddingTop: 10,
    paddingBottom: 5,
    backgroundColor: colors.background,
  },
  searchWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.cardBg,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: 14,
    height: 48,
    gap: 8,
    marginBottom: 14,
  },
  searchInput: {
    flex: 1,
    color: colors.text,
    fontSize: 14,
  },
  filterRow: {
    flexDirection: 'row',
    gap: 8,
  },
  filterBtn: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 10,
    backgroundColor: colors.cardBg,
    borderWidth: 1,
    borderColor: colors.border,
  },
  filterBtnActive: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  filterBtnText: {
    color: colors.textMuted,
    fontSize: 13,
    fontWeight: '600',
  },
  filterBtnTextActive: {
    color: colors.textInverse,
    fontWeight: '700',
  },
  scrollList: {
    paddingHorizontal: 20,
    paddingTop: 15,
  },
  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 60,
  },
  emptyText: {
    color: colors.text,
    fontSize: 16,
    fontWeight: 'bold',
    marginTop: 15,
  },
  emptySubText: {
    color: colors.textMuted,
    fontSize: 13,
    textAlign: 'center',
    marginTop: 6,
    paddingHorizontal: 30,
  },
  rxCard: {
    backgroundColor: colors.cardBg,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 16,
    marginBottom: 16,
  },
  rxCardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 14,
  },
  rxName: {
    fontSize: 17,
    fontWeight: 'bold',
    color: colors.text,
  },
  rxNumberText: {
    fontSize: 12,
    color: colors.textMuted,
    marginTop: 2,
  },
  badge: {
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 8,
  },
  badgeText: {
    fontSize: 11,
    fontWeight: 'bold',
  },
  rxDetails: {
    gap: 12,
    marginBottom: 16,
    backgroundColor: colors.background,
    borderRadius: 14,
    padding: 12,
    borderWidth: 0.5,
    borderColor: colors.border,
  },
  detailRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  detailIcon: {
    marginTop: 2,
    marginRight: 10,
  },
  detailLabel: {
    fontSize: 9,
    fontWeight: '700',
    color: colors.textMuted,
    letterSpacing: 0.5,
  },
  detailVal: {
    fontSize: 13,
    color: colors.text,
    marginTop: 1,
    fontWeight: '500',
  },
  pharmacySubVal: {
    fontSize: 11,
    color: colors.textMuted,
    marginTop: 1,
  },
  rxFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: colors.border,
    paddingTop: 12,
  },
  refillsCounter: {
    flexDirection: 'column',
  },
  refillsCountLabel: {
    fontSize: 11,
    color: colors.textMuted,
  },
  refillsCountVal: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.text,
    marginTop: 2,
  },
  refillBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: colors.primary,
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 10,
  },
  refillBtnText: {
    color: colors.textInverse,
    fontSize: 13,
    fontWeight: 'bold',
  },
  pendingStatusBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: 'rgba(59, 130, 246, 0.1)',
    borderWidth: 0.5,
    borderColor: colors.info,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 10,
  },
  pendingStatusText: {
    color: colors.info,
    fontSize: 12,
    fontWeight: '600',
  },
  disabledBtn: {
    backgroundColor: colors.border,
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 10,
  },
  disabledBtnText: {
    color: colors.textMuted,
    fontSize: 13,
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
    maxHeight: '85%',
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
    marginBottom: 20,
  },
  modalTitle: {
    fontSize: 19,
    fontWeight: 'bold',
    color: colors.text,
  },
  closeBtn: {
    padding: 4,
  },
  modalForm: {
    width: '100%',
  },
  confirmBox: {
    backgroundColor: colors.background,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 16,
    marginBottom: 20,
  },
  confirmLabel: {
    fontSize: 9,
    fontWeight: '700',
    color: colors.primaryLight,
    letterSpacing: 0.8,
    marginBottom: 6,
  },
  confirmRxName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.text,
  },
  confirmRxSub: {
    fontSize: 12,
    color: colors.textMuted,
    marginTop: 2,
  },
  confirmDoctor: {
    fontSize: 12,
    color: colors.text,
    marginTop: 6,
    fontWeight: '500',
  },
  fieldLabel: {
    fontSize: 10,
    fontWeight: '700',
    color: colors.textMuted,
    letterSpacing: 0.8,
    marginBottom: 10,
  },
  pharmacyOption: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.background,
    borderWidth: 1.5,
    borderColor: colors.border,
    borderRadius: 14,
    padding: 14,
    marginBottom: 10,
  },
  pharmacyOptionSelected: {
    borderColor: colors.primary,
    backgroundColor: colors.primaryMuted,
  },
  radioCircle: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: colors.textMuted,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  radioDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: colors.primaryLight,
  },
  pharmacyOptionDetails: {
    flex: 1,
  },
  pharmName: {
    fontSize: 14,
    fontWeight: 'bold',
    color: colors.text,
  },
  pharmAddr: {
    fontSize: 12,
    color: colors.textMuted,
    marginTop: 2,
  },
  pharmPhone: {
    fontSize: 11,
    color: colors.primaryLight,
    marginTop: 2,
    fontWeight: '500',
  },
  notesInput: {
    backgroundColor: colors.background,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 14,
    color: colors.text,
    padding: 12,
    fontSize: 13,
    height: 80,
    textAlignVertical: 'top',
    marginBottom: 24,
  },
  submitBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.primary,
    borderRadius: 14,
    height: 52,
    gap: 8,
    shadowColor: colors.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 6,
    elevation: 3,
  },
  submitBtnText: {
    color: colors.textInverse,
    fontSize: 15,
    fontWeight: 'bold',
  },
});
