import { Color, getItem, getTime, setItem } from "@/components/utils";
import { Image } from "expo-image";
import { useEffect, useRef, useState } from "react";
import {
    FlatList,
    Text,
    TextInput,
    TouchableOpacity,
    View
} from "react-native";
import { KeyboardAvoidingView } from "react-native-keyboard-controller";
import AddIcon from "./../assets/images/container.svg";
import SendIcon from "./../assets/images/sendIcon.svg";
import { styles } from "./chatStyle";

export default function HomeScreen() {
  const [message, setMessage] = useState("");
  const [chats, setChats] = useState([
    {
      id: 1,
      type: "receiver",
      message: "Hello",
      timeStamp: "12:30 am",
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
      let arrChat = [
        ...chats,
        {
          id: chats.length + 1,
          type: "sender",
          message: msg.trim(),
          timeStamp: getTime(),
        },
      ];

      setChats(arrChat);
      setItem(arrChat);

      setMessage("");
    }
  };

  useEffect(() => {
    if (flatListRef.current && chats.length > 0) {
      flatListRef.current.scrollToEnd({ animated: true });
    }
  }, [chats]);

  useEffect(() => {
    chatData();
  }, []);

  const chatData = async () => {
    let dd = await getItem();
    if (dd) {
      setChats(dd);
    }
  };

  return (
    <KeyboardAvoidingView
      behavior={"height"}
      keyboardVerticalOffset={40}
      style={styles.content}
    >
      <View style={styles.container}>
        <View style={{ flex: 1 }}>
          <FlatList
            ref={flatListRef}
            data={chats}
            renderItem={({ item }) => <ChatBubble item={item} key={item.id} />}
            contentContainerStyle={{
              paddingHorizontal: 5,
              paddingTop: 5,
            }}
          />
        </View>

        <View style={styles.inputBox}>
          <Image source={AddIcon} style={{ width: 55, height: 60 }} />

          <TextInput
            placeholder="Describe what you want to create..."
            placeholderTextColor={Color.borderColor}
            style={styles.input}
            multiline={true}
            value={message}
            onChangeText={(txt) => setMessage(txt)}
          />

          <TouchableOpacity onPress={() => addChat(message)}>
            <Image source={SendIcon} style={{ width: 35, height: 35 }} />
          </TouchableOpacity>
        </View>
      </View>
    </KeyboardAvoidingView>
  );
}
