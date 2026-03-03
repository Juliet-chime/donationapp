import { StyleSheet } from 'react-native';

export const style = StyleSheet.create({
  container: { flex: 1, },
  backButtonWrapper: {
    paddingHorizontal: 20,
    paddingTop: 20,
  },
   error: {
    fontFamily: 'Inter',
    fontSize: 16,
    color: '#FF0000',
    marginBottom:24,
  },
  success: {
    fontFamily: 'Inter',
    fontSize: 16,
    color: '#28a745',
    marginBottom: 24,
  },
});
