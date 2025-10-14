import AsyncStorage from '@react-native-async-storage/async-storage';
import { useState } from 'react';
import Toast from 'react-native-toast-message';
import { IItemSChema } from '../HomeScreen.types';

const useHomeScreen = () => {
  const [selectedButton, setSelectedButton] = useState('All Items');
  const [data, setData] = useState([]);
  const [editData, setEditData] = useState<IItemSChema | null>(null);
  const getData = async () => {
    try {
      const res = await AsyncStorage.getItem('mdata');
      const pasedData = res ? JSON.parse(res) : [];
      setData(pasedData);
    } catch (e) {
      console.log(e);
    }
  };
  const storeData = async (data: any) => {
    try {
      await AsyncStorage.setItem('mdata', JSON.stringify(data));
      // getData();
      setData(data);
    } catch (e) {
      // saving error
    }
  };

  const addEditHandler = (dataObj: IItemSChema) => {
    if (editData) {
      const editedData = data?.map((item: IItemSChema) => {
        if (item.id === editData.id) {
          item.name = dataObj?.name;
          item.stock = dataObj?.stock;
        }

        return item;
      });
      storeData(editedData);
      setEditData(null);
      Toast.show({
        type: 'success',
        text1: 'Product updated successfully',
        position: 'top',
        visibilityTime: 2000,
      });
      return;
    }

    const newData = [...data, dataObj];
    storeData(newData);
    Toast.show({
      type: 'success',
      text1: 'Product added successfully',
      position: 'top',
      visibilityTime: 2000,
    });
    return;
  };
  const deleteHandler = (id: number) => {
    const filteredData = data?.filter((item: IItemSChema) => {
      return item?.id !== id;
    });
    storeData(filteredData);
    Toast.show({
      type: 'success',
      text1: 'Product Deleted successfully',
      position: 'top',
      visibilityTime: 2000,
    });
  };
  return {
    states: { editData, setEditData, data, selectedButton, setSelectedButton },
    services: { getData, addEditHandler, deleteHandler },
  };
};

export default useHomeScreen;
