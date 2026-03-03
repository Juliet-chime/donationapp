import { StyleSheet } from 'react-native';

export const style = StyleSheet.create({
  loginContainer: {
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: 20,
    gap: 25,
  },

  loginWrapper: {
    justifyContent: 'center',
    flex: 1,
    paddingHorizontal: 20,
    gap: 25,
  },
  registrationButton: {
    alignItems: 'center',
  },
  error: {
    fontFamily: 'Inter',
    fontSize: 16,
    color: '#FF0000',
    marginBottom: 24,
  },
});
