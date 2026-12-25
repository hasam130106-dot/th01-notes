
import React, { useEffect, useState } from 'react';
import { ActivityIndicator, View } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import NotesListScreen from './src/screens/NotesListScreen';
import NoteDetailScreen from './src/screens/NoteDetailScreen';
import NoteFormScreen from './src/screens/NoteFormScreen';

const Stack = createNativeStackNavigator();
const STORAGE_KEY = 'TH01_NOTES';

export default function App() {
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadNotes();
  }, []);

  const loadNotes = async () => {
    try {
      const savedNotes = await AsyncStorage.getItem(STORAGE_KEY);
      if (savedNotes !== null) {
        setNotes(JSON.parse(savedNotes));
      }
    } catch (error) {
      console.log('Lỗi đọc dữ liệu:', error);
    } finally {
      setLoading(false);
    }
  };

  const saveNotes = async (newNotes) => {
    try {
      await AsyncStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(newNotes)
      );
      setNotes(newNotes);
    } catch (error) {
      console.log('Lỗi lưu dữ liệu:', error);
    }
  };

  const addNote = async (title, content) => {
    const newNote = {
      id: Date.now().toString(),
      title,
      content,
      createdAt: new Date().toISOString(),
    };

    await saveNotes([newNote, ...notes]);
  };

  const updateNote = async (id, title, content) => {
    const newNotes = notes.map((note) =>
      note.id === id
        ? { ...note, title, content }
        : note
    );

    await saveNotes(newNotes);
  };

  const deleteNote = async (id) => {
    const newNotes = notes.filter((note) => note.id !== id);
    await saveNotes(newNotes);
  };

  if (loading) {
    return (
      <View style={{ flex: 1, justifyContent: 'center' }}>
        <ActivityIndicator size="large" color="#2563EB" />
      </View>
    );
  }

  return (
    <NavigationContainer>
      <Stack.Navigator
        screenOptions={{
          headerStyle: { backgroundColor: '#2563EB' },
          headerTintColor: '#FFFFFF',
          headerTitleStyle: { fontWeight: 'bold' },
          contentStyle: { backgroundColor: '#F3F6FB' },
        }}
      >
        <Stack.Screen
          name="NotesList"
          options={{ title: 'QUẢN LÝ GHI CHÚ' }}
        >
          {(props) => (
            <NotesListScreen
              {...props}
              notes={notes}
              onDelete={deleteNote}
            />
          )}
        </Stack.Screen>

        <Stack.Screen
          name="NoteDetail"
          component={NoteDetailScreen}
          options={{ title: 'CHI TIẾT GHI CHÚ' }}
        />

        <Stack.Screen
          name="NoteForm"
          options={{ title: 'THÔNG TIN GHI CHÚ' }}
        >
          {(props) => (
            <NoteFormScreen
              {...props}
              notes={notes}
              onAdd={addNote}
              onUpdate={updateNote}
            />
          )}
        </Stack.Screen>
      </Stack.Navigator>
    </NavigationContainer>
  );
}
