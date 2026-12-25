
import React from 'react';
import {
  View,
  Text,
  Pressable,
  StyleSheet,
} from 'react-native';

export default function NoteCard({ note, onPress, onDelete }) {
  return (
    <Pressable style={styles.card} onPress={onPress}>
      <View style={styles.content}>
        <Text style={styles.title} numberOfLines={1}>
          {note.title}
        </Text>

        <Text style={styles.description} numberOfLines={2}>
          {note.content}
        </Text>

        <Text style={styles.date}>
          {new Date(note.createdAt).toLocaleDateString('vi-VN')}
        </Text>
      </View>

      <Pressable
        style={styles.deleteButton}
        onPress={onDelete}
      >
        <Text style={styles.deleteText}>Xóa</Text>
      </Pressable>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    padding: 16,
    marginHorizontal: 16,
    marginVertical: 7,
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
    elevation: 2,
  },
  content: {
    flex: 1,
    marginRight: 10,
  },
  title: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#1E293B',
  },
  description: {
    fontSize: 14,
    color: '#64748B',
    marginTop: 6,
  },
  date: {
    fontSize: 12,
    color: '#94A3B8',
    marginTop: 8,
  },
  deleteButton: {
    backgroundColor: '#FEE2E2',
    paddingHorizontal: 12,
    paddingVertical: 9,
    borderRadius: 8,
  },
  deleteText: {
    color: '#DC2626',
    fontWeight: 'bold',
  },
});
