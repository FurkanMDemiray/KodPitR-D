import React, { useEffect, useRef, useState } from "react";
import { Keyboard, Platform, StyleSheet, Text, View } from "react-native";
import {
  actions,
  RichEditor,
  RichToolbar,
} from "react-native-pell-rich-editor";
import { SafeAreaView } from "react-native-safe-area-context";

const handleHead = ({ headerName }: { headerName: string }) => (
  <Text>{headerName}</Text>
);

/** RichToolbar satırı — klavye kapalıyken içerik bu yüksekliği aşmasın */

const TempScreen = () => {
  const richText = useRef<RichEditor | null>(null);
  const [keyboardHeight, setKeyboardHeight] = useState(0);

  useEffect(() => {
    const showEvent =
      Platform.OS === "ios" ? "keyboardWillChangeFrame" : "keyboardDidShow";
    const hideEvent =
      Platform.OS === "ios" ? "keyboardWillHide" : "keyboardDidHide";

    const showSub = Keyboard.addListener(showEvent, (event) => {
      const h = event.endCoordinates.height;
      setKeyboardHeight(h > 0 ? h : 0);
    });
    const hideSub = Keyboard.addListener(hideEvent, () => {
      setKeyboardHeight(0);
    });

    return () => {
      showSub.remove();
      hideSub.remove();
    };
  }, []);

  return (
    <SafeAreaView edges={["top"]} style={{ flex: 1 }}>
      <View style={styles.container}>
        <View
          style={[
            styles.editorBlock,
            {
              paddingBottom: keyboardHeight,
            },
          ]}
        >
          <Text>Description:</Text>
          <View style={styles.editorShell}>
            <RichEditor
              ref={richText}
              useContainer={false}
              initialHeight={200}
              style={styles.editorWebView}
              onChange={(descriptionText) => {
                console.log("descriptionText:", descriptionText);
              }}
            />
          </View>
        </View>
        <View style={[styles.toolBarView, { bottom: keyboardHeight }]}>
          <RichToolbar
            editor={richText}
            actions={[
              actions.setBold,
              actions.setItalic,
              actions.setUnderline,
              actions.heading1,
              actions.heading2,
              actions.heading3,
              actions.insertBulletsList,
              actions.insertOrderedList,
              actions.insertLink,
              actions.insertImage,
              actions.insertVideo,
              actions.alignCenter,
              actions.alignLeft,
              actions.alignRight,
              actions.checkboxList,
            ]}
            iconMap={{
              [actions.heading1]: () => handleHead({ headerName: "H1" }),
              [actions.heading2]: () => handleHead({ headerName: "H2" }),
              [actions.heading3]: () => handleHead({ headerName: "H3" }),
            }}
          />
        </View>
      </View>
    </SafeAreaView>
  );
};

export default TempScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },
  editorBlock: {
    flex: 1,
    backgroundColor: "#ffffff",
  },
  editorShell: {
    flex: 1,
    minHeight: 200,
  },
  editorWebView: {
    flex: 1,
    minHeight: 200,
  },
  toolBarView: {
    position: "absolute",
    left: 0,
    right: 0,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: "#ddd",
    backgroundColor: "#f9f9f9",
  },
});
