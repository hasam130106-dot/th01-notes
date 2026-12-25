
import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  Pressable,
  Alert,
  StyleSheet,
  ScrollView,
} from 'react-native';

export default function NoteFormScreen({
  navigation,
  route,
  notes,
  onAdd,
  onUpdate,
}) {
  const note = route.params?.note;

  const [title, setTitle] = useState(note?.title || '');
  const [content, setContent] = useState(note?.content || '');

  const handleSave = async () => {
    if (!title.trim()) {
      Alert.alert('Thông báo', 'Vui lòng nhập tiêu đề ghi chú!');
      return;
    }

    if (!content.trim()) {
      Alert.alert('Thông báo', 'Vui lòng nhập nội dung ghi chú!');
      return;
    }

    if (note) {
      await onUpdate(note.id, title.trim(), content.trim());
    } else {
      await onAdd(title.trim(), content.trim());
    }

    Alert.alert(
      'Thành công',
      note ? 'Đã cập nhật ghi chú!' : 'Đã thêm ghi chú!',
      [
        {
          text: 'OK',
          onPress: () => {
            if (note) {
              navigation.popToTop();
            } else {
              navigation.goBack();
            }
          },
        },
      ]
    );
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.form}>
        <Text style={styles.label}>Tiêu đề ghi chú *</Text>

        <TextInput
          style={styles.input}
          placeholder="Nhập tiêu đề..."
          value={title}
          onChangeText={setTitle}
          maxLength={100}
        />

        <Text style={styles.label}>Nội dung ghi chú *</Text>

        <TextInput
          style={[styles.input, styles.contentInput]}
          placeholder="Nhập nội dung ghi chú..."
          value={content}
          onChangeText={setContent}
          multiline
          textAlignVertical="top"
        />

        <Text style={styles.required}>
          (*) Là thông tin bắt buộc
        </Text>

        <Pressable style={styles.saveButton} onPress={handleSave}>
          <Text style={styles.saveText}>
            {note ? 'Lưu thay đổi' : 'Thêm ghi chú'}
          </Text>
        </Pressable>

        <Pressable
          style={styles.cancelButton}
          onPress={() => navigation.goBack()}
        >
          <Text style={styles.cancelText}>Hủy</Text>
        </Pressable>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  form: {
    backgroundColor: '#FFFFFF',
    margin: 16,
    padding: 18,
    borderRadius: 14,
    elevation: 2,
  },
  label: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#334155',
    marginBottom: 9,
    marginTop: 10,
  },
  input: {
    borderWidth: 1,
    borderColor: '#CBD5E1',
    borderRadius: 10,
    padding: 13,
    fontSize: 15,
    color: '#1E293B',
  },
  contentInput: {
    height: 180,
  },
  required: {
    color: '#DC2626',
    fontSize: 12,
    marginTop: 10,
  },
  saveButton: {
    backgroundColor: '#2563EB',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 22,
  },
  saveText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
  cancelButton: {
    backgroundColor: '#E2E8F0',
    padding: 14,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 10,
  },
  cancelText: {
    color: '#334155',
    fontWeight: 'bold',
  },
});
