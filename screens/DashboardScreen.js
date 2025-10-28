import React, { useEffect, useState } from "react";
import { View, Text, TouchableOpacity, TextInput, FlatList, StyleSheet } from "react-native";
import axios from "axios";

const BACKEND_URL = "http://10.164.196.36:5000";

export default function DashboardScreen({ navigation }) {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [desc, setDesc] = useState("");
  const [profile, setProfile] = useState("");

  const token = global.token;

  const fetchProfile = async () => {
    try {
      const res = await axios.get(`${BACKEND_URL}/api/profile`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setProfile(res.data.username);
    } catch (err) {
      setProfile("");
    }
  };

  const fetchTasks = async () => {
    try {
      const res = await axios.get(`${BACKEND_URL}/api/tasks`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setTasks(res.data);
    } catch (err) {
      setTasks([]);
    }
  };

  const createTask = async () => {
    if (!title) return;
    try {
      await axios.post(`${BACKEND_URL}/api/tasks`, { title, description: desc }, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setTitle("");
      setDesc("");
      fetchTasks();
    } catch (err) {}
  };

  const deleteTask = async (id) => {
    try {
      await axios.delete(`${BACKEND_URL}/api/tasks/${id}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      fetchTasks();
    } catch (err) {}
  };

  useEffect(() => {
    fetchProfile();
    fetchTasks();
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>My Dashboard</Text>
      <Text style={styles.profile}>Welcome, <Text style={{ fontWeight: "700", color: "#22223b" }}>{profile}</Text></Text>
      <View style={styles.card}>
        <Text style={styles.subheading}>Add Task</Text>
        <TextInput
          value={title}
          onChangeText={setTitle}
          placeholder="Title"
          style={styles.input}
          placeholderTextColor="#888"
        />
        <TextInput
          value={desc}
          onChangeText={setDesc}
          placeholder="Description"
          style={styles.input}
          placeholderTextColor="#888"
        />
        <TouchableOpacity style={styles.button} onPress={createTask}>
          <Text style={styles.buttonText}>Add</Text>
        </TouchableOpacity>
      </View>
      <Text style={styles.subheading}>My Tasks</Text>
      <FlatList
        data={tasks}
        keyExtractor={item => item._id}
        ListEmptyComponent={<Text style={{ textAlign: "center", color: "#999", marginTop: 20 }}>No tasks found</Text>}
        contentContainerStyle={{marginTop: 10, paddingBottom: 40}}
        renderItem={({ item }) => (
          <View style={styles.taskItem}>
            <View style={{ flex: 1 }}>
              <Text style={styles.taskTitle}>{item.title}</Text>
              <Text style={styles.taskDesc}>{item.description}</Text>
            </View>
            <TouchableOpacity style={styles.delBtn} onPress={() => deleteTask(item._id)}>
              <Text style={{ color: "#fff", fontWeight: "bold" }}>Delete</Text>
            </TouchableOpacity>
          </View>
        )}
      />
      <TouchableOpacity style={styles.logoutBtn} onPress={() => {
        global.token = null;
        navigation.replace("Login");
      }}>
        <Text style={{ color: "#fff", fontWeight: "bold", fontSize: 16 }}>Logout</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 22, backgroundColor: "#f6f5f2" },
  heading: { fontSize: 26, fontWeight: "800", color: "#22223b", marginBottom: 10, textAlign: "center", fontFamily: "serif" },
  profile: { fontSize: 16, marginVertical: 10, alignSelf: "center", color: "#22223b" },
  subheading: { fontSize: 18, marginTop: 20, fontWeight: "700", color: "#4a4e69" },
  card: {
    backgroundColor: "#fff",
    borderRadius: 16,
    padding: 20,
    marginVertical: 14,
    shadowColor: "#22223b",
    shadowOpacity: 0.15,
    shadowOffset: { width: 0, height: 3 },
    elevation: 3,
  },
  input: {
    height: 46,
    borderWidth: 1,
    borderColor: "#e0e0e0",
    backgroundColor: "#f8f8f8",
    borderRadius: 10,
    paddingHorizontal: 15,
    marginVertical: 8,
    fontSize: 16,
  },
  button: {
    backgroundColor: "#22223b",
    paddingVertical: 11,
    borderRadius: 10,
    marginTop: 8,
  },
  buttonText: { color: "#f6f5f2", textAlign: "center", fontSize: 16, fontWeight: "bold" },
  taskItem: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    padding: 16,
    borderRadius: 10,
    marginVertical: 6,
    shadowColor: "#22223b",
    shadowOpacity: 0.07,
    shadowOffset: { width: 0, height: 2 },
    elevation: 1,
  },
  taskTitle: { fontSize: 16, fontWeight: "700", color: "#22223b" },
  taskDesc: { fontSize: 13, color: "#4a4e69", marginTop: 2 },
  delBtn: {
    marginLeft: 10,
    backgroundColor: "#cd2a2a",
    paddingHorizontal: 15,
    paddingVertical: 7,
    borderRadius: 7,
    alignSelf: "flex-start"
  },
  logoutBtn: {
    backgroundColor: "#22223b",
    paddingVertical: 13,
    borderRadius: 13,
    marginTop: 20,
    marginBottom: 8,
    alignSelf: "center",
    width: "60%"
  }
});
