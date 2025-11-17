import React, { useState } from "react";
import { View, Text, Button, StyleSheet } from "react-native";

// Import các app con
import InputDisplay from "./TH/bai1";
import ClickCounter from "./TH/bai2";
import WeatherApp from "./TH/bai3";
import TodoApp from "./TH/bai4";

export default function App() {
  const [screen, setScreen] = useState(null);

  // Render các app con và truyền nút quay lại
  const goBack = () => setScreen(null);

  if (screen === "input")
    return <InputDisplay goBack={goBack} />;
  if (screen === "click")
    return <ClickCounter goBack={goBack} />;
  if (screen === "weather")
    return <WeatherApp goBack={goBack} />;
  if (screen === "todo")
    return <TodoApp goBack={goBack} />;

  // Menu chính
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Chọn App:</Text>
      <Button title="Hiển thị nội dung nhập" onPress={() => setScreen("input")} />
      <Button title="Đếm số lần nhấn" onPress={() => setScreen("click")} />
      <Button title="Thời tiết" onPress={() => setScreen("weather")} />
      <Button title="To-do" onPress={() => setScreen("todo")} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    padding: 20,
  },
  title: {
    fontSize: 22,
    marginBottom: 20,
    textAlign: "center",
  },
});
