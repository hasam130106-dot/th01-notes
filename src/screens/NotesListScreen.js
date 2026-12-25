
import React from 'react';
import {
  View,
  Text,
  FlatList,
  Pressable,
  Alert,
  StyleSheet,
} from 'react-native';

import NoteCard from '../components/NoteCard';

export default function NotesListScreen({
  navigation,
  notes,
  onDelete,
}) {
  const confirmDelete = (id) => {
    Alert.alert(
      'Xác nhận xóa',
      'Bạn có chắc chắn muốn xóa ghi chú này không?',
      [
        {
          text: 'Hủy',
          style: 'cancel',
        },
        {
          text: 'Xóa',
          style: 'destructive',
          onPress: () => onDelete(id),
        },
      ]
    );
  };

  const openDetail = (note) => {
    navigation.navigate('NoteDetail', { note });
  };

  const openAdd = () => {
    navigation.navigate('NoteForm', { note: null });
  };

  return (
    <View style={styles.container}>
      <View style={styles.heading}>
        <Text style={styles.headingTitle}>Ghi chú của tôi</Text>
        <Text style={styles.count}>
          {notes.length} ghi chú
        </Text>
      </View>

      <FlatList
        data={notes}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <NoteCard
            note={item}
            onPress={() => openDetail(item)}
            onDelete={() => confirmDelete(item.id)}
          />
        )}
        ListEmptyComponent={
          <View style={styles.empty}>
            <Text style={styles.emptyIcon}>📝</Text>
            <Text style={styles.emptyTitle}>
              Chưa có ghi chú nào
            </Text>
            <Text style={styles.emptyText}>
              Nhấn nút bên dưới để tạo ghi chú đầu tiên.
            </Text>
          </View>
        }
        contentContainerStyle={
          notes.length === 0 ? styles.emptyList : styles.list
        }
      />

      <Pressable style={styles.addButton} onPress={openAdd}>
        <Text style={styles.addButtonText}>+ Thêm ghi chú mới</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  heading: {
    padding: 20,
  },
  headingTitle: {
    fontSize: 23,
    fontWeight: 'bold',
    color: '#1E293B',
  },
  count: {
    color: '#64748B',
    marginTop: 5,
  },
  list: {
    paddingBottom: 15,
  },
  emptyList: {
    flexGrow: 1,
  },
  empty: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 30,
  },
  emptyIcon: {
    fontSize: 55,
    marginBottom: 15,
  },
  emptyTitle: {
    fontSize: 19,
    fontWeight: 'bold',
    color: '#334155',
  },
  emptyText: {
    color: '#64748B',
    textAlign: 'center',
    marginTop: 8,
    lineHeight: 22,
  },
  addButton: {
    backgroundColor: '#2563EB',
    margin: 16,
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
  },
  addButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
