import React, { useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { 
  StyleSheet, Text, View, TextInput, TouchableOpacity, 
  ScrollView, Alert, ActivityIndicator 
} from 'react-native';
import axios from 'axios';

const Stack = createStackNavigator();

// --- 1. HOME SCREEN ---
function HomeScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>LegalBridge AI</Text>
      <Text style={styles.subtitle}>Simplify your legal documents.</Text>
      
      <TouchableOpacity 
        style={styles.card} 
        onPress={() => navigation.navigate('Summarizer')}>
        <Text style={styles.cardText}>📄 AI Contract Summarizer</Text>
      </TouchableOpacity>

      <TouchableOpacity 
        style={styles.card} 
        onPress={() => navigation.navigate('Templates')}>
        <Text style={styles.cardText}>📑 Document Templates</Text>
      </TouchableOpacity>

      <View style={styles.disclaimerBox}>
        <Text style={styles.disclaimerText}>
          Disclaimer: This app provides information, not legal advice. 
          Always consult a lawyer.
        </Text>
      </View>
    </View>
  );
}

// --- 2. AI SUMMARIZER SCREEN ---
function SummarizerScreen() {
  const [text, setText] = useState('');
  const [summary, setSummary] = useState('');
  const [loading, setLoading] = useState(false);

  const summarizeLegalText = async () => {
    if (!text) return Alert.alert("Error", "Please paste legal text");
    
    setLoading(true);
    try {
      // Replace with your actual backend or OpenAI API endpoint
      const response = await axios.post('https://api.openai.com/v1/chat/completions', {
        model: "gpt-3.5-turbo",
        messages: [{
          role: "user", 
          content: `Explain this legal text in simple 5th-grade English and highlight risks: ${text}`
        }],
      }, {
        headers: {
          'Authorization': `Bearer YOUR_OPENAI_API_KEY`, // Get key from openai.com
          'Content-Type': 'application/json'
        }
      });
      setSummary(response.data.choices[0].message.content);
    } catch (error) {
      Alert.alert("API Error", "Check your API key and connection.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.label}>Paste Legal Jargon:</Text>
      <TextInput
        style={styles.input}
        multiline
        placeholder="Paste contract clauses here..."
        value={text}
        onChangeText={setText}
      />
      <TouchableOpacity style={styles.button} onPress={summarizeLegalText}>
        {loading ? <ActivityIndicator color="#fff" /> : <Text style={styles.buttonText}>Simplify Now</Text>}
      </TouchableOpacity>

      {summary ? (
        <View style={styles.resultBox}>
          <Text style={styles.resultTitle}>Simple Breakdown:</Text>
          <Text style={styles.resultContent}>{summary}</Text>
        </View>
      ) : null}
    </ScrollView>
  );
}

// --- 3. TEMPLATES SCREEN ---
function TemplatesScreen() {
  const templates = [
    { id: 1, title: 'Non-Disclosure Agreement (NDA)' },
    { id: 2, title: 'Freelance Service Contract' },
    { id: 3, title: 'Residential Lease Agreement' }
  ];

  return (
    <View style={styles.container}>
      {templates.map(t => (
        <TouchableOpacity key={t.id} style={styles.templateItem} onPress={() => Alert.alert("Coming Soon", "Document generation feature.")}>
          <Text>{t.title}</Text>
        </TouchableOpacity>
      ))}
    </View>
  );
}

// --- APP NAVIGATION ---
export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen name="Home" component={HomeScreen} />
        <Stack.Screen name="Summarizer" component={SummarizerScreen} options={{ title: 'AI Breakdown' }} />
        <Stack.Screen name="Templates" component={TemplatesScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

// --- STYLES ---
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f5f5', padding: 20 },
  title: { fontSize: 28, fontWeight: 'bold', color: '#2c3e50', marginTop: 40 },
  subtitle: { fontSize: 16, color: '#7f8c8d', marginBottom: 30 },
  card: { backgroundColor: '#fff', padding: 20, borderRadius: 10, marginBottom: 15, elevation: 3 },
  cardText: { fontSize: 18, fontWeight: '600' },
  input: { backgroundColor: '#fff', height: 150, borderRadius: 10, padding: 15, textAlignVertical: 'top', borderWidth: 1, borderColor: '#ddd' },
  label: { fontSize: 16, fontWeight: 'bold', marginVertical: 10 },
  button: { backgroundColor: '#3498db', padding: 15, borderRadius: 10, marginTop: 10, alignItems: 'center' },
  buttonText: { color: '#fff', fontWeight: 'bold', fontSize: 16 },
  resultBox: { marginTop: 20, padding: 15, backgroundColor: '#e1f5fe', borderRadius: 10 },
  resultTitle: { fontWeight: 'bold', marginBottom: 5 },
  resultContent: { lineHeight: 22 },
  disclaimerBox: { marginTop: 40, padding: 10, borderTopWidth: 1, borderColor: '#ccc' },
  disclaimerText: { fontSize: 12, color: '#999', textAlign: 'center' },
  templateItem: { padding: 15, backgroundColor: '#fff', borderBottomWidth: 1, borderColor: '#eee' }
});
