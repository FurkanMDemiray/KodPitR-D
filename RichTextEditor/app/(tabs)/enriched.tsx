import { Feather, MaterialCommunityIcons } from "@expo/vector-icons";
import { useEffect, useRef, useState } from "react";
import {
  Keyboard,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  View,
} from "react-native";
import type {
  EnrichedTextInputInstance,
  OnChangeSelectionEvent,
  OnChangeStateEvent,
} from "react-native-enriched";
import { EnrichedTextInput } from "react-native-enriched";
import { SafeAreaView } from "react-native-safe-area-context";

type ToolbarAction = {
  key: string;
  icon: (color: string) => React.ReactNode;
  onPress: () => void;
  stateKey?: keyof OnChangeStateEvent;
};

export default function EnrichedScreen() {
  const ref = useRef<EnrichedTextInputInstance>(null);

  const [styleState, setStyleState] = useState<OnChangeStateEvent | null>(null);
  const [selection, setSelection] = useState<OnChangeSelectionEvent>({
    start: 0,
    end: 0,
    text: "",
  });
  const [keyboardHeight, setKeyboardHeight] = useState(0);

  useEffect(() => {
    const showEvent =
      Platform.OS === "ios" ? "keyboardWillChangeFrame" : "keyboardDidShow";
    const hideEvent =
      Platform.OS === "ios" ? "keyboardWillHide" : "keyboardDidHide";

    const showSub = Keyboard.addListener(showEvent, (event) => {
      setKeyboardHeight(event.endCoordinates.height - 48);
    });
    const hideSub = Keyboard.addListener(hideEvent, () => {
      setKeyboardHeight(0);
    });

    return () => {
      showSub.remove();
      hideSub.remove();
    };
  }, []);

  const applyLink = () => {
    if (styleState?.link.isBlocking) {
      return;
    }

    const text = selection.text || "Website";
    const url =
      selection.text && selection.text.startsWith("http")
        ? selection.text
        : "https://swmansion.com";

    ref.current?.setLink(selection.start, selection.end, text, url);
  };

  const insertImage = () => {
    ref.current?.setImage(
      "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?w=1200",
      280,
      180,
    );
  };

  const actions: ToolbarAction[] = [
    {
      key: "h1",
      icon: (color) => (
        <MaterialCommunityIcons
          name="format-header-1"
          size={20}
          color={color}
        />
      ),
      onPress: () => ref.current?.toggleH1(),
      stateKey: "h1",
    },
    {
      key: "bold",
      icon: (color) => (
        <MaterialCommunityIcons name="format-bold" size={20} color={color} />
      ),
      onPress: () => ref.current?.toggleBold(),
      stateKey: "bold",
    },
    {
      key: "italic",
      icon: (color) => (
        <MaterialCommunityIcons name="format-italic" size={20} color={color} />
      ),
      onPress: () => ref.current?.toggleItalic(),
      stateKey: "italic",
    },
    {
      key: "underline",
      icon: (color) => (
        <MaterialCommunityIcons
          name="format-underline"
          size={20}
          color={color}
        />
      ),
      onPress: () => ref.current?.toggleUnderline(),
      stateKey: "underline",
    },
    {
      key: "strike",
      icon: (color) => (
        <MaterialCommunityIcons
          name="format-strikethrough-variant"
          size={20}
          color={color}
        />
      ),
      onPress: () => ref.current?.toggleStrikeThrough(),
      stateKey: "strikeThrough",
    },
    {
      key: "mention",
      icon: (color) => (
        <MaterialCommunityIcons name="at" size={20} color={color} />
      ),
      onPress: () => ref.current?.startMention("@"),
      stateKey: "mention",
    },
    {
      key: "inlineCode",
      icon: (color) => (
        <MaterialCommunityIcons name="code-tags" size={20} color={color} />
      ),
      onPress: () => ref.current?.toggleInlineCode(),
      stateKey: "inlineCode",
    },
    {
      key: "blockquote",
      icon: (color) => (
        <MaterialCommunityIcons
          name="format-quote-open"
          size={20}
          color={color}
        />
      ),
      onPress: () => ref.current?.toggleBlockQuote(),
      stateKey: "blockQuote",
    },
    {
      key: "ol",
      icon: (color) => (
        <MaterialCommunityIcons
          name="format-list-numbered"
          size={20}
          color={color}
        />
      ),
      onPress: () => ref.current?.toggleOrderedList(),
      stateKey: "orderedList",
    },
    {
      key: "ul",
      icon: (color) => (
        <MaterialCommunityIcons
          name="format-list-bulleted"
          size={20}
          color={color}
        />
      ),
      onPress: () => ref.current?.toggleUnorderedList(),
      stateKey: "unorderedList",
    },
    {
      key: "link",
      icon: (color) => <Feather name="link" size={18} color={color} />,
      onPress: applyLink,
      stateKey: "link",
    },
    {
      key: "image",
      icon: (color) => <Feather name="image" size={18} color={color} />,
      onPress: insertImage,
      stateKey: "image",
    },
    {
      key: "checkbox",
      icon: (color) => (
        <MaterialCommunityIcons
          name="checkbox-marked-outline"
          size={20}
          color={color}
        />
      ),
      onPress: () => ref.current?.toggleCheckboxList(false),
      stateKey: "checkboxList",
    },
  ];

  return (
    <SafeAreaView edges={["top"]} style={{ flex: 1 }}>
      <View style={styles.container}>
        <EnrichedTextInput
          ref={ref}
          autoFocus
          placeholder="Start typing..."
          mentionIndicators={["@", "#"]}
          onChangeState={(event) => setStyleState(event.nativeEvent)}
          onChangeSelection={(event) => setSelection(event.nativeEvent)}
          style={styles.input}
        />

        <View style={[styles.toolbarWrapper, { bottom: keyboardHeight }]}>
          <ScrollView
            horizontal
            contentContainerStyle={styles.toolbarContent}
            keyboardShouldPersistTaps="always"
            showsHorizontalScrollIndicator={false}
          >
            {actions.map((action) => {
              const status = action.stateKey
                ? styleState?.[action.stateKey]
                : undefined;
              const isActive = Boolean(status?.isActive);
              const isDisabled = Boolean(status?.isBlocking);
              const iconColor = isActive ? "#1a3fb3" : "#1d275b";

              return (
                <Pressable
                  key={action.key}
                  disabled={isDisabled}
                  onPress={action.onPress}
                  style={[
                    styles.button,
                    isActive && styles.buttonActive,
                    isDisabled && styles.buttonDisabled,
                  ]}
                >
                  {action.icon(iconColor)}
                </Pressable>
              );
            })}
          </ScrollView>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f7ff",
  },
  input: {
    flex: 1,
    marginHorizontal: 16,
    marginTop: 16,
    marginBottom: 72,
    padding: 14,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#d7def5",
    backgroundColor: "#d7def5",
    fontSize: 17,
    color: "#1d275b",
  },
  toolbarWrapper: {
    position: "absolute",
    left: 0,
    right: 0,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderTopWidth: 1,
    borderTopColor: "#d7def5",
    backgroundColor: "#ffffff",
  },
  toolbarContent: {
    alignItems: "center",
    gap: 8,
    paddingRight: 16,
  },
  button: {
    minWidth: 38,
    height: 36,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#d5d8e6",
    backgroundColor: "#eef1fb",
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 10,
  },
  buttonActive: {
    borderColor: "#1a3fb3",
    backgroundColor: "#e3ebff",
  },
  buttonDisabled: {
    opacity: 0.4,
  },
});
