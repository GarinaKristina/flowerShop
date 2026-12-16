import React, { useState } from 'react';
import { Alert, StyleSheet, Text, TouchableOpacity, View, ScrollView } from 'react-native';
import { ArrowRight } from 'lucide-react-native';

import { UserRole } from '../components/common/UserRole';
import { Typography } from '../components/common/Typography';
import { TEXT_SECONDARY } from '../constants/colors';
import { buttonNames } from '../constants/buttonNames';
import { mainHeader } from '../constants/mainHeader';
import { buyerRoleDescription, sellerRoleDescription } from '../constants/userRoleDescription';
import { pages } from '../constants/navigation';
import { useAppNavigation } from '../hooks/useAppNavigation';
import { useRoute, RouteProp } from '@react-navigation/native';
import { RootStackParamList } from '../constants/navigation';
import { useRegistrationDraft } from '../context/RegistrationDraftContext';
import { getAuth, createUserWithEmailAndPassword } from '@react-native-firebase/auth';

import { createUserProfile } from '../firebase/database';
import { reportError } from '../utils/crashReporting';

type SelectedRole = 'Buyer' | 'Seller' | null;

type RoleSelectionRouteProp = RouteProp<RootStackParamList, typeof pages.RoleSelection>;

export function RoleSelection() {
  const navigation = useAppNavigation();
  const { password, clearPassword } = useRegistrationDraft();

  const route = useRoute<RoleSelectionRouteProp>();
  const { registration, socialSignIn } = route.params;

  const [selectedRole, setSelectedRole] = useState<SelectedRole>(null);

  const onContinue = async () => {
    if (!selectedRole) {
      return;
    }

    if (!socialSignIn && !password) {
      Alert.alert('Registration error', 'Password not found. Please return to registration.');
      return;
    }

    try {
      const uid = socialSignIn
        ? getAuth().currentUser?.uid
        : (await createUserWithEmailAndPassword(getAuth(), registration.email, password as string)).user.uid;

      if (!uid) {
        Alert.alert('Registration error', 'You are not signed in. Please sign in again.');
        return;
      }

      await createUserProfile(uid, {
        firstName: registration.firstName,
        lastName: registration.lastName,
        email: registration.email,
        ...(registration.birthDate ? { dateOfBirth: registration.birthDate } : {}),
        role: selectedRole === 'Buyer' ? 'buyer' : 'seller',
      });

      clearPassword();

      if (selectedRole === 'Buyer') {
        navigation.navigate(pages.BuyerAccount);
      } else {
        navigation.navigate(pages.SellerDashboard);
      }
    } catch (error) {
      reportError(error, 'Registration failed');

      const emailTaken = (error as { code?: string }).code === 'auth/email-already-in-use';

      Alert.alert(
        'Registration error',
        emailTaken
          ? 'This email is already registered. Try signing in instead.'
          : error instanceof Error
          ? error.message
          : 'Something went wrong.',
      );
    }
  };
  return (
    <View style={styles.screen}>
      <ScrollView>
        <Text style={styles.mainTitle}>{mainHeader.title}</Text>
        <Typography variant="body2" style={styles.description}>
          {mainHeader.description}
        </Typography>
        <View style={styles.stack}>
          <View style={styles.item}>
            <TouchableOpacity activeOpacity={0.9} style={styles.item} onPress={() => setSelectedRole('Buyer')}>
              <UserRole
                userRole="Buyer"
                roleDescription={buyerRoleDescription.description}
                highlights={buyerRoleDescription.highlights}
                selected={selectedRole === 'Buyer'}
              />
            </TouchableOpacity>
          </View>

          <TouchableOpacity activeOpacity={0.9} style={styles.item} onPress={() => setSelectedRole('Seller')}>
            <UserRole
              userRole="Seller"
              roleDescription={sellerRoleDescription.description}
              highlights={sellerRoleDescription.highlights}
              selected={selectedRole === 'Seller'}
            />
          </TouchableOpacity>
        </View>
        <View>
          <TouchableOpacity style={styles.continueButton} disabled={!selectedRole} onPress={onContinue}>
            <Typography variant="button" color={TEXT_SECONDARY}>
              {buttonNames.continue}
            </Typography>
            <View style={styles.buttonIcon}>
              <ArrowRight size={18} />
            </View>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#ffffff',
  },
  stack: {
    alignSelf: 'stretch',
    paddingHorizontal: 24,
    paddingBottom: 24,
    paddingTop: 140,
  },
  item: {
    marginBottom: 16,
  },

  mainTitle: {
    position: 'absolute',
    top: 24,
    left: 16,
    width: 264,
    fontFamily: 'Archivo',
    fontSize: 24,
    lineHeight: 32,
    fontWeight: '800',
    color: '#171A1FFF',
  },
  description: {
    position: 'absolute',
    top: 88,
    left: 16,
    width: 356,
  },
  continueButton: {
    position: 'absolute',
    left: 16,
    right: 16,
    bottom: -15,
    height: 46,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#F3F4F6FF',
    opacity: 1,
    borderRadius: 16,
    borderWidth: 0,
    borderColor: '#000000FF',
    shadowColor: '#171A1F',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.12,
    shadowRadius: 2,
    elevation: 2,
  },
  buttonIcon: {
    width: 20,
    height: 16,
    position: 'absolute',
    right: 120,
    tintColor: '#565D6DFF',
  },
  buttonHover: {
    color: '#565D6DFF',
    backgroundColor: '#F3F4F6FF',
  },
  buttonHoverActive: {
    color: '#565D6DFF',
    backgroundColor: '#F3F4F6FF',
  },
  buttonDisabled: {
    opacity: 0.4,
  },
});
