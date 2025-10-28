import React, { useState } from "react";
import { View, Text, TextInput, Button, StyleSheet } from "react-native";
import { getAuth, signInWithEmailAndPassword, createUserWithEmailAndPassword } from "firebase/auth";
import { auth } from "../services/firebase";

export default function AuthScreen({ navigation }) {
  const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

      const handleLogin = async () => {
          try {
                await signInWithEmailAndPassword(auth, email, password);
                      navigation.replace("Home");
                          } catch (error) {
                                console.log(error.message);
                                    }
                                      };

                                        const handleRegister = async () => {
                                            try {
                                                  await createUserWithEmailAndPassword(auth, email, password);
                                                        navigation.replace("Home");
                                                            } catch (error) {
                                                                  console.log(error.message);
                                                                      }
                                                                        };

                                                                          return (
                                                                              <View style={styles.container}>
                                                                                    <Text style={styles.title}>WeightMate</Text>
                                                                                          <TextInput
                                                                                                  placeholder="Email"
                                                                                                          value={email}
                                                                                                                  onChangeText={setEmail}
                                                                                                                          style={styles.input}
                                                                                                                                />
                                                                                                                                      <TextInput
                                                                                                                                              placeholder="Password"
                                                                                                                                                      value={password}
                                                                                                                                                              onChangeText={setPassword}
                                                                                                                                                                      secureTextEntry
                                                                                                                                                                              style={styles.input}
                                                                                                                                                                                    />
                                                                                                                                                                                          <Button title="Login" onPress={handleLogin} />
                                                                                                                                                                                                <Button title="Register" onPress={handleRegister} color="green" />
                                                                                                                                                                                                    </View>
                                                                                                                                                                                                      );
                                                                                                                                                                                                      }

                                                                                                                                                                                                      const styles = StyleSheet.create({
                                                                                                                                                                                                        container: { flex: 1, justifyContent: "center", alignItems: "center", padding: 20 },
                                                                                                                                                                                                          title: { fontSize: 28, fontWeight: "bold", marginBottom: 20 },
                                                                                                                                                                                                            input: { borderWidth: 1, width: "100%", marginVertical: 10, padding: 10, borderRadius: 5 }
                                                                                                                                                                                                            });
                                                                                                                                                                                                            