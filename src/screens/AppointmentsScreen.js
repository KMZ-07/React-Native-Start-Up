import React, { useState } from 'react';
import { StyleSheet, Text, View, ScrollView, TouchableOpacity, Image, Alert, Dimensions } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../theme/colors';
import Header from '../components/Header';

export default function AppointmentsScreen() {
  const [activeSegment, setActiveSegment] = useState('upcoming'); // 'upcoming' or 'book'
  const [selectedDoctor, setSelectedDoctor] = useState(null);
  const [selectedDate, setSelectedDate] = useState('29'); // Mon 29 default
  const [selectedTime, setSelectedTime] = useState(null);
  const [visitType, setVisitType] = useState('video'); // 'video' or 'in-person'

  // Local state for list of appointments
  const [appointments, setAppointments] = useState([
    {
      id: 'apt-1',
      doctor: 'Dr. Sarah Jenkins',
      specialty: 'Cardiologist • MD',
      avatar: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=120&q=80',
      date: 'Mon, Jun 29',
      time: '10:30 AM',
      type: 'video',
      status: 'Confirmed'
    },
    {
      id: 'apt-2',
      doctor: 'Dr. Robert Chen',
      specialty: 'General Practitioner',
      avatar: 'https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&w=120&q=80',
      date: 'Thu, Jul 02',
      time: '2:15 PM',
      type: 'in-person',
      status: 'Confirmed'
    }
  ]);

  const doctors = [
    {
      id: 'doc-1',
      name: 'Dr. Sarah Jenkins',
      specialty: 'Cardiologist • MD',
      rating: '4.9',
      reviews: 124,
      avatar: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=120&q=80',
    },
    {
      id: 'doc-2',
      name: 'Dr. Robert Chen',
      specialty: 'General Practitioner',
      rating: '4.8',
      reviews: 98,
      avatar: 'https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&w=120&q=80',
    },
    {
      id: 'doc-3',
      name: 'Dr. Julia Adams',
      specialty: 'Dermatologist',
      rating: '4.9',
      reviews: 85,
      avatar: 'https://images.unsplash.com/photo-1594824813573-246434e33963?auto=format&fit=crop&w=120&q=80',
    }
  ];

  const calendarDays = [
    { day: 'Mon', date: '29', month: 'Jun' },
    { day: 'Tue', date: '30', month: 'Jun' },
    { day: 'Wed', date: '01', month: 'Jul' },
    { day: 'Thu', date: '02', month: 'Jul' },
    { day: 'Fri', date: '03', month: 'Jul' },
    { day: 'Sat', date: '04', month: 'Jul' },
    { day: 'Sun', date: '05', month: 'Jul' },
  ];

  const timeSlots = [
    '09:00 AM', '10:30 AM', '11:15 AM', '01:30 PM', '02:15 PM', '03:45 PM'
  ];

  const handleBookAppointment = () => {
    if (!selectedDoctor) {
      Alert.alert("Missing Selection", "Please choose a doctor first.");
      return;
    }
    if (!selectedTime) {
      Alert.alert("Missing Selection", "Please choose an appointment time slot.");
      return;
    }

    const dayObj = calendarDays.find(d => d.date === selectedDate);
    const dateStr = `${dayObj.day}, ${dayObj.month} ${dayObj.date}`;

    const newAppointment = {
      id: `apt-${Date.now()}`,
      doctor: selectedDoctor.name,
      specialty: selectedDoctor.specialty,
      avatar: selectedDoctor.avatar,
      date: dateStr,
      time: selectedTime,
      type: visitType,
      status: 'Confirmed'
    };

    setAppointments(prev => [newAppointment, ...prev]);

    // Reset Booking state and toggle segment back to upcoming
    setSelectedDoctor(null);
    setSelectedTime(null);
    setActiveSegment('upcoming');

    Alert.alert(
      "Booking Confirmed!",
      `Your consultation with ${selectedDoctor.name} has been booked successfully for ${dateStr} at ${selectedTime}.`,
      [{ text: "Great" }]
    );
  };

  return (
    <View style={styles.container}>
      <Header title="Appointments" subtitle="Schedule and view medical visits" />

      {/* Segment Control */}
      <View style={styles.segmentWrapper}>
        <View style={styles.segmentBar}>
          <TouchableOpacity
            style={[styles.segmentBtn, activeSegment === 'upcoming' && styles.segmentBtnActive]}
            onPress={() => setActiveSegment('upcoming')}
          >
            <Text style={[styles.segmentText, activeSegment === 'upcoming' && styles.segmentTextActive]}>
              My Visits
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.segmentBtn, activeSegment === 'book' && styles.segmentBtnActive]}
            onPress={() => setActiveSegment('book')}
          >
            <Text style={[styles.segmentText, activeSegment === 'book' && styles.segmentTextActive]}>
              Book New
            </Text>
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContainer} showsVerticalScrollIndicator={false}>
        {activeSegment === 'upcoming' ? (
          // My Visits List
          <View style={styles.listSection}>
            {appointments.length === 0 ? (
              <View style={styles.emptyContainer}>
                <Ionicons name="calendar-outline" size={48} color={colors.border} />
                <Text style={styles.emptyText}>No visits scheduled</Text>
                <Text style={styles.emptySubText}>Tap "Book New" at the top to schedule your doctor appointment.</Text>
              </View>
            ) : (
              appointments.map((apt) => (
                <View key={apt.id} style={styles.visitCard}>
                  <View style={styles.cardHeader}>
                    <View style={styles.doctorHeader}>
                      <Image source={{ uri: apt.avatar }} style={styles.doctorThumb} />
                      <View>
                        <Text style={styles.doctorName}>{apt.doctor}</Text>
                        <Text style={styles.doctorSpecialty}>{apt.specialty}</Text>
                      </View>
                    </View>
                    <View style={[styles.typeBadge, { backgroundColor: apt.type === 'video' ? colors.primaryMuted : 'rgba(59, 130, 246, 0.15)' }]}>
                      <Ionicons name={apt.type === 'video' ? 'videocam' : 'location'} size={12} color={apt.type === 'video' ? colors.primaryLight : colors.info} />
                      <Text style={[styles.typeBadgeText, { color: apt.type === 'video' ? colors.primaryLight : colors.info }]}>
                        {apt.type === 'video' ? 'Video' : 'In-Clinic'}
                      </Text>
                    </View>
                  </View>

                  <View style={styles.divider} />

                  <View style={styles.scheduleDetails}>
                    <View style={styles.scheduleBlock}>
                      <Ionicons name="calendar" size={15} color={colors.textMuted} />
                      <Text style={styles.scheduleText}>{apt.date}</Text>
                    </View>
                    <View style={styles.scheduleBlock}>
                      <Ionicons name="time" size={15} color={colors.textMuted} />
                      <Text style={styles.scheduleText}>{apt.time}</Text>
                    </View>
                  </View>

                  <View style={styles.cardActions}>
                    <TouchableOpacity 
                      style={styles.cancelBtn}
                      onPress={() => {
                        Alert.alert(
                          "Cancel Appointment",
                          "Are you sure you want to cancel this appointment?",
                          [
                            { text: "No", style: "cancel" },
                            { text: "Yes", style: "destructive", onPress: () => setAppointments(prev => prev.filter(a => a.id !== apt.id)) }
                          ]
                        );
                      }}
                    >
                      <Text style={styles.cancelBtnText}>Cancel</Text>
                    </TouchableOpacity>

                    {apt.type === 'video' ? (
                      <TouchableOpacity 
                        style={styles.actionBtn}
                        onPress={() => alert('Opening consultation link...')}
                      >
                        <Text style={styles.actionBtnText}>Join Room</Text>
                        <Ionicons name="videocam-outline" size={14} color={colors.textInverse} />
                      </TouchableOpacity>
                    ) : (
                      <TouchableOpacity 
                        style={styles.actionBtn}
                        onPress={() => alert('Navigating to clinic location...')}
                      >
                        <Text style={styles.actionBtnText}>Get Directions</Text>
                        <Ionicons name="map-outline" size={14} color={colors.textInverse} />
                      </TouchableOpacity>
                    )}
                  </View>
                </View>
              ))
            )}
          </View>
        ) : (
          // Book Appointment Screen
          <View style={styles.bookSection}>
            
            {/* Step 1: Select Doctor */}
            <Text style={styles.sectionLabel}>1. SELECT HEALTHCARE PROVIDER</Text>
            {doctors.map(doc => {
              const isSelected = selectedDoctor?.id === doc.id;
              return (
                <TouchableOpacity
                  key={doc.id}
                  style={[styles.doctorSelectCard, isSelected && styles.doctorSelectCardActive]}
                  onPress={() => setSelectedDoctor(doc)}
                >
                  <Image source={{ uri: doc.avatar }} style={styles.doctorSelectAvatar} />
                  <View style={styles.doctorSelectDetails}>
                    <Text style={styles.docSelectName}>{doc.name}</Text>
                    <Text style={styles.docSelectSpecialty}>{doc.specialty}</Text>
                    <View style={styles.ratingRow}>
                      <Ionicons name="star" size={12} color="#F59E0B" />
                      <Text style={styles.ratingText}>{doc.rating} ({doc.reviews} reviews)</Text>
                    </View>
                  </View>
                  <View style={[styles.selectRadio, isSelected && styles.selectRadioActive]}>
                    {isSelected && <Ionicons name="checkmark" size={14} color={colors.textInverse} />}
                  </View>
                </TouchableOpacity>
              );
            })}

            {/* Step 2: Date Selector */}
            <Text style={styles.sectionLabel}>2. SELECT DATE</Text>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.calendarReel}>
              {calendarDays.map((day) => {
                const isSelected = selectedDate === day.date;
                return (
                  <TouchableOpacity
                    key={day.date}
                    style={[styles.calendarDayCard, isSelected && styles.calendarDayCardActive]}
                    onPress={() => setSelectedDate(day.date)}
                  >
                    <Text style={[styles.calMonthText, isSelected && styles.calMonthTextActive]}>{day.month}</Text>
                    <Text style={[styles.calDateText, isSelected && styles.calDateTextActive]}>{day.date}</Text>
                    <Text style={[styles.calDayText, isSelected && styles.calDayTextActive]}>{day.day}</Text>
                  </TouchableOpacity>
                );
              })}
            </ScrollView>

            {/* Step 3: Type Selector */}
            <Text style={styles.sectionLabel}>3. SELECT CONSULTATION TYPE</Text>
            <View style={styles.typeRow}>
              <TouchableOpacity
                style={[styles.typeBtn, visitType === 'video' && styles.typeBtnActive]}
                onPress={() => setVisitType('video')}
              >
                <Ionicons name="videocam" size={20} color={visitType === 'video' ? colors.primaryLight : colors.textMuted} />
                <Text style={[styles.typeBtnText, visitType === 'video' && styles.typeBtnTextActive]}>Video Consult</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[styles.typeBtn, visitType === 'in-person' && styles.typeBtnActive]}
                onPress={() => setVisitType('in-person')}
              >
                <Ionicons name="business" size={20} color={visitType === 'in-person' ? colors.primaryLight : colors.textMuted} />
                <Text style={[styles.typeBtnText, visitType === 'in-person' && styles.typeBtnTextActive]}>In-Person Visit</Text>
              </TouchableOpacity>
            </View>

            {/* Step 4: Time Slots */}
            <Text style={styles.sectionLabel}>4. AVAILABLE TIME SLOTS</Text>
            <View style={styles.slotsGrid}>
              {timeSlots.map((slot) => {
                const isSelected = selectedTime === slot;
                return (
                  <TouchableOpacity
                    key={slot}
                    style={[styles.slotChip, isSelected && styles.slotChipActive]}
                    onPress={() => setSelectedTime(slot)}
                  >
                    <Text style={[styles.slotText, isSelected && styles.slotTextActive]}>{slot}</Text>
                  </TouchableOpacity>
                );
              })}
            </View>

            {/* Submit Button */}
            <TouchableOpacity 
              style={styles.bookConfirmBtn}
              onPress={handleBookAppointment}
            >
              <Text style={styles.bookConfirmBtnText}>Confirm Appointment booking</Text>
              <Ionicons name="calendar-outline" size={16} color={colors.textInverse} />
            </TouchableOpacity>
          </View>
        )}
        <View style={{ height: 120 }} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  segmentWrapper: {
    paddingHorizontal: 20,
    marginTop: 10,
    backgroundColor: colors.background,
  },
  segmentBar: {
    flexDirection: 'row',
    height: 48,
    backgroundColor: colors.cardBg,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 4,
  },
  segmentBtn: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 10,
  },
  segmentBtnActive: {
    backgroundColor: colors.primary,
  },
  segmentText: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.textMuted,
  },
  segmentTextActive: {
    color: colors.textInverse,
    fontWeight: '700',
  },
  scrollContainer: {
    paddingHorizontal: 20,
    paddingTop: 15,
  },
  listSection: {
    gap: 16,
  },
  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 80,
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
  visitCard: {
    backgroundColor: colors.cardBg,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 16,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  doctorHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  doctorThumb: {
    width: 44,
    height: 44,
    borderRadius: 10,
  },
  doctorName: {
    fontSize: 15,
    fontWeight: 'bold',
    color: colors.text,
  },
  doctorSpecialty: {
    fontSize: 11,
    color: colors.textMuted,
    marginTop: 2,
  },
  typeBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },
  typeBadgeText: {
    fontSize: 10,
    fontWeight: '700',
  },
  divider: {
    height: 1,
    backgroundColor: colors.border,
    marginVertical: 14,
  },
  scheduleDetails: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: colors.background,
    borderRadius: 12,
    borderWidth: 0.5,
    borderColor: colors.border,
    padding: 12,
    marginBottom: 14,
  },
  scheduleBlock: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  scheduleText: {
    fontSize: 13,
    fontWeight: '500',
    color: colors.text,
  },
  cardActions: {
    flexDirection: 'row',
    gap: 10,
  },
  cancelBtn: {
    flex: 0.8,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1.5,
    borderColor: colors.border,
    borderRadius: 10,
    height: 40,
  },
  cancelBtnText: {
    color: colors.textMuted,
    fontSize: 13,
    fontWeight: '600',
  },
  actionBtn: {
    flex: 1.2,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    backgroundColor: colors.primary,
    borderRadius: 10,
    height: 40,
  },
  actionBtnText: {
    color: colors.textInverse,
    fontSize: 13,
    fontWeight: 'bold',
  },
  // Booking Panel Styles
  bookSection: {
    gap: 16,
  },
  sectionLabel: {
    fontSize: 10,
    fontWeight: '700',
    color: colors.textMuted,
    letterSpacing: 1,
    marginTop: 8,
  },
  doctorSelectCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.cardBg,
    borderRadius: 16,
    borderWidth: 1.5,
    borderColor: colors.border,
    padding: 14,
  },
  doctorSelectCardActive: {
    borderColor: colors.primary,
    backgroundColor: colors.primaryMuted,
  },
  doctorSelectAvatar: {
    width: 46,
    height: 46,
    borderRadius: 10,
  },
  doctorSelectDetails: {
    marginLeft: 12,
    flex: 1,
  },
  docSelectName: {
    fontSize: 15,
    fontWeight: 'bold',
    color: colors.text,
  },
  docSelectSpecialty: {
    fontSize: 11,
    color: colors.textMuted,
    marginTop: 2,
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginTop: 4,
  },
  ratingText: {
    fontSize: 11,
    color: colors.textMuted,
  },
  selectRadio: {
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 2,
    borderColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  selectRadioActive: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  calendarReel: {
    gap: 8,
    paddingRight: 20,
  },
  calendarDayCard: {
    width: 60,
    height: 80,
    borderRadius: 14,
    backgroundColor: colors.cardBg,
    borderWidth: 1.5,
    borderColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  calendarDayCardActive: {
    borderColor: colors.primary,
    backgroundColor: colors.primary,
  },
  calMonthText: {
    fontSize: 9,
    fontWeight: '700',
    color: colors.textMuted,
  },
  calMonthTextActive: {
    color: colors.textInverse,
  },
  calDateText: {
    fontSize: 18,
    fontWeight: '800',
    color: colors.text,
    marginVertical: 2,
  },
  calDateTextActive: {
    color: colors.textInverse,
  },
  calDayText: {
    fontSize: 10,
    fontWeight: '600',
    color: colors.textMuted,
  },
  calDayTextActive: {
    color: colors.textInverse,
  },
  typeRow: {
    flexDirection: 'row',
    gap: 12,
  },
  typeBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    height: 48,
    backgroundColor: colors.cardBg,
    borderRadius: 12,
    borderWidth: 1.5,
    borderColor: colors.border,
  },
  typeBtnActive: {
    borderColor: colors.primary,
    backgroundColor: colors.primaryMuted,
  },
  typeBtnText: {
    color: colors.textMuted,
    fontSize: 13,
    fontWeight: '600',
  },
  typeBtnTextActive: {
    color: colors.primaryLight,
    fontWeight: '700',
  },
  slotsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  slotChip: {
    width: (Dimensions.get('window').width - 56) / 3,
    height: 40,
    backgroundColor: colors.cardBg,
    borderWidth: 1.5,
    borderColor: colors.border,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  slotChipActive: {
    borderColor: colors.primary,
    backgroundColor: colors.primaryMuted,
  },
  slotText: {
    color: colors.textMuted,
    fontSize: 12,
    fontWeight: '600',
  },
  slotTextActive: {
    color: colors.primaryLight,
    fontWeight: '700',
  },
  bookConfirmBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.primary,
    borderRadius: 14,
    height: 52,
    gap: 8,
    marginTop: 15,
    shadowColor: colors.primary,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.25,
    shadowRadius: 8,
    elevation: 3,
  },
  bookConfirmBtnText: {
    color: colors.textInverse,
    fontSize: 15,
    fontWeight: 'bold',
  },
});
