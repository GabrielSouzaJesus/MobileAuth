import { useNavigation } from "@react-navigation/native";
import { View, Text, TextInput, Button, StyleSheet } from "react-native";
import { NavigationProp } from "../../types/navigation";

const RegisterUser = () => {
  const navigation = useNavigation<NavigationProp>();

  return (
   <View style={styles.container}>
        <Text>Cadastre-se</Text>
        <TextInput 
          placeholder="Username" 
        />
        <TextInput 
          placeholder="Password" 
          secureTextEntry 
        />
        <View>
          <Button title="Cadastrar" onPress={() => navigation.navigate("SignIn")} />
        </View>
   </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    justifyContent: 'center',
    backgroundColor: '#fff',
  }
});

export default RegisterUser;