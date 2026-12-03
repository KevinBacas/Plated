import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { Alert, Platform, Pressable, StyleSheet } from 'react-native';

import { useAppTheme } from '@/components/theme-provider';
import { useObservations } from '@/context/observations';

const TITLE = 'Supprimer l’observation ?';
const MESSAGE = 'Cette action ne peut pas être annulée.';

export function DeleteObservationButton({ id }: { id: string }) {
  const { colors } = useAppTheme();
  const { deleteObservation } = useObservations();

  const remove = async () => {
    try {
      await deleteObservation(id);
    } catch {
      const error = 'Impossible de supprimer l’observation. Réessayez.';
      if (Platform.OS === 'web') window.alert(error);
      else Alert.alert(error);
    }
  };

  const confirm = () => {
    if (Platform.OS === 'web') {
      if (window.confirm(`${TITLE}\n${MESSAGE}`)) void remove();
      return;
    }
    Alert.alert(TITLE, MESSAGE, [
      { text: 'Annuler', style: 'cancel' },
      { text: 'Supprimer', style: 'destructive', onPress: () => void remove() },
    ]);
  };

  return (
    <Pressable accessibilityRole="button" accessibilityLabel="Supprimer l’observation" onPress={confirm} style={styles.button}>
      <MaterialIcons name="delete-outline" size={23} color={colors.danger} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: { minWidth: 44, minHeight: 44, alignItems: 'center', justifyContent: 'center' },
});
