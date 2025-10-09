import { useNavigation } from "@react-navigation/native";
import { View, Text, TextInput, Button, StyleSheet } from "react-native";
import { NavigationProp } from "../../types/navigation";

const Dashboard = () => {

  const navigation = useNavigation<NavigationProp>();
  return (
   <View style={styles.container}>
        <Text>Dashboard</Text>
        <TextInput 
          placeholder="Search" 
        />
        <View>
          <Button title="Sair" onPress={() => navigation.navigate("SignIn")} />
        </View>
        <View>
          <Button title="Cadastrar novo usuário" onPress={() => navigation.navigate("RegisterUser")} />
        </View>
   </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#fff',
  },
});

export default Dashboard;