import { getAuth, GoogleAuthProvider, signInWithCredential, type User } from '@react-native-firebase/auth';
import { GoogleSignin } from '@react-native-google-signin/google-signin';

GoogleSignin.configure();

export async function signInWithGoogle(): Promise<User | null> {
  const response = await GoogleSignin.signIn();

  if (response.type !== 'success') {
    return null;
  }

  const { idToken } = response.data;

  if (!idToken) {
    throw new Error('Google sign-in did not return an ID token.');
  }

  const credential = GoogleAuthProvider.credential(idToken);
  const result = await signInWithCredential(getAuth(), credential);

  return result.user;
}
