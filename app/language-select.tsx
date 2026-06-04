import React, { useState, useMemo } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Pressable,
  TextInput,
} from 'react-native';
import { router } from 'expo-router';
import { Image } from 'expo-image';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Typography, Spacing, Radii, GlassEffects } from '@/constants/theme';
import { GlassPanel } from '@/components/GlassPanel';
import { LiquidButton } from '@/components/LiquidButton';

/** Language data with Stitch landmark icon URLs */
const LANGUAGES = [
  { id: 'es', name: 'Spanish', native: 'Español', speakers: '559M', category: 'popular', icon: 'https://lh3.googleusercontent.com/aida/AP1WRLt9w19CoT1_OZOMfEgU5WrkS350IQ3jL91iw222CU6PrPoykGasc6TANpoD1A9aVoJsOAqGjC_FKpwIWMIQ_UQVL-VlO-KRBKtrpQR4byh5IrLr3FTgvB1gY4b66pg7NiZWAOvcSmSIrK473wJgukNiIuZFc1T4L4UYYXj0_p0rAkt4mTA3xquIgpvFAMB7S8hzyYsGtAsbn2jzjmBZu_D7HuyuuNAHpMGNFIH31PlfCMH7My-E_BFp0YM' },
  { id: 'fr', name: 'French', native: 'Français', speakers: '310M', category: 'popular', icon: 'https://lh3.googleusercontent.com/aida/AP1WRLtbLmG-3q7mdseqDmwBIPUmDekU2Sdf1L7uiZ5QNiiRgiMnmm3oEd3LjFZzkF5-TZbzzW74jqT-RGCoM_D64YhMJ0XILgEn-JtaPFuouQzMH8kQr9e4qdC92aDXF5hFl4ZY9AIrLcoAuuz1VplULPIgYt6P8c9RAx92RxKdcp11jjCkKSAz5z75OayBiF35BYcsT42sbsMxnMaFefk0OZAtnDEJuF2d9p5bWhu-pBHmC72EPL6IPe-9wnw' },
  { id: 'de', name: 'German', native: 'Deutsch', speakers: '135M', category: 'popular', icon: 'https://lh3.googleusercontent.com/aida/AP1WRLtlXKgvUc4HSI3x4ZIi7hWXxtKdqA-bLhjJPLnmFH11db9rheBtxFxCEELzuxHo0vmdSdLfdIry6DMbW9WMIRGi6gDz1-oPwYhOBrAHWKchYaDVuQ5oef8UYwLYNGS8BpydDAzJYq1fIW7sTMhfUYQaiAyrl_P65RPBLTU5X1p02sh3Y8Tr9hhK5EAGBQPXxE1Rq4mp9-1fRvzGXU4iQ4xQWrfs5uqS51pMIIlYvIjeuUSyBgbSeMhBzjA' },
  { id: 'ja', name: 'Japanese', native: '日本語', speakers: '125M', category: 'asian', icon: 'https://lh3.googleusercontent.com/aida/AP1WRLuGSwQBkm_eyCUkHxHxYj9slUQ2WCyJyq0GnTpyDtjXZ7Zdl_sAGwi8HKG1dDgRUDEKMa6Lo-gDLMaUkMQqtd9HWfsIkw1T8rOMmiCAPeAbzH-flvF1YMgYhHvAEZVLjls-56ze4tzUf-culvk88Qbuy4_mMSxBZ1otnyWhvSdTitzIo1dtnG6MazDzYAe-1bIZaN1U-Dyalr3HZkky5AyHAqBhAtIuNk22LbSMy97m-wX6U0m2_SnkwQ' },
  { id: 'ko', name: 'Korean', native: '한국어', speakers: '82M', category: 'asian', icon: 'https://lh3.googleusercontent.com/aida/AP1WRLtif-YhofCrRb4oalZsTOLUqOHzdmwC1xBcrsGyYsz9KcldOE6eUmutJ5jfrD0KmrQZU9vMGjKMykMfyLFHp1Lh5KUruMQGq3dr952ZO0QOJLcR9IKdn4nglY0IkGVO38XhYPxqyHEqNkUPFikKLYL8SVOAUGCaKdWpH-_7scRn4wqfKCFZmGdgKk7cHyE53_5H1mquYQs9Q1tqdryE7WoKaiynwJ8Mg3IKbYhfRYEDInPWvf-hzbD2HQ' },
  { id: 'zh', name: 'Mandarin', native: '中文', speakers: '920M', category: 'asian', icon: 'https://lh3.googleusercontent.com/aida/AP1WRLuysu9dCwqWYhWrogT4Z_IFUCa_z7UuDXz6btbSx4uukA5EC-8AINE-MKw3RXGs4M-iLf52o9A1hKkh98t6FKPQu4MzA_DTKEcr5kVA1WNZ7gY8Src6sTMe0xRg-PejW9hoabVVPLea8Fljxys6lEDg62JYP0H30-_5F0sWVEjO9cfuqYJLReGBNXS8gcCpkwzCDd_YKThLUx1LiPAv1WZV8ahk1bWn7NHphsAv5mRcjvqzTCN-VT4c5A' },
  { id: 'hi', name: 'Hindi', native: 'हिन्दी', speakers: '602M', category: 'south-asian', icon: 'https://lh3.googleusercontent.com/aida/AP1WRLtS9qPoCjK5m3s0WLKOgqUZiAZM0pz8UZc3F0ykWYWQj2K8gUu_J7seKafM51Z2BAkX4Lc0mQqIRvdch9yd4povQF70kZ3y1VH430l2meSJ28iFgUjDG7u0qmjlJc_b5xALPjZar-YtaCnzJtWAFAwZxZhunJFGyKNJ6AuuW00hwjIZLaRlk4ouxL3lYrVt0j19D79nRqb_jF0Ota9XnJDGAHDhec_msM7F1eYMwmFI48OmJ0VefIRMXJI' },
  { id: 'pt', name: 'Portuguese', native: 'Português', speakers: '264M', category: 'popular', icon: 'https://lh3.googleusercontent.com/aida/AP1WRLvm40gwWmmQyEqG03hhyKunF3Lt4-R3VKIHvGZpVwdRWBlGzUahsaGiw3sa5TMuhfT6GKGaTGSiFzeT2oXKUYeCngo6A-PiAjU3YidG-m_tEzTlAF0hEnpaPaUq11NR2kRPivZni7rcbV2ImsDEoL1KdzYsRTa3rpotmkO04Vd9PitjVL7JwbscArXyLXgVYih_jSolBffcKmDoLbgjfoDNfwTzK8QeoobNNQ_hyNy1yzyIbT-KGGIPAg' },
  { id: 'it', name: 'Italian', native: 'Italiano', speakers: '85M', category: 'european', icon: 'https://lh3.googleusercontent.com/aida/AP1WRLtm0pPAKCrb3dO4nLF4jmHD04oOHqxEhb8C8OKf3jhyIWhX29hAhr6ydJyUCexm56-Zy-LUtxduhQwAqlEKgvUqmEH7-DWNQtmmozJMTIraA8pXYiuA-ZDIkbc3hDN24-cJdBJrPMmO9wROVy9mL0kMODNwIGEHXHOotVx2JzFheqGY_LVlFL4y85dYsU9yrkL50_GYNy_L4hss8laMY3YK7INiUyZgTCmkjqAhsFeF3KlIyCf6eoDpCfk' },
  { id: 'ar', name: 'Arabic', native: 'العربية', speakers: '274M', category: 'popular', icon: 'https://lh3.googleusercontent.com/aida/AP1WRLvEPItfFCIiI-jBtOovB1lE1TBcLb7Fork2m54fwR2aZb3r_YLwLHsLyOuofWiz8LL9-cZZGw97j4fYLxmttYGowa92qk5BEm17qSU5CWD4HUSYWrDCxWq5fsRqx2hmtpSGYcVYHp2EcSVj8gEjo6E6cli3GNMJgAj4rueqcx3ZVyh3Ugv1ljUZQEyNIsOWWaCmh12DitSxWjeFCcNsF9tJmcSr_Ml_r3iAbIVs8lusQFPnEiZOeNpDX5I' },
  { id: 'tr', name: 'Turkish', native: 'Türkçe', speakers: '84M', category: 'european', icon: 'https://lh3.googleusercontent.com/aida/AP1WRLu8KTuS0dnjlSuMxKGFtVs4R5c4qo_eNq18jktY2-YUVMdeJWfnTAx37_d8EcUVayw55zVeY7MhdU2qHFfmOr-2KZ2HhE-gGt9B_a_r3UsQxOIItsU7zwX0WfRmpAq8HQMi2Eg0ZlrZgAuK1sO0FRpbibZmdWII8TICmKw6AevCzYFSs4wXjKSH5xTvA6a2MjrLYlvtP0bZqDAJaujLfP3hhlfAa_p2UjrF9CAWHedDeXqwfz-0AOm79w' },
  { id: 'en', name: 'English', native: 'English', speakers: '1.5B', category: 'popular', icon: 'https://lh3.googleusercontent.com/aida/AP1WRLvVZQXV8FPzPsrfrREQ7hoWzzr_k2h_ofwZl4XhoxGGmgpF2wv3evEYfX3_vI6bnUMKxLtS6ZpOX-NkqFzORwMUsc-hv55TJHPGuB5-SE2e9exzo_x0t9MkxYuJzcOIcJ-8dvCDiGI3wRwTXezDQAZQ0ZAworJqroYCjukV2L9s4JiHoIiDWzaRkfM-1HmvOPB9Rk84eWa4okac78vQxB4swOYmLyvlB9NM9UFoCQGBMbpufETijwC3FXU' },
];

const CATEGORIES = [
  { id: 'all', label: 'All' },
  { id: 'popular', label: 'Popular' },
  { id: 'asian', label: 'Asian' },
  { id: 'european', label: 'European' },
  { id: 'south-asian', label: 'South Asian' },
];

export default function LanguageSelectScreen() {
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedLang, setSelectedLang] = useState<string | null>(null);

  const filtered = useMemo(() => {
    return LANGUAGES.filter((lang) => {
      const matchesSearch =
        !search ||
        lang.name.toLowerCase().includes(search.toLowerCase()) ||
        lang.native.toLowerCase().includes(search.toLowerCase());
      const matchesCat =
        selectedCategory === 'all' || lang.category === selectedCategory;
      return matchesSearch && matchesCat;
    });
  }, [search, selectedCategory]);

  return (
    <View style={styles.root}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={styles.header}>
          <Pressable onPress={() => router.back()} style={styles.backBtn}>
            <Ionicons name="arrow-back" size={24} color={Colors.onSurface} />
          </Pressable>
          <Text style={styles.title}>What language{'\n'}do you want to learn?</Text>
        </View>

        {/* Search */}
        <GlassPanel radius={Radii.full} style={styles.searchWrap}>
          <Ionicons name="search" size={18} color={Colors.outline} />
          <TextInput
            style={styles.searchInput}
            placeholder="Search languages…"
            placeholderTextColor={Colors.outline}
            value={search}
            onChangeText={setSearch}
          />
        </GlassPanel>

        {/* Category chips */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.chipRow}
        >
          {CATEGORIES.map((cat) => {
            const active = cat.id === selectedCategory;
            return (
              <Pressable
                key={cat.id}
                onPress={() => setSelectedCategory(cat.id)}
                style={[styles.chip, active && styles.chipActive]}
              >
                <Text style={[styles.chipText, active && styles.chipTextActive]}>
                  {cat.label}
                </Text>
              </Pressable>
            );
          })}
        </ScrollView>

        {/* Language grid */}
        <View style={styles.grid}>
          {filtered.map((lang) => {
            const selected = selectedLang === lang.id;
            return (
              <Pressable
                key={lang.id}
                onPress={() => setSelectedLang(lang.id)}
                style={({ pressed }) => [
                  styles.langCard,
                  selected && styles.langCardSelected,
                  pressed && { transform: [{ scale: 0.97 }] },
                ]}
              >
                <GlassPanel
                  radius={Radii.xxl}
                  style={[
                    styles.langCardInner,
                    selected && styles.langCardInnerSelected,
                  ]}
                >
                  <Image
                    source={{ uri: lang.icon }}
                    style={styles.langIcon}
                    contentFit="contain"
                    transition={200}
                  />
                  <Text style={styles.langName}>{lang.name}</Text>
                  <Text style={styles.langNative}>{lang.native}</Text>
                  <Text style={styles.langSpeakers}>{lang.speakers} speakers</Text>
                </GlassPanel>
              </Pressable>
            );
          })}
        </View>
      </ScrollView>

      {/* Fixed bottom CTA */}
      {selectedLang && (
        <View style={styles.bottomCta}>
          <LiquidButton
            title="Continue"
            pill
            iconRight={
              <Ionicons name="arrow-forward" size={18} color={Colors.white} />
            }
            onPress={() => router.push('/goal-setting')}
          />
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  scrollContent: {
    paddingHorizontal: Spacing.margin,
    paddingTop: 60,
    paddingBottom: 120,
  },
  header: {
    marginBottom: Spacing.lg,
  },
  backBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: Spacing.md,
  },
  title: {
    ...Typography.headlineXlMobile,
    color: Colors.onSurface,
  },
  searchWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Spacing.md,
    paddingVertical: 12,
    marginBottom: Spacing.md,
    gap: Spacing.sm,
  },
  searchInput: {
    flex: 1,
    ...Typography.bodyMd,
    color: Colors.onSurface,
  },
  chipRow: {
    flexDirection: 'row',
    gap: Spacing.sm,
    paddingBottom: Spacing.lg,
  },
  chip: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: Radii.full,
    ...GlassEffects.panel,
  },
  chipActive: {
    backgroundColor: 'rgba(49, 146, 252, 0.20)',
    borderColor: Colors.primary,
  },
  chipText: {
    ...Typography.labelSm,
    color: Colors.onSurfaceVariant,
  },
  chipTextActive: {
    color: Colors.primary,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.md,
  },
  langCard: {
    width: '47%',
  },
  langCardSelected: {},
  langCardInner: {
    padding: Spacing.md,
    alignItems: 'center',
    gap: Spacing.xs,
  },
  langCardInnerSelected: {
    borderColor: Colors.primary,
    borderWidth: 2,
    backgroundColor: 'rgba(49, 146, 252, 0.10)',
  },
  langIcon: {
    width: 64,
    height: 64,
    borderRadius: 16,
    marginBottom: Spacing.xs,
  },
  langName: {
    ...Typography.labelLg,
    color: Colors.onSurface,
    textAlign: 'center',
  },
  langNative: {
    ...Typography.labelSm,
    color: Colors.onSurfaceVariant,
    textAlign: 'center',
  },
  langSpeakers: {
    ...Typography.labelSm,
    color: Colors.outline,
    textAlign: 'center',
  },
  bottomCta: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: Spacing.lg,
    backgroundColor: 'rgba(16, 19, 26, 0.80)',
  },
});
