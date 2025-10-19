import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Alert, ScrollView, Image } from 'react-native';
import { signOut } from 'firebase/auth';
import { router } from 'expo-router';
import { auth } from '@/lib/firebase';

const badges = [
  {
    id: '1',
    name: 'Husky Legend',
    description: 'Attended 50+ games',
    icon: '🏆',
    rarity: 'legendary',
    unlocked: true,
    unlockedAt: '2024-09-15'
  },
  {
    id: '2',
    name: 'Tailgate Master',
    description: 'Hosted 10+ tailgates',
    icon: '🧃',
    rarity: 'epic',
    unlocked: true,
    unlockedAt: '2024-08-20'
  },
  {
    id: '3',
    name: 'Purple Pride',
    description: 'Wore purple to every game',
    icon: '💜',
    rarity: 'rare',
    unlocked: true,
    unlockedAt: '2024-09-01'
  },
  {
    id: '4',
    name: 'Social Butterfly',
    description: 'Made 25+ friends at games',
    icon: '🦋',
    rarity: 'uncommon',
    unlocked: true,
    unlockedAt: '2024-08-10'
  },
  {
    id: '5',
    name: 'Early Bird',
    description: 'Arrived 2+ hours early to 5 games',
    icon: '🌅',
    rarity: 'common',
    unlocked: true,
    unlockedAt: '2024-07-15'
  },
  {
    id: '6',
    name: 'Photo Finish',
    description: 'Took 100+ game photos',
    icon: '📸',
    rarity: 'common',
    unlocked: true,
    unlockedAt: '2024-08-05'
  },
  {
    id: '7',
    name: 'Voice of the Dawgs',
    description: 'Cheered for 4+ hours straight',
    icon: '📢',
    rarity: 'rare',
    unlocked: true,
    unlockedAt: '2024-09-10'
  },
  {
    id: '8',
    name: 'Weather Warrior',
    description: 'Attended game in heavy rain',
    icon: '⛈️',
    rarity: 'uncommon',
    unlocked: true,
    unlockedAt: '2024-10-01'
  }
];

const achievements = [
  {
    id: '1',
    title: 'Perfect Season',
    description: 'Attended every home game this season',
    progress: 100,
    max: 100,
    icon: '🏟️'
  },
  {
    id: '2',
    title: 'Community Builder',
    description: 'Connected with 50+ fellow Huskies',
    progress: 47,
    max: 50,
    icon: '🤝'
  },
  {
    id: '3',
    title: 'Spirit Leader',
    description: 'Organized 5+ fan events',
    progress: 3,
    max: 5,
    icon: '🎉'
  }
];

export default function ProfileScreen() {
  const handleSignOut = async () => {
    try {
      await signOut(auth);
      router.replace('/(tabs)/login' as any);
    } catch (error) {
      Alert.alert('Error', 'Failed to sign out');
    }
  };

  const getRarityColor = (rarity: string) => {
    switch (rarity) {
      case 'legendary': return '#FFD700';
      case 'epic': return '#9B59B6';
      case 'rare': return '#3498DB';
      case 'uncommon': return '#2ECC71';
      case 'common': return '#95A5A6';
      default: return '#95A5A6';
    }
  };

  const getRarityBackground = (rarity: string) => {
    switch (rarity) {
      case 'legendary': return '#FFF8DC';
      case 'epic': return '#F8E8FF';
      case 'rare': return '#E8F4FD';
      case 'uncommon': return '#E8F8F5';
      case 'common': return '#F5F5F5';
      default: return '#F5F5F5';
    }
  };

  return (
    <ScrollView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.profileImageContainer}>
          <Image 
            source={require('@/assets/images/icon.png')} 
            style={styles.profileImage}
          />
        </View>
        <Text style={styles.name}>John Smith</Text>
        <Text style={styles.level}>Level 12 • 2,847 Points</Text>
        <Text style={styles.university}>University of Washington</Text>
        <Text style={styles.graduation}>Class of 2026</Text>
      </View>

      {/* Stats */}
      <View style={styles.statsContainer}>
        <View style={styles.statItem}>
          <Text style={styles.statNumber}>47</Text>
          <Text style={styles.statLabel}>Games Attended</Text>
        </View>
        <View style={styles.statItem}>
          <Text style={styles.statNumber}>12</Text>
          <Text style={styles.statLabel}>Tailgates Hosted</Text>
        </View>
        <View style={styles.statItem}>
          <Text style={styles.statNumber}>156</Text>
          <Text style={styles.statLabel}>Friends Made</Text>
        </View>
      </View>

      {/* Badges Section */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>🏆 Badges & Achievements</Text>
        <View style={styles.badgesGrid}>
          {badges.map((badge) => (
            <View 
              key={badge.id} 
              style={[
                styles.badgeCard, 
                { backgroundColor: getRarityBackground(badge.rarity) }
              ]}
            >
              <Text style={styles.badgeIcon}>{badge.icon}</Text>
              <Text style={[styles.badgeName, { color: getRarityColor(badge.rarity) }]}>
                {badge.name}
              </Text>
              <Text style={styles.badgeDescription}>{badge.description}</Text>
              <Text style={styles.badgeRarity}>{badge.rarity.toUpperCase()}</Text>
            </View>
          ))}
        </View>
      </View>

      {/* Achievements Section */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>🎯 Current Goals</Text>
        {achievements.map((achievement) => (
          <View key={achievement.id} style={styles.achievementCard}>
            <Text style={styles.achievementIcon}>{achievement.icon}</Text>
            <View style={styles.achievementContent}>
              <Text style={styles.achievementTitle}>{achievement.title}</Text>
              <Text style={styles.achievementDescription}>{achievement.description}</Text>
              <View style={styles.progressBar}>
                <View 
                  style={[
                    styles.progressFill, 
                    { width: `${(achievement.progress / achievement.max) * 100}%` }
                  ]} 
                />
              </View>
              <Text style={styles.progressText}>
                {achievement.progress}/{achievement.max}
              </Text>
            </View>
          </View>
        ))}
      </View>

      {/* Sign Out Button */}
      <TouchableOpacity style={styles.signOutButton} onPress={handleSignOut}>
        <Text style={styles.signOutText}>Sign Out</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F3F4F6',
  },
  header: {
    backgroundColor: '#4B2E83',
    padding: 30,
    paddingTop: 50,
    alignItems: 'center',
  },
  profileImageContainer: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: 'white',
    padding: 4,
    marginBottom: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  profileImage: {
    width: '100%',
    height: '100%',
    borderRadius: 46,
  },
  name: {
    fontSize: 28,
    fontWeight: 'bold',
    color: 'white',
    marginBottom: 5,
  },
  level: {
    fontSize: 16,
    color: 'rgba(255, 255, 255, 0.9)',
    marginBottom: 5,
  },
  university: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.8)',
    marginBottom: 2,
  },
  graduation: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.8)',
  },
  statsContainer: {
    flexDirection: 'row',
    backgroundColor: 'white',
    margin: 20,
    borderRadius: 16,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  statItem: {
    flex: 1,
    alignItems: 'center',
  },
  statNumber: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#4B2E83',
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
    color: '#666',
    textAlign: 'center',
  },
  section: {
    margin: 20,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1E1E1E',
    marginBottom: 15,
  },
  badgesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  badgeCard: {
    width: '48%',
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 12,
    marginBottom: 12,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  badgeIcon: {
    fontSize: 24,
    marginBottom: 8,
  },
  badgeName: {
    fontSize: 14,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 4,
  },
  badgeDescription: {
    fontSize: 11,
    color: '#666',
    textAlign: 'center',
    marginBottom: 4,
  },
  badgeRarity: {
    fontSize: 10,
    fontWeight: 'bold',
    color: '#666',
  },
  achievementCard: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    flexDirection: 'row',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  achievementIcon: {
    fontSize: 32,
    marginRight: 16,
  },
  achievementContent: {
    flex: 1,
  },
  achievementTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1E1E1E',
    marginBottom: 4,
  },
  achievementDescription: {
    fontSize: 14,
    color: '#666',
    marginBottom: 8,
  },
  progressBar: {
    height: 6,
    backgroundColor: '#E0E0E0',
    borderRadius: 3,
    marginBottom: 4,
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#4B2E83',
    borderRadius: 3,
  },
  progressText: {
    fontSize: 12,
    color: '#666',
  },
  signOutButton: {
    backgroundColor: '#4B2E83',
    margin: 20,
    paddingVertical: 15,
    borderRadius: 12,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  signOutText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
