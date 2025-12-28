import USERS, { User } from '@/constants/data/users';
import { fontFamilies, getInterFontFamily } from '@/constants/fonts';
import { getItem } from '@/utils/storage';
import { useRouter } from 'expo-router';
import React, { useEffect } from 'react';
import { FlatList, ListRenderItem, Text, TouchableOpacity, View } from 'react-native';

type Props = {}

const Home = (props: Props) => {
  const router = useRouter();

  useEffect(() => {
    getUserData();
  }, []);

  const getUserData = async () => {
    const storedUser = await getItem("USER_DATA");
    if (storedUser) {
      const user = JSON.parse(storedUser);
      console.log("SavedUser====", user);
    }
  };

  const userDetails: ListRenderItem<User> = ({ item }) => {
    return (
      <TouchableOpacity
        onPress={() => router.push({
          pathname: '/screens/ListDetails',
          params: { user: JSON.stringify(item) }
        })}
        style={{ padding: 10, borderBottomWidth: 1, borderColor: '#ccc' }}>
        <Text style={[{ fontSize: 18 }, { fontFamily: getInterFontFamily('semiBold') }]}>Name : {item.name}</Text>
        <Text style={[{ color: 'gray' }, { fontFamily: fontFamilies.InterRegular }]}>Email : {item.email}</Text>
        <Text style={{ color: 'gray' }}>Age : {item.age}</Text>
      </TouchableOpacity>
    )
  };
  return (
    <View style={{ flex: 1, backgroundColor: 'white', padding: 10, paddingTop: 25 }}>
      <FlatList
        data={USERS}
        renderItem={userDetails}
        keyExtractor={(item) => item.id}
      />
    </View>
  )
}

export default Home

