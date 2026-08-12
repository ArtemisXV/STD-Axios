import PhoneForm from '@/components/phone-form';
import api from '@/utils/crud-api';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Alert } from 'react-native';

export default function AddPhone() {
  const router = useRouter();
  const [name, setName] = useState('');
  const [sect, setSect] = useState('');
  const [tel, setTel] = useState('');
  const [isSaving, setIsSaving] = useState(false);

  const addPhone = async () => {
    if (!name.trim() || !sect || !tel.trim()) {
      Alert.alert('Incomplete information', 'Please complete all fields before saving.');
      return;
    }
    try {
      setIsSaving(true);
      await api.post('/phones', { id: Date.now().toString(), name: name.trim(), sect, tel: tel.trim() });
      router.back();
    } catch (err) {
      console.log(err);
      Alert.alert('Unable to add phone', 'Please check that the phone server is running on port 3008.');
    } finally { setIsSaving(false); }
  };

  return <PhoneForm title="Add new contact" subtitle="Keep student contact information organized and easy to reach."
    submitLabel="Save contact" savingLabel="Saving..." name={name} sect={sect} tel={tel} isSaving={isSaving}
    onNameChange={setName} onSectChange={setSect} onTelChange={setTel} onSubmit={addPhone} onCancel={() => router.back()} />;
}
