import AsyncStorage from "@react-native-async-storage/async-storage";

export const setItem = async (value: any) => {
  try {
    await AsyncStorage.setItem("chats", JSON.stringify(value));
    console.log("saved okay!");
  } catch (error) {
    console.error("Error setting item:", error);
  }
};

export const getItem = async () => {
  try {
    const value = await AsyncStorage.getItem("chats");
    return value != null ? JSON.parse(value) : null;
  } catch (error) {
    console.error("Error getting item:", error);
    return null;
  }
};

export const Color = {
  backgroundColor: "#000000",
  primaryText: "#ffffff",
  userInputBubble: "#292929",
  primaryAccent: "#6366F1",
  borderColor: "#4F4F4F",
};

export const getTime = () => {
  const currentTime = new Date();

  const days = ["Sun", "Mon", "Tue", "Wed", "Thur", "Fri", "Sat"];

  const day = days[currentTime.getDay()];
  let hours = currentTime.getHours();
  const minutes = currentTime.getMinutes().toString().padStart(2, "0");
  const ampm = hours >= 12 ? "PM" : "AM";

  hours = hours % 12 || 12; // Convert 24h → 12h format

  return `${day}, ${hours}:${minutes} ${ampm}`;
};
