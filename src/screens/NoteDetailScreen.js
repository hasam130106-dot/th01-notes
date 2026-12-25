
import React from 'react';
import {
  View,
  Text,
  Pressable,
  StyleSheet,
  ScrollView,
} from 'react-native';

export default function NoteDetailScreen({ route, navigation }) {
  const { note } = route.params;

  const editNote = () => {
    navigation.navigate('NoteForm', { note });
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.title}>{note.title}</Text>

        <Text style={styles.date}>
          Ngày tạo: {new Date(note.createdAt).toLocaleString('vi-VN')}
        </Text>

        <View style={styles.divider} />

        <Text style={styles.content}>{note.content}</Text>

        <Pressable style={styles.editButton} onPress={editNote}>
          <Text style={styles.buttonText}>Chỉnh sửa ghi chú</Text>
        </Pressable>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
  card: {
    backgroundColor: '#FFFFFF',
    padding: 20,
    borderRadius: 14,
    elevation: 2,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1E293B',
  },
  date: {
    color: '#94A3B8',
    marginTop: 10,
    fontSize: 13,
  },
  divider: {
    height: 1,
    backgroundColor: '#E2E8F0',
    marginVertical: 18,
  },
  content: {
    color: '#334155',
    fontSize: 16,
    lineHeight: 26,
    minHeight: 150,
  },
  editButton: {
    backgroundColor: '#2563EB',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 25,
  },
  buttonText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 15,
  },
});
