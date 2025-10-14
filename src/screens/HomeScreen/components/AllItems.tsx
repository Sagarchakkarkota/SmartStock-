import { FlatList, StyleSheet, Text, View } from 'react-native';
import React from 'react';
import { AllItemsStyles } from '../HomeScreen.styles';
import { Colors } from '../../../theme/colors';
import { IItemSChema } from '../HomeScreen.types';

const AllItems = ({ data }: { data: IItemSChema[] }) => {
  return (
    <View style={AllItemsStyles.mainContainer}>
      <View style={AllItemsStyles.container}>
        <Text style={AllItemsStyles.text}>Items</Text>
        <Text style={AllItemsStyles.text}>Quantity (Kg)</Text>
      </View>
      <FlatList
        data={data}
        keyExtractor={data => String(data.id)}
        renderItem={({ item }) => {
          const backgroundColor =
            item.stock < 20 ? Colors.lightRed : Colors.secondary;
          return (
            <View
              style={[
                AllItemsStyles.itemContainer,
                { backgroundColor: backgroundColor },
              ]}
            >
              <Text style={AllItemsStyles.itemsText}>{item.name}</Text>
              <Text style={AllItemsStyles.itemsText}>{item.stock}</Text>
            </View>
          );
        }}
      />
    </View>
  );
};

export default AllItems;

const styles = StyleSheet.create({});
