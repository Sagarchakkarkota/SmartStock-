import React, { useEffect, useState } from 'react';
import { Pressable, Text, View } from 'react-native';
import { Colors } from '../../theme/colors';
import AllItems from './components/AllItems';
import Create from './components/Create';
import { HomeScreenStyles } from './HomeScreen.styles';
import useHomeScreen from './hooks/useHomeScreen';
import { IItemSChema } from './HomeScreen.types';
import { types } from './HomeScreen.constants';

const HomeScreen = () => {
  const {
    states: { editData, setEditData, data, selectedButton, setSelectedButton },
    services: { getData, addEditHandler, deleteHandler },
  } = useHomeScreen();
  const lowStockData = data?.filter((item: IItemSChema) => item?.stock < 20);
  useEffect(() => {
    getData();
  }, []);

  return (
    <View style={HomeScreenStyles.container}>
      <Text style={HomeScreenStyles.headingText}>Dashboard</Text>
      <View style={HomeScreenStyles.buttonsContainer}>
        {types?.map(item => {
          const isSelected = item?.name === selectedButton;
          const backgroundColor = isSelected
            ? Colors.primary
            : Colors.background;
          const textColor = isSelected ? Colors.background : Colors.primary;
          return (
            <Pressable
              accessibilityRole="button"
              key={item?.id}
              style={[
                HomeScreenStyles.pressable,
                {
                  backgroundColor: backgroundColor,
                },
              ]}
              onPress={() => {
                setSelectedButton(item?.name);
              }}
            >
              <Text
                style={[
                  HomeScreenStyles.pressabletext,
                  {
                    color: textColor,
                  },
                ]}
              >
                {item?.name}
              </Text>
            </Pressable>
          );
        })}
      </View>
      <View style={HomeScreenStyles.childContainer}>
        {selectedButton === 'All Items' && <AllItems data={data} />}
        {selectedButton === 'Low Stock' && <AllItems data={lowStockData} />}
        {selectedButton === 'Create' && (
          <Create
            data={data}
            submitHandler={addEditHandler}
            deleteHandler={deleteHandler}
            editData={editData}
            setEditData={setEditData}
          />
        )}
      </View>
    </View>
  );
};

export default HomeScreen;
