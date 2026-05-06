import { NativeTabs } from "expo-router/build/native-tabs";

export default function RootLayout() {
  return (
    <NativeTabs>
      <NativeTabs.Trigger name="index">
        <NativeTabs.Trigger.Label>Avia Country Picker</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon sf="phone" />
      </NativeTabs.Trigger>
      <NativeTabs.Trigger name="phone">
        <NativeTabs.Trigger.Label>Phone Input</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon sf="phone.and.waveform" />
      </NativeTabs.Trigger>
      <NativeTabs.Trigger name="customPicker">
        <NativeTabs.Trigger.Label>Custom Picker</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon sf="phone.down.waves.left.and.right" />
      </NativeTabs.Trigger>
    </NativeTabs>
  );
}
