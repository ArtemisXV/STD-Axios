import { ReactNode } from 'react';
import { KeyboardAvoidingView, Platform, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { RadioButton } from 'react-native-paper';

type Props = {
  title: string; subtitle: string; submitLabel: string; savingLabel: string;
  name: string; sect: string; tel: string; isSaving: boolean;
  onNameChange: (value: string) => void; onSectChange: (value: string) => void;
  onTelChange: (value: string) => void; onSubmit: () => void; onCancel: () => void;
};

export default function PhoneForm(props: Props) {
  return (
    <KeyboardAvoidingView style={styles.page} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ScrollView contentContainerStyle={styles.scroll} keyboardShouldPersistTaps="handled">
        <Pressable onPress={props.onCancel} style={styles.backButton}><Text style={styles.backText}>‹</Text></Pressable>
        <Text style={styles.eyebrow}>CONTACT DETAILS</Text>
        <Text style={styles.title}>{props.title}</Text>
        <Text style={styles.subtitle}>{props.subtitle}</Text>

        <View style={styles.formCard}>
          <FieldLabel icon="●">Full name</FieldLabel>
          <TextInput
            style={styles.input} value={props.name} onChangeText={props.onNameChange}
            placeholder="Enter student name" placeholderTextColor="#9CB1C5"
          />

          <FieldLabel icon="◆">Section</FieldLabel>
          <RadioButton.Group value={props.sect} onValueChange={props.onSectChange}>
            <View style={styles.options}>
              {['CED', 'TCT'].map((value) => {
                const selected = props.sect === value;
                return (
                  <Pressable key={value} onPress={() => props.onSectChange(value)} style={[styles.option, selected && styles.optionSelected]}>
                    <RadioButton value={value} color="#1473E6" uncheckedColor="#A9BED2" />
                    <Text style={[styles.optionText, selected && styles.optionTextSelected]}>{value}</Text>
                  </Pressable>
                );
              })}
            </View>
          </RadioButton.Group>

          <FieldLabel icon="☎">Phone number</FieldLabel>
          <TextInput
            style={styles.input} value={props.tel} onChangeText={props.onTelChange}
            placeholder="e.g. 081-234-5678" placeholderTextColor="#9CB1C5" keyboardType="phone-pad"
          />

          <View style={styles.actions}>
            <Pressable onPress={props.onCancel} style={({ pressed }) => [styles.cancel, pressed && styles.pressed]}>
              <Text style={styles.cancelText}>Cancel</Text>
            </Pressable>
            <Pressable disabled={props.isSaving} onPress={props.onSubmit} style={({ pressed }) => [styles.submit, (pressed || props.isSaving) && styles.pressed]}>
              <Text style={styles.submitText}>{props.isSaving ? props.savingLabel : props.submitLabel}</Text>
            </Pressable>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

function FieldLabel({ icon, children }: { icon: string; children: ReactNode }) {
  return <View style={styles.labelRow}><Text style={styles.labelIcon}>{icon}</Text><Text style={styles.label}>{children}</Text></View>;
}

const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: '#F2F8FF' },
  scroll: { width: '100%', maxWidth: 620, alignSelf: 'center', padding: 22, paddingTop: 28, flexGrow: 1 },
  backButton: { width: 42, height: 42, borderRadius: 14, backgroundColor: '#FFFFFF', borderWidth: 1, borderColor: '#DFECF8', alignItems: 'center', justifyContent: 'center', marginBottom: 24 },
  backText: { color: '#1473D2', fontSize: 34, lineHeight: 36, marginTop: -4 },
  eyebrow: { color: '#2583E9', fontSize: 12, fontWeight: '800', letterSpacing: 1.3 },
  title: { color: '#102A43', fontSize: 31, fontWeight: '800', marginTop: 7, letterSpacing: -0.7 },
  subtitle: { color: '#71869B', fontSize: 15, lineHeight: 22, marginTop: 7, marginBottom: 24 },
  formCard: { backgroundColor: '#FFFFFF', padding: 20, borderRadius: 22, borderWidth: 1, borderColor: '#E1EDF8', shadowColor: '#1F5F99', shadowOpacity: 0.07, shadowRadius: 14, shadowOffset: { width: 0, height: 6 }, elevation: 3 },
  labelRow: { flexDirection: 'row', alignItems: 'center', marginTop: 4, marginBottom: 8 },
  labelIcon: { color: '#51A0EB', fontSize: 11, marginRight: 8 },
  label: { color: '#334E68', fontSize: 14, fontWeight: '700' },
  input: { height: 52, borderWidth: 1, borderColor: '#D7E5F2', borderRadius: 14, backgroundColor: '#F9FCFF', paddingHorizontal: 15, color: '#183B56', fontSize: 15, marginBottom: 20 },
  options: { flexDirection: 'row', gap: 10, marginBottom: 20 },
  option: { flex: 1, height: 50, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', borderWidth: 1, borderColor: '#D7E5F2', borderRadius: 14, backgroundColor: '#F9FCFF' },
  optionSelected: { borderColor: '#58A6ED', backgroundColor: '#EAF5FF' },
  optionText: { color: '#6C8298', fontWeight: '700' },
  optionTextSelected: { color: '#1473D2' },
  actions: { flexDirection: 'row', gap: 12, marginTop: 8 },
  cancel: { flex: 1, height: 52, borderRadius: 14, borderWidth: 1, borderColor: '#C9DAEA', alignItems: 'center', justifyContent: 'center' },
  cancelText: { color: '#52708B', fontWeight: '700', fontSize: 15 },
  submit: { flex: 1.5, height: 52, borderRadius: 14, backgroundColor: '#1473E6', alignItems: 'center', justifyContent: 'center', shadowColor: '#1473E6', shadowOpacity: 0.22, shadowRadius: 9, shadowOffset: { width: 0, height: 5 }, elevation: 4 },
  submitText: { color: '#FFFFFF', fontWeight: '800', fontSize: 15 },
  pressed: { opacity: 0.65 },
});
