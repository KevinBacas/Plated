import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { useMemo } from 'react';
import { ActivityIndicator, FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { DeleteObservationButton } from '@/components/delete-observation-button';
import { useAppTheme } from '@/components/theme-provider';
import { useObservations } from '@/context/observations';
import { getTargetById } from '@/data/targets';
import { formatDate } from '@/lib/format';

export default function JournalScreen() {
  const { colors } = useAppTheme();
  const { observations, sessions, loading, error, refresh } = useObservations();
  const sessionsById = useMemo(() => new Map(sessions.map((session) => [session.id, session])), [sessions]);

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: colors.background }]} edges={['top']}>
      <FlatList
        data={loading || error ? [] : observations}
        keyExtractor={(observation) => observation.id}
        contentContainerStyle={styles.content}
        ListHeaderComponent={
          <View>
            <Text style={[styles.kicker, { color: colors.accent }]}>PLATED</Text>
            <Text accessibilityRole="header" style={[styles.title, { color: colors.text }]}>Journal</Text>
            {!loading && !error && <Text style={[styles.subtitle, { color: colors.mutedText }]}>
              {observations.length ? `${observations.length} observation${observations.length > 1 ? 's' : ''} enregistrée${observations.length > 1 ? 's' : ''}` : 'Toutes vos plaques croisées apparaîtront ici.'}
            </Text>}
          </View>
        }
        ListEmptyComponent={loading ? (
          <ActivityIndicator accessibilityLabel="Chargement du journal" color={colors.accent} />
        ) : error ? (
          <View style={[styles.empty, { backgroundColor: colors.surface, borderColor: colors.border }]}>
            <Text accessibilityRole="alert" style={[styles.emptyText, { color: colors.danger }]}>{error}</Text>
            <Pressable accessibilityRole="button" onPress={refresh} style={styles.retry}>
              <Text style={{ color: colors.accent, fontWeight: '800' }}>Réessayer</Text>
            </Pressable>
          </View>
        ) : (
          <View style={[styles.empty, { backgroundColor: colors.surface, borderColor: colors.border }]}>
            <MaterialIcons name="history" size={42} color={colors.subduedText} />
            <Text style={[styles.emptyTitle, { color: colors.text }]}>La route est encore à écrire</Text>
            <Text style={[styles.emptyText, { color: colors.subduedText }]}>Ajoute une plaque depuis Collection pour démarrer le journal.</Text>
          </View>
        )}
        renderItem={({ item: observation }) => {
          const target = getTargetById(observation.targetId);
          const session = observation.sessionId ? sessionsById.get(observation.sessionId) : undefined;

          return (
            <View style={[styles.card, { backgroundColor: colors.surface, borderColor: colors.border }]}>
              <View style={styles.cardTop}>
                <View style={[styles.code, { backgroundColor: colors.codeBackground }]}><Text style={[styles.codeText, { color: colors.codeText }]}>{target?.flag ?? target?.code ?? '—'}</Text></View>
                <View style={styles.copy}>
                  <Text style={[styles.name, { color: colors.text }]}>{target?.name ?? observation.targetId}</Text>
                  <Text style={[styles.date, { color: colors.subduedText }]}>{formatDate(observation.observedAt)}</Text>
                  <Text style={[styles.date, { color: colors.mutedText }]}>{session ? `Session du ${formatDate(session.startedAt)}` : 'Hors session'}</Text>
                </View>
                <DeleteObservationButton id={observation.id} />
              </View>
            </View>
          );
        }}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
  content: { padding: 20, paddingBottom: 110 },
  kicker: { fontSize: 12, fontWeight: '900', letterSpacing: 1.8 },
  title: { fontSize: 32, fontWeight: '900', marginTop: 2 },
  subtitle: { fontSize: 15, marginTop: 4, marginBottom: 24 },
  card: { borderWidth: 1, borderRadius: 17, padding: 14, marginBottom: 10 },
  cardTop: { flexDirection: 'row', alignItems: 'center', gap: 11 },
  code: { width: 44, height: 44, borderRadius: 13, alignItems: 'center', justifyContent: 'center' },
  codeText: { fontWeight: '900', fontSize: 14 },
  copy: { flex: 1 },
  name: { fontSize: 16, fontWeight: '800' },
  date: { fontSize: 12, marginTop: 3 },
  empty: { borderRadius: 20, borderWidth: 1, padding: 30, alignItems: 'center', gap: 10, marginTop: 14 },
  emptyTitle: { fontWeight: '800', fontSize: 17 },
  emptyText: { textAlign: 'center', lineHeight: 20 },
  retry: { minHeight: 44, justifyContent: 'center' },
});
