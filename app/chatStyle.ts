import { Color } from "@/components/utils";
import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  content: {
    flex: 1,
  },
  container: {
    flex: 1,
    backgroundColor: Color.backgroundColor,
  },
  chatList: {
    flex: 1,
    paddingHorizontal: 8,
    borderColor: "red",
    borderWidth: 1,
    overflow: "hidden",
  },
  inputBox: {
    backgroundColor: Color.userInputBubble,
    padding: 12,
    borderRadius: 15,
    marginTop: 3,
    flexDirection: "row",
    alignItems: "flex-end",
  },
  input: {
    flex: 1,
    textAlignVertical: "top",
    fontSize: 14,
    paddingTop: -19,
    maxHeight: 90,
    color: Color.primaryText,
    minHeight: 60,
    lineHeight: 18,
  },
  bubbleBg: {
    backgroundColor: Color.userInputBubble,
    padding: 15,
    borderRadius: 30,
  },
  bubbleTxt: {
    color: Color.primaryText,
    fontSize: 13,
    fontWeight: "400",
    lineHeight: 18,
  },
  bubbleStamp: {
    color: Color.primaryAccent,
    fontSize: 11,
    fontWeight: "800",
  },
});
