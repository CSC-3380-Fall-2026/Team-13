import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Alert,
  Keyboard,
  KeyboardAvoidingView,
  Platform,
} from "react-native";

import { Ionicons } from "@expo/vector-icons";

export default function SubmitBusinessScreen({
  onNavigate,
  onAddBusiness,
  editingBusiness,
  onUpdateBusiness,
}: any) {
  const [name, setName] = useState("");
  const [category, setCategory] = useState("");
  const [description, setDescription] = useState("");
  const [location, setLocation] = useState("");
  const [hours, setHours] = useState("");
  const [products, setProducts] = useState("");

  const isEditing = !!editingBusiness;

  useEffect(() => {
    if (editingBusiness) {
      setName(editingBusiness.name || "");
      setCategory(editingBusiness.category || "");
      setDescription(editingBusiness.description || "");
      setLocation(
        editingBusiness.location ||
          editingBusiness.address ||
          ""
      );
      setHours(editingBusiness.hours || "");
      setProducts(editingBusiness.products || "");
    } else {
      setName("");
      setCategory("");
      setDescription("");
      setLocation("");
      setHours("");
      setProducts("");
    }
  }, [editingBusiness]);

  const handleSubmit = () => {
    if (!name.trim() || !location.trim()) {
      Alert.alert(
        "Validation Error",
        "Business Name and Location are required!"
      );
      return;
    }

    const businessData = {
      id: editingBusiness?.id ?? Date.now(),
      name: name.trim(),
      category: category.trim() || "Local Business",
      description: description.trim(),
      location: location.trim(),
      address: location.trim(),
      hours: hours.trim() || "Hours not listed",
      products: products.trim(),
      rating: editingBusiness?.rating ?? 5.0,
    };

    if (isEditing) {
      if (onUpdateBusiness) {
        onUpdateBusiness(businessData);
      }

      Alert.alert(
        "Success",
        "Business updated successfully!",
        [
          {
            text: "OK",
            onPress: () => {
              onNavigate("search");
            },
          },
        ]
      );
    } else {
      if (onAddBusiness) {
        onAddBusiness(businessData);
      }

      Alert.alert(
        "Success",
        "Business submitted successfully!",
        [
          {
            text: "OK",
            onPress: () => {
              setName("");
              setCategory("");
              setDescription("");
              setLocation("");
              setHours("");
              setProducts("");

              onNavigate("search");
            },
          },
        ]
      );
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.screen}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}
        keyboardDismissMode="on-drag"
        keyboardShouldPersistTaps="handled"
      >
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => onNavigate("search")}
        >
          <Ionicons
            name="arrow-back"
            size={20}
            color="#151515"
          />
          <Text style={styles.backButtonText}>Back</Text>
        </TouchableOpacity>

        <Text style={styles.logo}>POPMAP</Text>

        <Text style={styles.heading}>
          {isEditing ? "Edit Business" : "Add a Business"}
        </Text>

        <Text style={styles.subtitle}>
          {isEditing
            ? "Update your business information."
            : "Help us discover new local favorites."}
        </Text>

        <View style={styles.formContainer}>
          <Text style={styles.label}>Business Name *</Text>
          <TextInput
            style={styles.input}
            value={name}
            onChangeText={setName}
            placeholder="e.g., Pop's Coffee Shop"
            placeholderTextColor="#999"
          />

          <Text style={styles.label}>Category</Text>
          <TextInput
            style={styles.input}
            value={category}
            onChangeText={setCategory}
            placeholder="e.g., Food, Shopping, Services"
            placeholderTextColor="#999"
          />

          <Text style={styles.label}>
            Location / Address *
          </Text>
          <TextInput
            style={styles.input}
            value={location}
            onChangeText={setLocation}
            placeholder="123 Main St, Baton Rouge, LA"
            placeholderTextColor="#999"
          />

          <Text style={styles.label}>Hours</Text>
          <TextInput
            style={styles.input}
            value={hours}
            onChangeText={setHours}
            placeholder="e.g., Mon-Fri 8am-5pm"
            placeholderTextColor="#999"
          />

          <Text style={styles.label}>Description</Text>
          <TextInput
            style={[styles.input, styles.textArea]}
            value={description}
            onChangeText={setDescription}
            placeholder="Tell us about this place..."
            placeholderTextColor="#999"
            multiline={true}
            returnKeyType="done"
            blurOnSubmit={true}
            onSubmitEditing={() => Keyboard.dismiss()}
          />

          <Text style={styles.label}>
            Products / Services
          </Text>
          <TextInput
            style={[styles.input, styles.textArea]}
            value={products}
            onChangeText={setProducts}
            placeholder="Coffee, Pastries, Free Wi-Fi..."
            placeholderTextColor="#999"
            multiline={true}
            returnKeyType="done"
            blurOnSubmit={true}
            onSubmitEditing={() => Keyboard.dismiss()}
          />
        </View>

        <TouchableOpacity
          style={styles.submitButton}
          onPress={handleSubmit}
        >
          <Text style={styles.submitButtonText}>
            {isEditing ? "Save Changes" : "Submit Business"}
          </Text>

          <Ionicons
            name={
              isEditing
                ? "save-outline"
                : "checkmark-circle"
            }
            size={18}
            color="#ffffff"
            style={{ marginLeft: 8 }}
          />
        </TouchableOpacity>

        <View style={styles.bottomSpace} />
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: "#fbf8f3",
  },

  content: {
    paddingTop: 60,
    paddingHorizontal: 20,
  },

  backButton: {
    flexDirection: "row",
    alignItems: "center",
    alignSelf: "flex-start",
    backgroundColor: "#ffffff",
    borderWidth: 1,
    borderColor: "#ece8e2",
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
    marginBottom: 16,
  },

  backButtonText: {
    color: "#151515",
    fontSize: 14,
    fontWeight: "700",
    marginLeft: 6,
  },

  logo: {
    fontSize: 11,
    fontWeight: "800",
    color: "#ff6b21",
    letterSpacing: 2,
    marginBottom: 5,
  },

  heading: {
    fontSize: 28,
    fontWeight: "800",
    color: "#151515",
    lineHeight: 32,
  },

  subtitle: {
    fontSize: 14,
    color: "#777777",
    marginTop: 5,
    marginBottom: 24,
  },

  formContainer: {
    backgroundColor: "white",
    borderRadius: 17,
    padding: 18,
    borderWidth: 1,
    borderColor: "#ece8e2",
    shadowColor: "#000",
    shadowOpacity: 0.03,
    shadowRadius: 8,
    shadowOffset: {
      width: 0,
      height: 3,
    },
    elevation: 2,
  },

  label: {
    fontSize: 13,
    fontWeight: "700",
    color: "#444",
    marginBottom: 6,
    marginTop: 12,
  },

  input: {
    backgroundColor: "#fbf8f3",
    borderWidth: 1,
    borderColor: "#ece8e2",
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 15,
    color: "#222",
  },

  textArea: {
    height: 90,
    textAlignVertical: "top",
    paddingTop: 12,
  },

  submitButton: {
    flexDirection: "row",
    backgroundColor: "#151515",
    paddingVertical: 16,
    borderRadius: 24,
    marginTop: 24,
    justifyContent: "center",
    alignItems: "center",
  },

  submitButtonText: {
    color: "#ffffff",
    fontSize: 15,
    fontWeight: "700",
  },

  bottomSpace: {
    height: 60,
  },
});