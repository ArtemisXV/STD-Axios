import PhoneForm from '@/components/phone-form';
import api from '@/utils/crud-api';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useState } from 'react';
import { Alert } from 'react-native';

const first = (value: string | string[] | undefined) => Array.isArray(value) ? value[0] : value ?? '';

export default function EditPhone() {
  const params = useLocalSearchParams<{ id: string; name: string; sect: string; tel: string }>();
  const router = useRouter();
  const [name, setName] = useState(first(params.name));
  const [sect, setSect] = useState(first(params.sect));
  const [tel, setTel] = useState(first(params.tel));
  const [isSaving, setIsSaving] = useState(false);

  const updatePhone = async () => {
    if (!name.trim() || !sect || !tel.trim()) {
      Alert.alert('Incomplete information', 'Please complete all fields before saving.');
      return;
    }
    try {
      setIsSaving(true);
      await api.put(`/phones/${first(params.id)}`, { name: name.trim(), sect, tel: tel.trim() });
      router.back();
    } catch (err) {
      console.log(err);
      Alert.alert('Unable to update contact', 'Please check your server connection and try again.');
    } finally { setIsSaving(false); }
  };

  return <PhoneForm title="Edit contact" subtitle="Update this student's details and save your changes."
    submitLabel="Save changes" savingLabel="Updating..." name={name} sect={sect} tel={tel} isSaving={isSaving}
    onNameChange={setName} onSectChange={setSect} onTelChange={setTel} onSubmit={updatePhone} onCancel={() => router.back()} />;
}
