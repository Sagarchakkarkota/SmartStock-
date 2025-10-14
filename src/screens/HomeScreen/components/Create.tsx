import React, { useEffect } from 'react';
import { FlatList, Pressable, Text, TextInput, View } from 'react-native';
import { Colors } from '../../../theme/colors';
import { createStyles } from '../HomeScreen.styles';
import { IItemSChema } from '../HomeScreen.types';

import MaterialIcons from '@react-native-vector-icons/material-icons';
import { Typography } from '../../../theme/typography';

const Create = ({
  data,
  submitHandler,
  deleteHandler,
  editData,
  setEditData,
}: {
  data: IItemSChema[];
  submitHandler: (data: IItemSChema) => void;
  deleteHandler: (id: number) => void;
  editData: IItemSChema | null;
  setEditData: any;
}) => {
  const [name, setName] = React.useState('');
  const [quantity, setQuantity] = React.useState('');
  const handler = () => {
    submitHandler({
      id: Date.now(),
      name: name,
      stock: Number(quantity),
    });
    setName('');
    setQuantity('');
  };

  useEffect(() => {
    if (!editData) return;
    setName(editData?.name);
    setQuantity(String(editData?.stock));
  }, [editData]);
  return (
    <View style={createStyles.mainContainer}>
      <View style={createStyles.textInputContainer}>
        <TextInput
          style={createStyles.textInput}
          onChangeText={setName}
          value={name}
          placeholder={'Enter Item Name'}
          placeholderTextColor={Colors.muted}
        />
        <TextInput
          style={createStyles.textInput}
          onChangeText={setQuantity}
          value={quantity}
          placeholder={'Enter Item Quantity'}
          placeholderTextColor={Colors.muted}
        />
        <Pressable style={createStyles.pressable} onPress={handler}>
          <Text style={createStyles.buttonText}>{`${
            editData ? 'Update' : 'Add'
          } Item In Stock`}</Text>
        </Pressable>
        <FlatList
          data={data}
          keyExtractor={data => String(data.id)}
          renderItem={({ item }) => {
            const backgroundColor =
              item.stock < 20 ? Colors.lightRed : Colors.secondary;
            return (
              <View
                style={[
                  createStyles.itemContainer,
                  { backgroundColor: backgroundColor },
                ]}
              >
                <Text style={createStyles.itemsText}>{item.name}</Text>
                <View style={createStyles.editContainer}>
                  <Text style={createStyles.itemsText}>{item.stock}</Text>
                  <Pressable
                    onPress={() => {
                      setEditData(item);
                    }}
                  >
                    <MaterialIcons
                      name="edit-note"
                      size={Typography.heading2}
                      color={Colors.background}
                    />
                  </Pressable>

                  <Pressable onPress={() => deleteHandler(+item?.id)}>
                    <MaterialIcons
                      name="delete-outline"
                      size={Typography.heading2}
                      color={Colors.background}
                    />
                  </Pressable>
                </View>
              </View>
            );
          }}
        />
      </View>
    </View>
  );
};

export default Create;
