import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, TextInput, Alert } from 'react-native';
import { useTheme } from '../ThemeContext';

interface MemoryBankScreenProps {
  navigation: any;
}

interface Message {
  id: number;
  type: 'user' | 'echo';
  content: string;
  timestamp: string;
}

export default function MemoryBankScreen({ navigation }: MemoryBankScreenProps) {
  const { theme } = useTheme();
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      type: 'echo',
      content: "Hello! I'm EchoTwin, your AI conversation companion. I remember all your conversations and can help you find insights, action items, or specific details. What would you like to know?",
      timestamp: '10:30 AM'
    }
  ]);
  const [inputMessage, setInputMessage] = useState('');

  const suggestedQueries = [
    "What were the main action items from yesterday's meeting?",
    "Show me all conversations about budget planning",
    "What did Alice say about the Q4 targets?",
    "Find discussions about team restructuring"
  ];

  const handleSendMessage = () => {
    if (!inputMessage.trim()) return;

    const userMessage: Message = {
      id: messages.length + 1,
      type: 'user',
      content: inputMessage,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages([...messages, userMessage]);
    setInputMessage('');

    // Simulate AI response
    setTimeout(() => {
      const echoResponse: Message = {
        id: messages.length + 2,
        type: 'echo',
        content: generateResponse(inputMessage),
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages(prev => [...prev, echoResponse]);
    }, 1000);
  };

  const generateResponse = (query: string) => {
    if (query.toLowerCase().includes('action items')) {
      return "Based on your recent conversations, here are the key action items:\n\n• Prepare budget proposal by Friday (from Team Meeting)\n• Schedule follow-up meeting with stakeholders\n• Review team assignments\n• Update project timeline\n\nWould you like me to show you the full context for any of these items?";
    }
    if (query.toLowerCase().includes('budget')) {
      return "I found 3 conversations mentioning budget planning:\n\n1. **Team Meeting - Q4 Planning** (Today)\n   - Budget approval for new project discussed\n   - Budget constraints may impact timeline\n\n2. **Client Call** (Yesterday)\n   - Client budget expectations reviewed\n\n3. **Leadership Sync** (Last week)\n   - Annual budget allocation decisions\n\nWhich conversation would you like to explore further?";
    }
    return "I understand you're looking for information. Let me search through your conversation history... Based on what I found, here are some relevant insights that might help answer your question. Would you like me to dive deeper into any specific aspect?";
  };

  const handleSuggestedQuery = (query: string) => {
    setInputMessage(query);
  };

  const backgroundColor = theme === 'dark' ? '#0D0D0D' : '#FFFFFF';
  const textColor = theme === 'dark' ? '#FFFFFF' : '#000000';
  const cardColor = theme === 'dark' ? '#1A1A1A' : '#F5F5F5';

  return (
    <View style={[styles.container, { backgroundColor }]}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.navigate('Home')}
        >
          <Text style={[styles.backButtonText, { color: textColor }]}>←</Text>
        </TouchableOpacity>
        <View style={styles.headerTitle}>
          <Text style={[styles.headerIcon, { color: '#A855F7' }]}>🧠</Text>
          <View>
            <Text style={[styles.headerTitleText, { color: textColor }]}>Memory Bank</Text>
            <Text style={[styles.headerSubtitle, { color: theme === 'dark' ? '#9CA3AF' : '#6B7280' }]}>
              Ask me about your conversations
            </Text>
          </View>
        </View>
        <TouchableOpacity style={styles.searchButton}>
          <Text style={[styles.searchButtonText, { color: textColor }]}>🔍</Text>
        </TouchableOpacity>
      </View>

      {/* Messages */}
      <ScrollView style={styles.messagesContainer} contentContainerStyle={styles.messagesContent}>
        {messages.map((message) => (
          <View
            key={message.id}
            style={[
              styles.messageContainer,
              message.type === 'user' ? styles.userMessage : styles.echoMessage
            ]}
          >
            <View
              style={[
                styles.messageBubble,
                {
                  backgroundColor: message.type === 'user'
                    ? 'linear-gradient(135deg, #7B2FF7 0%, #00D4FF 100%)'
                    : cardColor,
                  borderColor: theme === 'dark' ? '#374151' : '#E5E7EB'
                }
              ]}
            >
              {message.type === 'echo' && (
                <View style={styles.echoHeader}>
                  <View style={styles.echoIcon}>
                    <Text style={styles.echoIconText}>🧠</Text>
                  </View>
                  <Text style={[styles.echoName, { color: '#A855F7' }]}>EchoTwin</Text>
                </View>
              )}
              <Text style={[styles.messageText, { color: textColor }]}>
                {message.content}
              </Text>
              <Text style={[styles.timestamp, { color: theme === 'dark' ? '#9CA3AF' : '#6B7280' }]}>
                {message.timestamp}
              </Text>
            </View>
          </View>
        ))}

        {/* Suggested Queries */}
        {messages.length === 1 && (
          <View style={styles.suggestedContainer}>
            <Text style={[styles.suggestedTitle, { color: theme === 'dark' ? '#9CA3AF' : '#6B7280' }]}>
              Try asking:
            </Text>
            {suggestedQueries.map((query, index) => (
              <TouchableOpacity
                key={index}
                style={[styles.suggestedQuery, { backgroundColor: cardColor, borderColor: theme === 'dark' ? '#374151' : '#E5E7EB' }]}
                onPress={() => handleSuggestedQuery(query)}
              >
                <Text style={[styles.suggestedQueryText, { color: textColor }]}>
                  {query}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        )}
      </ScrollView>

      {/* Input */}
      <View style={[styles.inputContainer, { borderTopColor: theme === 'dark' ? '#374151' : '#E5E7EB' }]}>
        <View style={styles.inputWrapper}>
          <TextInput
            style={[styles.input, { color: textColor, backgroundColor: cardColor }]}
            value={inputMessage}
            onChangeText={setInputMessage}
            placeholder="Ask about your conversations..."
            placeholderTextColor={theme === 'dark' ? '#9CA3AF' : '#6B7280'}
            onSubmitEditing={handleSendMessage}
            returnKeyType="send"
          />
        </View>
        <TouchableOpacity
          style={[styles.sendButton, { backgroundColor: inputMessage.trim() ? '#7B2FF7' : '#6B7280' }]}
          onPress={handleSendMessage}
          disabled={!inputMessage.trim()}
        >
          <Text style={styles.sendButtonText}>📤</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#374151',
  },
  backButton: {
    padding: 8,
    marginRight: 16,
  },
  backButtonText: {
    fontSize: 24,
    fontWeight: 'bold',
  },
  headerTitle: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  headerIcon: {
    fontSize: 24,
    marginRight: 12,
  },
  headerTitleText: {
    fontSize: 18,
    fontWeight: '600',
  },
  headerSubtitle: {
    fontSize: 14,
  },
  searchButton: {
    padding: 8,
  },
  searchButtonText: {
    fontSize: 20,
  },
  messagesContainer: {
    flex: 1,
  },
  messagesContent: {
    padding: 20,
  },
  messageContainer: {
    marginBottom: 16,
  },
  userMessage: {
    alignItems: 'flex-end',
  },
  echoMessage: {
    alignItems: 'flex-start',
  },
  messageBubble: {
    maxWidth: '80%',
    padding: 16,
    borderRadius: 16,
    borderWidth: 1,
  },
  echoHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  echoIcon: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#7B2FF7',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 8,
  },
  echoIconText: {
    fontSize: 12,
  },
  echoName: {
    fontSize: 14,
    fontWeight: '600',
  },
  messageText: {
    fontSize: 16,
    lineHeight: 24,
  },
  timestamp: {
    fontSize: 12,
    marginTop: 8,
  },
  suggestedContainer: {
    marginTop: 24,
  },
  suggestedTitle: {
    fontSize: 14,
    marginBottom: 12,
  },
  suggestedQuery: {
    padding: 12,
    borderRadius: 12,
    marginBottom: 8,
    borderWidth: 1,
  },
  suggestedQueryText: {
    fontSize: 14,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderTopWidth: 1,
  },
  inputWrapper: {
    flex: 1,
    marginRight: 12,
  },
  input: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 24,
    fontSize: 16,
  },
  sendButton: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  sendButtonText: {
    fontSize: 20,
  },
});
