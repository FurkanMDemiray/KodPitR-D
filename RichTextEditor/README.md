# 📝 Rich Text Editor Report

This repository focuses on investigating and implementing modern Rich Text Editor solutions for React Native. The research evaluates two actively maintained libraries, comparing their architecture, performance, and customization capabilities.

---

## 🔍 Evaluated Libraries

| Library | Architecture | Maintenance | Customization |
| :--- | :--- | :--- | :--- |
| [**react-native-enriched**](https://github.com/software-mansion/react-native-enriched) | **Native (No WebView)** | Active | High / Easy |
| [**react-native-rich-text-editor**](https://github.com/wxik/react-native-rich-editor) | **WebView-based** | Active | Medium |

### 🛠 Comparison Highlights

* **react-native-enriched**: 
    * **Performance:** Higher performance as it avoids WebView overhead.
    * **Developer Experience:** While both libraries offer extensive customization options, my hands-on testing suggests that react-native-enriched provides a more straightforward customization workflow and a broader range of out-of-the-box options.
    * **Features:** Provides a more "native" feel for text manipulation.
* **react-native-rich-text-editor**: 
    * **Reliability:** A robust, standard choice for web-based text editing.
    * *Note:* Both libraries support adding **custom features** and meet all core editing requirements.

---

## 📂 Project Structure

This project provides working examples for both libraries to help you choose the best fit for your needs:

* 📄 **`index.tsx`**: Implementation example for `react-native-rich-text-editor`.
* 📄 **`enriched.tsx`**: Implementation example for `react-native-enriched`.

---

## ⚠️ Environment & Compatibility

> [!IMPORTANT]
> Both libraries are designed for **Development Environments**. 
> They do **not** support **Expo Go**. You must use a **Development Build** or a **Bare Workflow** to run these examples.

---

## 📺 Implementation Previews

| react-native-enriched | react-native-rich-text-editor |
| :---: | :---: |
| <video src="https://github.com/user-attachments/assets/3d6e1e66-922a-4ead-a7b8-56f15b74f766" controls></video>  | <video src="https://github.com/user-attachments/assets/7bbc0cfa-9747-4b6f-8116-3612745dd89f" controls></video> |

---
