import { Image } from "expo-image";
import { StatusBar } from "expo-status-bar";
import { useRef, useState } from "react";
import {
  FlatList,
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import {
  SafeAreaProvider,
  SafeAreaView,
  useSafeAreaInsets,
} from "react-native-safe-area-context";
import AddIcon from "./../assets/images/container.svg";
import SendIcon from "./../assets/images/sendIcon.svg";

export default function HomeScreen() {
  const inset = useSafeAreaInsets();
  const ios = Platform.OS == "ios";

  const [message, setMessage] = useState("");
  const [chats, setChats] = useState([
    {
      id: 1,
      type: "sender",
      message: "Hello Dear vfewd",
      timeStamp: "12:30 am",
    },
    {
      id: 2,
      type: "receiver",
      message: "Am good, /n How are you doing as well?",
      timeStamp: "12:32 am",
    },
  ]);
  const flatListRef = useRef(null);

  const ChatBubble = ({ item }: any) => {
    return (
      <View
        style={{
          alignSelf: item?.type == "sender" ? "flex-end" : "flex-start",
          maxWidth: "70%",
          marginBottom: 15,
        }}
      >
        <View style={styles.bubbleBg}>
          <Text style={styles.bubbleTxt}>{item?.message}</Text>
        </View>
        <Text
          style={[
            styles.bubbleStamp,
            item?.type == "sender" && { textAlign: "right" },
          ]}
        >
          {item?.timeStamp}
        </Text>
      </View>
    );
  };

  const addChat = (msg: string) => {
    if (msg.trim() !== "") {
      setChats((chats) => [
        ...chats,
        {
          id: chats.length + 1,
          type: "sender",
          message: msg,
          timeStamp: "12:32 am",
        },
      ]);
      setMessage("");
      flatListRef.current?.scrollToEnd({ animated: true });
    }
  };

  return (
    <SafeAreaProvider>
      <SafeAreaView style={{ flex: 1 }}>
        <KeyboardAvoidingView
          behavior={ios ? "padding" : "height"}
          style={{ flex: 1 }}
        >
          <View style={styles.container}>
            <StatusBar
              backgroundColor="red"
              hidden={false}
              translucent={true}
            />

            <View style={styles.chatList}>
              <FlatList
                ref={flatListRef}
                data={chats}
                renderItem={({ item }) => (
                  <ChatBubble item={item} key={item.id} />
                )}
                contentContainerStyle={{ borderColor: "white", borderWidth: 1 }}
              />
            </View>

            <View style={styles.inputBox}>
              <Image source={AddIcon} style={{ width: 55, height: 60 }} />

              <TextInput
                placeholder="Describe what you want to create..."
                placeholderTextColor={dd.borderColor}
                style={styles.input}
                multiline={true}
                value={message}
                onChangeText={(txt) => setMessage(txt)}
              />

              <TouchableOpacity
                // style={{ borderColor: "red", borderWidth: 1 }}
                onPress={() => addChat(message)}
              >
                <Image source={SendIcon} style={{ width: 35, height: 35 }} />
              </TouchableOpacity>
            </View>
          </View>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const dd = {
  backgroundColor: "#000000",
  primaryText: "#ffffff",
  userInputBubble: "#292929",
  primaryAccent: "#6366F1",
  borderColor: "#4F4F4F",
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: dd.backgroundColor,
  },
  chatList: {
    flex: 1,
    paddingHorizontal: 8,
    borderColor: "red",
    borderWidth: 1,
    overflow: "hidden",
  },
  inputBox: {
    backgroundColor: dd.userInputBubble,
    padding: 12,
    borderRadius: 15,
    marginTop: 3,
    marginBottom: 5,
    flexDirection: "row",
    alignItems: "flex-end",
  },
  input: {
    flex: 1,
    textAlignVertical: "top",
    fontSize: 14,
    paddingTop: -19,
    maxHeight: 90,
    color: dd.primaryText,
    minHeight: 60,
    lineHeight: 18,
  },
  bubbleBg: {
    backgroundColor: dd.userInputBubble,
    padding: 15,
    borderRadius: 30,
  },
  bubbleTxt: {
    color: dd.primaryText,
    fontSize: 13,
    fontWeight: "400",
    lineHeight: 18,
  },
  bubbleStamp: {
    color: dd.primaryAccent,
    fontSize: 11,
    fontWeight: "800",
  },
});
