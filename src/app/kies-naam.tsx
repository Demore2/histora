import { router } from 'expo-router';
import { Image } from 'expo-image';
import { useState } from 'react';
import { KeyboardAvoidingView, ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { AuthKnop } from '@/components/auth-knop';
import { AuthVeld } from '@/components/auth-veld';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { MAX_LEESBREEDTE, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import { useVertaling } from '@/hooks/use-vertaling';
import { MAX_KEUZENAAM, controleerKeuzenaam, wijzigGebruikersnaam, type NaamResultaat } from '@/hooks/useAuth';
import { useOnboardingStore } from '@/store/onboarding-store';

type NaamFout = Extract<NaamResultaat, { ok: false }>['reden'];

/**
 * "Pick a username" (`/kies-naam`): het verplichte naamscherm voor elke lezer zonder gebruikersnaam,
 * ongeacht hoe die inlogde (gast, Apple, Google of e-mail). De auth-poort stuurt er naartoe zolang de
 * naam ontbreekt; er is bewust geen "overslaan". Het is geen auth-route: alleen dit scherm beslist
 * waarheen na het opslaan. Uniekheid is niet nodig (`profiles.username` heeft geen unique-index).
 *
 * Apple (richtlijn 5.1.1): dit vraagt niet opnieuw om de naam of het e-mailadres van Apple, alleen om
 * een zelfgekozen naam.
 */
export default function KiesNaamScherm() {
  const theme = useTheme();
  const { t } = useVertaling();

  const [naam, setNaam] = useState('');
  const [bezig, setBezig] = useState(false);
  const [fout, setFout] = useState<NaamFout | null>(null);

  const geldig = controleerKeuzenaam(naam) === null;

  async function opslaan() {
    if (!geldig || bezig) return;
    setBezig(true);
    setFout(null);
    const resultaat = await wijzigGebruikersnaam(naam, true);
    setBezig(false);
    if (!resultaat.ok) {
      setFout(resultaat.reden);
      return;
    }
    // Net uit de intro? Dan eerst eenmalig het Pro-aanbod (zelfde keuze als de auth-poort).
    router.replace(useOnboardingStore.getState().afrondenOpen ? '/intro-pro' : '/');
  }

  const foutTekst =
    fout === null
      ? null
      : fout === 'teLang'
        ? t((s) => s.instellingen.naamFouten.teLang)(MAX_KEUZENAAM)
        : t((s) => s.instellingen.naamFouten[fout]);

  return (
    <ThemedView style={styles.container}>
      <SafeAreaView edges={['top', 'bottom']} style={styles.container}>
        <KeyboardAvoidingView style={styles.container} behavior="padding">
          <ScrollView contentContainerStyle={styles.inhoud} keyboardShouldPersistTaps="handled">
            <View style={styles.kop}>
              <Image
                source={require('@/assets/images/vos/zwaaiend.png')}
                style={{ width: 72, height: 72 }}
                contentFit="contain"
                accessibilityIgnoresInvertColors
              />
              <ThemedText type="title">{t((s) => s.auth.kiesNaam.titel)}</ThemedText>
              <ThemedText type="small" themeColor="textSecondary">
                {t((s) => s.auth.kiesNaam.uitleg)}
              </ThemedText>
            </View>
            <AuthVeld
              label={`${t((s) => s.auth.kiesNaam.label)} *`}
              value={naam}
              onChangeText={(tekst) => {
                setNaam(tekst);
                setFout(null);
              }}
              placeholder={t((s) => s.auth.kiesNaam.placeholder)}
              autoFocus
              autoCapitalize="none"
              autoComplete="username"
              autoCorrect={false}
              textContentType="username"
              maxLength={MAX_KEUZENAAM}
              editable={!bezig}
              returnKeyType="done"
              onSubmitEditing={() => void opslaan()}
              hint={
                <ThemedText type="caption" themeColor="textSecondary">
                  {t((s) => s.auth.kiesNaam.hint)}
                </ThemedText>
              }
            />
            {foutTekst ? (
              <ThemedText type="small" style={[styles.fout, { color: theme.gevaar }]}>
                {foutTekst}
              </ThemedText>
            ) : null}
            <AuthKnop
              label={t((s) => s.auth.kiesNaam.knop)}
              onPress={() => void opslaan()}
              bezig={bezig}
              disabled={!geldig}
            />
          </ScrollView>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  inhoud: {
    padding: Spacing.four,
    gap: Spacing.two,
    width: '100%',
    maxWidth: MAX_LEESBREEDTE,
    alignSelf: 'center',
  },
  kop: {
    alignItems: 'center',
    gap: Spacing.two,
    marginBottom: Spacing.four,
  },
  fout: {
    marginBottom: Spacing.three,
  },
});
