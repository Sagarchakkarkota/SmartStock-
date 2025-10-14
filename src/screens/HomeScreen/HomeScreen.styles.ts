import { StyleSheet } from 'react-native';
import { Typography } from '../../theme/typography';
import { widthScale } from '../../utils/scales.utility';
import { Colors } from '../../theme/colors';

export const HomeScreenStyles = StyleSheet.create({
  container: { width: '100%', height: '100%', gap: widthScale(10) },
  headingText: { fontSize: Typography.heading1, fontWeight: '600' },
  buttonsContainer: {
    flexDirection: 'row',
    gap: widthScale(10),
  },
  pressable: {
    borderWidth: 1,
    borderColor: Colors.primary,
    paddingVertical: widthScale(2),
    paddingHorizontal: widthScale(6),
    borderRadius: 20,
  },
  pressabletext: { fontSize: Typography.medium, color: Colors.primary },
  childContainer: {},
});

export const AllItemsStyles = StyleSheet.create({
  mainContainer: {
    padding: widthScale(8),
    gap: widthScale(8),
  },
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  text: { fontSize: Typography.medium, fontWeight: '600' },
  itemContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: widthScale(4),
    padding: widthScale(8),
    backgroundColor: Colors.secondary,
    borderRadius: widthScale(8),
  },
  itemsText: {
    fontSize: Typography.medium,
    color: Colors.background,
  },
});
export const createStyles = StyleSheet.create({
  mainContainer: { width: '100%', padding: widthScale(8) },
  textInputContainer: { gap: widthScale(10) },
  textInput: {
    width: '100%',
    borderWidth: 1,
    borderColor: Colors.gray,
    borderRadius: widthScale(8),
    padding: widthScale(8),
  },
  pressable: {
    width: '100%',
    height: widthScale(40),
    backgroundColor: Colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: widthScale(8),
  },
  buttonText: {
    color: Colors.background,
    fontSize: Typography.medium,
    fontWeight: '600',
  },
  itemContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: widthScale(4),
    padding: widthScale(8),
    backgroundColor: Colors.secondary,
    borderRadius: widthScale(8),
  },
  itemsText: {
    fontSize: Typography.medium,
    color: Colors.background,
  },
  editContainer: { flexDirection: 'row', gap: widthScale(12) },
});
