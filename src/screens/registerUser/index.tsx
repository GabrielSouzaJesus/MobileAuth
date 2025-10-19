import React, { useState, useEffect } from "react";
import { useNavigation, useRoute, RouteProp } from "@react-navigation/native";
import { 
  View, 
  Text, 
  TextInput, 
  TouchableOpacity, 
  StyleSheet, 
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView
} from "react-native";
import { NavigationProp, RootStackParamList } from "../../types/navigation";
import { User } from "../../types/user";
import { AuthService } from "../../services/authService";

type RegisterUserRouteProp = RouteProp<RootStackParamList, 'RegisterUser'>;

const RegisterUser = () => {
  const navigation = useNavigation<NavigationProp>();
  const route = useRoute<RegisterUserRouteProp>();
  const userToEdit = route.params?.user;

  const [name, setName] = useState("");
  const [login, setLogin] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const isEditing = !!userToEdit;

  useEffect(() => {
    if (userToEdit) {
      setName(userToEdit.name);
      setLogin(userToEdit.login);
      setPassword("");
      setConfirmPassword("");
    }
  }, [userToEdit]);

  const handleSave = async () => {
    if (!name.trim() || !login.trim()) {
      Alert.alert("Erro", "Por favor, preencha todos os campos obrigatórios");
      return;
    }

    if (!isEditing && (!password.trim() || !confirmPassword.trim())) {
      Alert.alert("Erro", "Por favor, preencha a senha e confirmação");
      return;
    }

    if (password !== confirmPassword) {
      Alert.alert("Erro", "As senhas não coincidem");
      return;
    }

    if (password.trim().length < 4) {
      Alert.alert("Erro", "A senha deve ter pelo menos 4 caracteres");
      return;
    }

    setLoading(true);
    try {
      if (isEditing) {
        await AuthService.updateUser(userToEdit.id, {
          name: name.trim(),
          login: login.trim(),
          password: password.trim() || undefined,
          confirmPassword: confirmPassword.trim() || undefined,
        });
        Alert.alert("Sucesso", "Usuário atualizado com sucesso");
      } else {
        await AuthService.createUser({
          name: name.trim(),
          login: login.trim(),
          password: password.trim(),
          confirmPassword: confirmPassword.trim(),
        });
        Alert.alert("Sucesso", "Usuário criado com sucesso");
      }
      
      navigation.goBack();
    } catch (error: any) {
      Alert.alert("Erro", error.message || "Erro ao salvar usuário");
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView 
      style={styles.container} 
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <ScrollView contentContainerStyle={styles.scrollContainer}>
        <View style={styles.header}>
          <TouchableOpacity 
            style={styles.backButton}
            onPress={() => navigation.goBack()}
          >
            <Text style={styles.backButtonText}>←</Text>
          </TouchableOpacity>
          <Text style={styles.title}>
            {isEditing ? "Editar Usuário" : "Novo Usuário"}
          </Text>
        </View>

        <View style={styles.form}>
          <View style={styles.inputContainer}>
            <Text style={styles.label}>Nome</Text>
            <TextInput 
              style={styles.input}
              placeholder="Nome completo" 
              placeholderTextColor="#999"
              value={name}
              onChangeText={setName}
            />
          </View>

          <View style={styles.inputContainer}>
            <Text style={styles.label}>Login</Text>
            <TextInput 
              style={styles.input}
              placeholder="Nome de usuário" 
              placeholderTextColor="#999"
              value={login}
              onChangeText={setLogin}
              autoCapitalize="none"
            />
          </View>

          <View style={styles.inputContainer}>
            <Text style={styles.label}>Senha</Text>
            <TextInput 
              style={styles.input}
              placeholder={isEditing ? "Nova senha (opcional)" : "Senha"} 
              placeholderTextColor="#999"
              secureTextEntry 
              value={password}
              onChangeText={setPassword}
            />
          </View>

          <View style={styles.inputContainer}>
            <Text style={styles.label}>Confirmar Senha</Text>
            <TextInput 
              style={styles.input}
              placeholder="Confirme a senha" 
              placeholderTextColor="#999"
              secureTextEntry 
              value={confirmPassword}
              onChangeText={setConfirmPassword}
            />
          </View>

          <TouchableOpacity 
            style={[styles.button, loading && styles.buttonDisabled]} 
            onPress={handleSave}
            disabled={loading}
          >
            <Text style={styles.buttonText}>
              {loading ? "Salvando..." : "Salvar"}
            </Text>
            <Text style={styles.buttonIcon}>💾</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#2C2C2C',
  },
  scrollContainer: {
    flexGrow: 1,
    padding: 20,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 30,
    paddingTop: 40,
  },
  backButton: {
    marginRight: 15,
    padding: 8,
  },
  backButtonText: {
    fontSize: 20,
    color: '#007AFF',
    fontWeight: 'bold',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  form: {
    flex: 1,
  },
  inputContainer: {
    marginBottom: 20,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FFFFFF',
    marginBottom: 8,
  },
  input: {
    backgroundColor: '#3C3C3C',
    borderRadius: 8,
    padding: 16,
    fontSize: 16,
    color: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#4C4C4C',
  },
  button: {
    backgroundColor: '#007AFF',
    borderRadius: 8,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 30,
  },
  buttonDisabled: {
    backgroundColor: '#555',
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
    marginRight: 8,
  },
  buttonIcon: {
    fontSize: 16,
  },
});

export default RegisterUser;