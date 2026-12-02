import React, { useContext, useRef, useState } from 'react';
import { Image, KeyboardAvoidingView, Modal, Platform, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { AuthContext } from '../context/AuthContext';
import { useThemeStyles } from '../context/ThemeContext';
import { ThemeColors } from '../theme/colors';
import { DraggableMascot } from './DraggableMascot';
import { getHelpAnswer } from '../services/mascotHelpService';

const mascot = require('../../assets/images/mascote.png.png');
const welcome = { role: 'assistant', text: 'Olá! Sou a mascote da loja. Posso explicar como buscar brinquedos, usar cupons, a sacola e os pedidos. Minha ajuda é automática e limitada às informações do aplicativo.' };
const suggestions = ['Como comprar?', 'Como usar cupons?', 'Qual é o frete?', 'Como ver meus pedidos?'];

export function MascotHelp() {
  const { user } = useContext(AuthContext);
  // Remount the conversation when the account changes; no chat is saved to disk.
  return <HelpConversation key={user?.id ?? 'visitor'} />;
}

function HelpConversation() {
  const { colors, styles } = useThemeStyles(createStyles);
  const insets = useSafeAreaInsets();
  const [open, setOpen] = useState(false);
  const [question, setQuestion] = useState('');
  const [messages, setMessages] = useState([welcome]);
  const scroll = useRef<ScrollView>(null);
  const send = (value: string) => {
    const text = value.trim();
    if (!text) return;
    setMessages(previous => [...previous.slice(-38), { role: 'user', text }, { role: 'assistant', text: getHelpAnswer(text) }]);
    setQuestion('');
  };
  return (
    <>
      <DraggableMascot onPress={() => setOpen(true)} />
      <Modal visible={open} transparent animationType="fade" onRequestClose={() => setOpen(false)}>
        <KeyboardAvoidingView style={[styles.overlay, { paddingTop: insets.top + 12, paddingBottom: insets.bottom + 12 }]} behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
          <View style={styles.panel} accessibilityViewIsModal>
            <View style={styles.header}>
              <Image source={mascot} style={styles.avatar} resizeMode="contain" />
              <View style={styles.heading}>
                <Text style={styles.title}>Ajuda da mascote</Text>
                <Text style={styles.subtitle}>Dúvidas sobre a loja</Text>
              </View>
              <Pressable accessibilityRole="button" accessibilityLabel="Fechar conversa" onPress={() => setOpen(false)} style={styles.iconButton}>
                <Ionicons name="close" size={24} color={colors.text} />
              </Pressable>
            </View>
            <ScrollView ref={scroll} style={styles.messages} contentContainerStyle={styles.messageContent} keyboardShouldPersistTaps="handled" onContentSizeChange={() => scroll.current?.scrollToEnd({ animated: true })}>
              {messages.map((message, index) => (
                <View key={index} style={[styles.bubble, message.role === 'user' && styles.userBubble]}>
                  <Text selectable style={styles.messageText}>{message.text}</Text>
                </View>
              ))}
              {messages.length === 1 && suggestions.map(suggestion => (
                <Pressable key={suggestion} accessibilityRole="button" style={styles.suggestion} onPress={() => send(suggestion)}>
                  <Text style={styles.suggestionText}>{suggestion}</Text>
                </Pressable>
              ))}
            </ScrollView>
            <View style={styles.composer}>
              <TextInput autoCapitalize="none" autoCorrect={false} accessibilityLabel="Sua dúvida para a mascote" placeholder="Escreva sua dúvida..." placeholderTextColor={colors.textLight} style={styles.input} value={question} onChangeText={setQuestion} maxLength={500} returnKeyType="send" onSubmitEditing={() => send(question)} />
              <Pressable accessibilityRole="button" accessibilityLabel="Enviar pergunta" disabled={!question.trim()} accessibilityState={{ disabled: !question.trim() }} onPress={() => send(question)} style={[styles.send, !question.trim() && styles.disabled]}>
                <Ionicons name="send" size={20} color="#FFF" />
              </Pressable>
            </View>
          </View>
        </KeyboardAvoidingView>
      </Modal>
    </>
  );
}

const createStyles = (colors: ThemeColors) => StyleSheet.create({
  overlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.35)', justifyContent: 'center', paddingHorizontal: 12 },
  panel: { width: '100%', maxWidth: 480, height: '85%', alignSelf: 'center', backgroundColor: colors.surface, borderRadius: 20, overflow: 'hidden' },
  header: { flexDirection: 'row', alignItems: 'center', padding: 12, borderBottomWidth: 1, borderBottomColor: colors.border },
  avatar: { width: 48, height: 52 },
  heading: { flex: 1, marginLeft: 10 },
  title: { fontSize: 18, fontWeight: 'bold', color: colors.text },
  subtitle: { fontSize: 12, color: colors.textLight },
  iconButton: { width: 48, height: 48, alignItems: 'center', justifyContent: 'center' },
  messages: { flex: 1 },
  messageContent: { padding: 16 },
  bubble: { backgroundColor: colors.background, borderRadius: 14, padding: 12, marginBottom: 12, alignSelf: 'flex-start', maxWidth: '95%' },
  userBubble: { backgroundColor: colors.primaryLight, alignSelf: 'flex-end' },
  messageText: { color: colors.text, fontSize: 15, lineHeight: 22 },
  suggestion: { borderWidth: 1, borderColor: colors.primary, borderRadius: 16, padding: 12, marginBottom: 8 },
  suggestionText: { color: colors.primary, fontSize: 14 },
  composer: { flexDirection: 'row', alignItems: 'center', padding: 12, borderTopWidth: 1, borderTopColor: colors.border },
  input: { flex: 1, minHeight: 48, color: colors.text, backgroundColor: colors.background, borderRadius: 14, paddingHorizontal: 12, fontSize: 15 },
  send: { width: 48, height: 48, borderRadius: 24, backgroundColor: colors.primary, alignItems: 'center', justifyContent: 'center', marginLeft: 8 },
  disabled: { opacity: 0.45 },
});
