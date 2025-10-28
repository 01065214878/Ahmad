import React from "react";
import { View, Text, StyleSheet } from "react-native";

export default function ProfileScreen() {
  return (
      <View style={styles.container}>
            <Text style={styles.title}>نصائح يومية:</Text>
                  <Text>💧 اشرب من 8 إلى 10 أكواب ماء يوميًا.</Text>
                        <Text>🚫 ابتعد عن السكريات والدهون المشبعة.</Text>
                              <Text>🏃 مارس التمارين المنزلية البسيطة بدون معدات.</Text>
                                    <Text>💪 قاوم الكسل بالتدرج في التمارين.</Text>
                                        </View>
                                          );
                                          }

                                          const styles = StyleSheet.create({
                                            container: { flex: 1, padding: 20 },
                                              title: { fontSize: 22, fontWeight: "bold", marginBottom: 10 }
                                              });
                                              