import React, { useState } from "react";
import { View, Text, Button, StyleSheet, TextInput } from "react-native";

export default function HomeScreen({ navigation }) {
  const [weight, setWeight] = useState("");
    const [height, setHeight] = useState("");
      const [age, setAge] = useState("");
        const [activity, setActivity] = useState("");
          const [bmi, setBmi] = useState(null);

            const calculateBMI = () => {
                const h = parseFloat(height) / 100;
                    const w = parseFloat(weight);
                        const result = w / (h * h);
                            setBmi(result.toFixed(2));
                              };

                                return (
                                    <View style={styles.container}>
                                          <Text style={styles.title}>نظام غذائي متوازن</Text>
                                                <TextInput placeholder="الوزن (كجم)" value={weight} onChangeText={setWeight} style={styles.input} keyboardType="numeric" />
                                                      <TextInput placeholder="الطول (سم)" value={height} onChangeText={setHeight} style={styles.input} keyboardType="numeric" />
                                                            <TextInput placeholder="العمر" value={age} onChangeText={setAge} style={styles.input} keyboardType="numeric" />
                                                                  <TextInput placeholder="مستوى النشاط اليومي" value={activity} onChangeText={setActivity} style={styles.input} />
                                                                        <Button title="احسب مؤشر كتلة الجسم (BMI)" onPress={calculateBMI} />
                                                                              {bmi && <Text style={styles.result}>BMI: {bmi}</Text>}
                                                                                    <Button title="الملف الشخصي" onPress={() => navigation.navigate("Profile")} />
                                                                                        </View>
                                                                                          );
                                                                                          }

                                                                                          const styles = StyleSheet.create({
                                                                                            container: { flex: 1, padding: 20, justifyContent: "center" },
                                                                                              title: { fontSize: 22, fontWeight: "bold", textAlign: "center", marginBottom: 20 },
                                                                                                input: { borderWidth: 1, borderRadius: 8, marginVertical: 8, padding: 10 },
                                                                                                  result: { fontSize: 18, textAlign: "center", marginVertical: 10 }
                                                                                                  });
                                                                                                  