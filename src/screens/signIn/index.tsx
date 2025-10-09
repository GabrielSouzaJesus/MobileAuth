import { useNavigation } from "@react-navigation/native";
import { View, Text, TextInput, Button, StyleSheet } from "react-native";
import { NavigationProp } from "../../types/navigation";

const SignInPage = () => {
  const navigation = useNavigation<NavigationProp>();

  return (
   <View style={styles.container}>
        <Text>Login</Text>
        <TextInput 
          placeholder="Username" 
        />
        <TextInput 
          placeholder="Password" 
          secureTextEntry 
        />
        <View>
          <Button title="Entrar" onPress={() => navigation.navigate("Dashboard")} />
        </View>
        <View>
          <Button title="Ir para Cadastro" onPress={() => navigation.navigate("RegisterUser")} />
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
  },
});

export default SignInPage;