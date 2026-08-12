import Card from "@/components/card";
import api from "@/utils/crud-api";
import { router, useFocusEffect } from "expo-router";
import { useCallback, useState } from "react";
import { FlatList, Pressable, SafeAreaView, StyleSheet, Text, View } from "react-native";

type Phone = { id: string; name: string; sect: string; tel: string };

export default function Index() {
  const [data, setData] = useState<Phone[]>([]);

  const getData = useCallback(async () => {
    try {
      const response = await api.get<Phone[]>("/phones");
      setData(response.data);
    } catch (err) {
      console.log("ERROR", err);
    }
  }, []);

  useFocusEffect(useCallback(() => { getData(); }, [getData]));

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <View style={styles.header}>
          <View>
            <Text style={styles.eyebrow}>PHONE DIRECTORY</Text>
            <Text style={styles.title}>Student Phones</Text>
            <Text style={styles.subtitle}>{data.length} contacts in your directory</Text>
          </View>
          <View style={styles.iconBubble}><Text style={styles.icon}>☎</Text></View>
        </View>

        <Pressable
          onPress={() => router.push('/addPhone')}
          style={({ pressed }) => [styles.addButton, pressed && styles.pressed]}
        >
          <Text style={styles.addIcon}>＋</Text>
          <Text style={styles.addText}>Add new contact</Text>
        </Pressable>

        <Text style={styles.sectionTitle}>All contacts</Text>
        <FlatList
          data={data}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => <Card phone={item} refresh={getData} />}
          contentContainerStyle={data.length === 0 ? styles.emptyList : styles.list}
          showsVerticalScrollIndicator={false}
          ListEmptyComponent={
            <View style={styles.emptyCard}>
              <Text style={styles.emptyIcon}>☁</Text>
              <Text style={styles.emptyTitle}>No contacts yet</Text>
              <Text style={styles.emptyText}>Add your first student phone number to get started.</Text>
            </View>
          }
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#F2F8FF' },
  container: { flex: 1, width: '100%', maxWidth: 760, alignSelf: 'center', paddingHorizontal: 20, paddingTop: 24 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 },
  eyebrow: { color: '#2583E9', fontSize: 12, fontWeight: '800', letterSpacing: 1.4, marginBottom: 6 },
  title: { color: '#102A43', fontSize: 32, fontWeight: '800', letterSpacing: -0.8 },
  subtitle: { color: '#6B7C93', fontSize: 14, marginTop: 6 },
  iconBubble: { width: 58, height: 58, borderRadius: 20, backgroundColor: '#DCEEFF', alignItems: 'center', justifyContent: 'center' },
  icon: { fontSize: 27, color: '#1473D2' },
  addButton: { height: 56, borderRadius: 16, backgroundColor: '#1473E6', flexDirection: 'row', alignItems: 'center', justifyContent: 'center', shadowColor: '#1473E6', shadowOpacity: 0.25, shadowRadius: 12, shadowOffset: { width: 0, height: 7 }, elevation: 5 },
  pressed: { opacity: 0.82, transform: [{ scale: 0.99 }] },
  addIcon: { color: '#FFFFFF', fontSize: 25, lineHeight: 27, marginRight: 8 },
  addText: { color: '#FFFFFF', fontSize: 16, fontWeight: '700' },
  sectionTitle: { color: '#334E68', fontSize: 16, fontWeight: '700', marginTop: 28, marginBottom: 12 },
  list: { paddingBottom: 28 },
  emptyList: { flexGrow: 1 },
  emptyCard: { marginTop: 20, padding: 32, backgroundColor: '#FFFFFF', borderRadius: 20, alignItems: 'center', borderWidth: 1, borderColor: '#E0ECF8' },
  emptyIcon: { fontSize: 36, color: '#91BFEF', marginBottom: 10 },
  emptyTitle: { color: '#243B53', fontSize: 18, fontWeight: '700' },
  emptyText: { color: '#829AB1', textAlign: 'center', lineHeight: 21, marginTop: 6, maxWidth: 300 },
});
