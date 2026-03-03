import { StyleSheet } from 'react-native';

export const style = StyleSheet.create({
  button: {
    backgroundColor: '#2979F2',
    height: 55,
    justifyContent: 'center',
    borderRadius: 50,
    alignItems:'center',
    flexDirection:'row',
    gap:10
  },
  disabled: {
    opacity: 0.5,
  },
  title: {
    fontFamily: 'Inter',
    fontSize: 16,
    fontWeight: '500',
    lineHeight: 19,
    color: '#FFFFFF',
    textAlign: 'center',
  },
  label: {
    fontFamily: 'Inter',
    fontWeight: '400',
    color: '#36455A',
    fontSize: 12,
    lineHeight: 15,
  },
  input: {
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(167, 167, 167, 0.5)',
  },
});
