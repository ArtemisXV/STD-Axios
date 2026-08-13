import { Link } from "expo-router";
import { Alert, Platform, Pressable, StyleSheet, Text, View } from "react-native";
import api from "../utils/crud-api";

type Phone = { id: string; name: string; sect: string; tel: string };
type CardProps = { phone: Phone; refresh: () => Promise<void> };

export default function Card({ phone, refresh }: CardProps) {
  const confirmDelete = () => {
    if (Platform.OS === 'web') {
      if (window.confirm(`ยืนยันการลบ ${phone.name} หรือไม่?`)) {
        void deletePhone();
      }
      return;
    }

    Alert.alert(
      'ยืนยันการลบข้อมูล',
      `คุณต้องการลบ ${phone.name} ออกจากรายชื่อหรือไม่?`,
      [
        { text: 'ยกเลิก', style: 'cancel' },
        { text: 'ลบข้อมูล', style: 'destructive', onPress: () => void deletePhone() },
      ],
    );
  };

  const deletePhone = async () => {
    try {
      await api.delete(`/phones/${phone.id}`);
      await refresh();
    } catch (err) {
      console.log(err);
      Alert.alert('ลบข้อมูลไม่สำเร็จ', 'กรุณาตรวจสอบการเชื่อมต่อกับเซิร์ฟเวอร์');
    }
  };

  const initials = phone.name.split(' ').filter(Boolean).slice(0, 2).map((word) => word[0]).join('').toUpperCase();

  return (
    <View style={styles.card}>
      <View style={styles.topRow}>
        <View style={styles.avatar}><Text style={styles.avatarText}>{initials || '?'}</Text></View>
        <View style={styles.details}>
          <Text style={styles.name} numberOfLines={1}>{phone.name}</Text>
          <View style={styles.badge}><Text style={styles.badgeText}>{phone.sect}</Text></View>
        </View>
      </View>
      <View style={styles.phoneRow}>
        <Text style={styles.phoneIcon}>☎</Text>
        <Text style={styles.phone}>{phone.tel}</Text>
      </View>
      <View style={styles.divider} />
      <View style={styles.actions}>
        <Link href={{ pathname: '/editPhone', params: phone }} asChild>
          <Pressable style={({ pressed }) => [styles.editButton, pressed && styles.pressed]}>
            <Text style={styles.editText}>✎  Edit</Text>
          </Pressable>
        </Link>
        <Pressable onPress={confirmDelete} style={({ pressed }) => [styles.deleteButton, pressed && styles.pressed]}>
          <Text style={styles.deleteText}>Delete</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { backgroundColor: '#FFFFFF', borderRadius: 20, padding: 17, marginBottom: 12, borderWidth: 1, borderColor: '#E3EEF9', shadowColor: '#1F5F99', shadowOpacity: 0.07, shadowRadius: 12, shadowOffset: { width: 0, height: 5 }, elevation: 2 },
  topRow: { flexDirection: 'row', alignItems: 'center' },
  avatar: { width: 50, height: 50, borderRadius: 17, backgroundColor: '#E1F0FF', alignItems: 'center', justifyContent: 'center' },
  avatarText: { color: '#1473D2', fontWeight: '800', fontSize: 16 },
  details: { flex: 1, marginLeft: 13, alignItems: 'flex-start' },
  name: { color: '#183B56', fontSize: 18, fontWeight: '700', marginBottom: 5 },
  badge: { backgroundColor: '#EEF7FF', paddingHorizontal: 9, paddingVertical: 3, borderRadius: 8 },
  badgeText: { color: '#2B7EC1', fontSize: 11, fontWeight: '700' },
  phoneRow: { flexDirection: 'row', alignItems: 'center', marginTop: 14 },
  phoneIcon: { color: '#5A8FC2', fontSize: 15, marginRight: 9 },
  phone: { color: '#486581', fontSize: 15, fontWeight: '500' },
  divider: { height: 1, backgroundColor: '#EDF3F8', marginVertical: 14 },
  actions: { flexDirection: 'row', gap: 10 },
  editButton: { flex: 1, height: 40, borderRadius: 12, backgroundColor: '#E8F3FF', alignItems: 'center', justifyContent: 'center' },
  editText: { color: '#1473D2', fontWeight: '700' },
  deleteButton: { paddingHorizontal: 20, height: 40, borderRadius: 12, backgroundColor: '#FFF1F2', alignItems: 'center', justifyContent: 'center' },
  deleteText: { color: '#D6455D', fontWeight: '700' },
  pressed: { opacity: 0.65 },
});
