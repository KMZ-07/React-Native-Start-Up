import React, { useState, useRef, useEffect } from 'react';
import { StyleSheet, Text, View, ScrollView, TextInput, TouchableOpacity, Image, KeyboardAvoidingView, Platform } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../theme/colors';

export default function MessagesScreen() {
  const [messages, setMessages] = useState([
    {
      id: 'm1',
      sender: 'doctor',
      text: 'Hello Alex, I reviewed your recent blood pressure readings. They look stable. Are you experiencing any side effects from Lisinopril?',
      timestamp: 'Yesterday, 4:15 PM'
    },
    {
      id: 'm2',
      sender: 'patient',
      text: 'Hi Dr. Jenkins, no side effects so far. However, I am almost out of my Lipitor prescription. I sent a refill request today.',
      timestamp: 'Yesterday, 4:32 PM'
    },
    {
      id: 'm3',
      sender: 'doctor',
      text: 'Perfect. I received your refill request and approved it. It should be ready at CVS Pharmacy shortly.',
      timestamp: 'Yesterday, 4:40 PM'
    }
  ]);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const scrollViewRef = useRef();

  // Auto-scroll messages to bottom
  const scrollToBottom = () => {
    if (scrollViewRef.current) {
      scrollViewRef.current.scrollToEnd({ animated: true });
    }
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const handleSend = () => {
    if (!inputText.trim()) return;

    const newMessage = {
      id: `msg-${Date.now()}`,
      sender: 'patient',
      text: inputText,
      timestamp: 'Today, ' + new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, newMessage]);
    setInputText('');

    // Trigger mock doctor reply
    setIsTyping(true);
    setTimeout(() => {
      setIsTyping(false);
      const doctorReply = {
        id: `msg-${Date.now() + 1}`,
        sender: 'doctor',
        text: 'Understood. I will check your logs and update your profile shortly. Feel free to reach out if you need anything else.',
        timestamp: 'Today, ' + new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages(prev => [...prev, doctorReply]);
    }, 1800);
  };

  return (
    <KeyboardAvoidingView 
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 20}
      style={styles.container}
    >
      {/* Mini header for chat */}
      <View style={styles.chatHeader}>
        <View style={styles.doctorProfile}>
          <Image 
            source={{ uri: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=120&q=80' }} 
            style={styles.doctorAvatar} 
          />
          <View>
            <Text style={styles.doctorName}>Dr. Sarah Jenkins</Text>
            <View style={styles.statusRow}>
              <View style={styles.onlineDot} />
              <Text style={styles.statusText}>Active Now • Response time ~1h</Text>
            </View>
          </View>
        </View>
        <TouchableOpacity style={styles.callBtn} onPress={() => alert('Initiating voice call...')}>
          <Ionicons name="call-outline" size={20} color={colors.primaryLight} />
        </TouchableOpacity>
      </View>

      {/* Messages Reel */}
      <ScrollView 
        ref={scrollViewRef}
        style={styles.messagesList}
        contentContainerStyle={styles.messagesScrollContent}
        onContentSizeChange={scrollToBottom}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.medicalNotice}>
          <Ionicons name="shield-checkmark" size={16} color={colors.success} />
          <Text style={styles.noticeText}>End-to-end encrypted medical consultation</Text>
        </View>

        {messages.map((msg) => {
          const isMe = msg.sender === 'patient';
          return (
            <View 
              key={msg.id} 
              style={[
                styles.messageContainer, 
                isMe ? styles.myMessageContainer : styles.otherMessageContainer
              ]}
            >
              {!isMe && (
                <Image 
                  source={{ uri: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=120&q=80' }} 
                  style={styles.chatBubbleAvatar} 
                />
              )}
              <View style={styles.messageBubbleColumn}>
                <View 
                  style={[
                    styles.messageBubble, 
                    isMe ? styles.myMessageBubble : styles.otherMessageBubble
                  ]}
                >
                  <Text style={[styles.messageText, isMe ? styles.myMessageText : styles.otherMessageText]}>
                    {msg.text}
                  </Text>
                </View>
                <Text style={[styles.timestamp, isMe ? styles.myTimestamp : styles.otherTimestamp]}>
                  {msg.timestamp}
                </Text>
              </View>
            </View>
          );
        })}

        {isTyping && (
          <View style={styles.otherMessageContainer}>
            <Image 
              source={{ uri: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=120&q=80' }} 
              style={styles.chatBubbleAvatar} 
            />
            <View style={styles.messageBubbleColumn}>
              <View style={[styles.messageBubble, styles.otherMessageBubble, styles.typingBubble]}>
                <View style={styles.typingDotContainer}>
                  <View style={[styles.typingDot, styles.typingDot1]} />
                  <View style={[styles.typingDot, styles.typingDot2]} />
                  <View style={[styles.typingDot, styles.typingDot3]} />
                </View>
              </View>
            </View>
          </View>
        )}
        <View style={{ height: 10 }} />
      </ScrollView>

      {/* Input bar */}
      <View style={styles.inputBar}>
        <TouchableOpacity style={styles.attachmentBtn} onPress={() => alert('Attachments coming soon!')}>
          <Ionicons name="add" size={24} color={colors.textMuted} />
        </TouchableOpacity>

        <TextInput
          style={styles.chatInput}
          placeholder="Ask Dr. Jenkins a question..."
          placeholderTextColor={colors.textMuted}
          value={inputText}
          onChangeText={setInputText}
          multiline={true}
        />

        <TouchableOpacity 
          style={[styles.sendBtn, !inputText.trim() && styles.sendBtnDisabled]} 
          onPress={handleSend}
          disabled={!inputText.trim()}
        >
          <Ionicons 
            name="paper-plane" 
            size={18} 
            color={inputText.trim() ? colors.textInverse : colors.textMuted} 
          />
        </TouchableOpacity>
      </View>
      <View style={{ height: 95 }} /> {/* Leave spacing for Bottom Tab Bar */}
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  chatHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingTop: 55,
    paddingBottom: 15,
    backgroundColor: colors.cardBg,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  doctorProfile: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  doctorAvatar: {
    width: 42,
    height: 42,
    borderRadius: 12,
  },
  doctorName: {
    fontSize: 15,
    fontWeight: 'bold',
    color: colors.text,
  },
  statusRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginTop: 2,
  },
  onlineDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: colors.success,
  },
  statusText: {
    fontSize: 10,
    color: colors.textMuted,
  },
  callBtn: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: colors.background,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: colors.border,
  },
  messagesList: {
    flex: 1,
  },
  messagesScrollContent: {
    paddingHorizontal: 20,
    paddingTop: 15,
    gap: 16,
  },
  medicalNotice: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    backgroundColor: 'rgba(16, 185, 129, 0.05)',
    borderWidth: 0.5,
    borderColor: 'rgba(16, 185, 129, 0.2)',
    paddingVertical: 8,
    borderRadius: 10,
    marginBottom: 10,
  },
  noticeText: {
    color: colors.success,
    fontSize: 11,
    fontWeight: '500',
  },
  messageContainer: {
    flexDirection: 'row',
    maxWidth: '80%',
  },
  myMessageContainer: {
    alignSelf: 'flex-end',
    flexDirection: 'row-reverse',
  },
  otherMessageContainer: {
    alignSelf: 'flex-start',
    gap: 8,
  },
  chatBubbleAvatar: {
    width: 28,
    height: 28,
    borderRadius: 8,
    alignSelf: 'flex-end',
  },
  messageBubbleColumn: {
    flexDirection: 'column',
  },
  messageBubble: {
    borderRadius: 18,
    paddingHorizontal: 16,
    paddingVertical: 10,
    minHeight: 38,
    justifyContent: 'center',
  },
  myMessageBubble: {
    backgroundColor: colors.primary,
    borderBottomRightRadius: 4,
  },
  otherMessageBubble: {
    backgroundColor: colors.cardBg,
    borderBottomLeftRadius: 4,
    borderWidth: 1,
    borderColor: colors.border,
  },
  messageText: {
    fontSize: 14,
    lineHeight: 20,
  },
  myMessageText: {
    color: colors.textInverse,
    fontWeight: '500',
  },
  otherMessageText: {
    color: colors.text,
  },
  timestamp: {
    fontSize: 10,
    color: colors.textMuted,
    marginTop: 4,
  },
  myTimestamp: {
    alignSelf: 'flex-end',
    marginRight: 4,
  },
  otherTimestamp: {
    alignSelf: 'flex-start',
    marginLeft: 4,
  },
  // Typing Indicator Styles
  typingBubble: {
    paddingHorizontal: 12,
    width: 60,
    alignItems: 'center',
  },
  typingDotContainer: {
    flexDirection: 'row',
    gap: 4,
  },
  typingDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: colors.textMuted,
  },
  typingDot1: {
    opacity: 0.4,
  },
  typingDot2: {
    opacity: 0.7,
  },
  typingDot3: {
    opacity: 1,
  },
  // Input Bar Styles
  inputBar: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 10,
    backgroundColor: colors.cardBg,
    borderTopWidth: 1,
    borderTopColor: colors.border,
    gap: 10,
  },
  attachmentBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.background,
    borderWidth: 1,
    borderColor: colors.border,
  },
  chatInput: {
    flex: 1,
    backgroundColor: colors.background,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingTop: 10,
    paddingBottom: 10,
    maxHeight: 80,
    color: colors.text,
    fontSize: 14,
  },
  sendBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.primaryLight,
    alignItems: 'center',
    justifyContent: 'center',
  },
  sendBtnDisabled: {
    backgroundColor: colors.background,
    borderWidth: 1,
    borderColor: colors.border,
  },
});
