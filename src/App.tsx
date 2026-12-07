import { PrototypeProvider, usePrototype } from "./components/PrototypeContext";
import { Simulator } from "./components/Simulator";
import {
  BluetoothFailureScreen,
  CameraScreen,
  CertificateScreen,
  DamageScreen,
  DisabledCarScreen,
  EndTripScreen,
  InspectionScreen,
  PhotoPreviewScreen,
  ProtocolScreen,
  SevereConfirmScreen,
  SuccessScreen,
  SummaryScreen,
  SyncDoneScreen,
} from "./components/Screens";

function CurrentScreen() {
  const { state } = usePrototype();
  const screens = {
    end: <EndTripScreen />,
    inspection: <InspectionScreen />,
    damage: <DamageScreen />,
    camera: <CameraScreen />,
    preview: <PhotoPreviewScreen />,
    summary: <SummaryScreen />,
    success: <SuccessScreen />,
    severe: <SevereConfirmScreen />,
    disabled: <DisabledCarScreen />,
    bluetoothFailure: <BluetoothFailureScreen />,
    certificate: <CertificateScreen />,
    syncDone: <SyncDoneScreen />,
    protocol: <ProtocolScreen />,
  };

  return (
    <div className="app-layout">
      <main className="phone-shell">{screens[state.screen]}</main>
      <Simulator />
      <div className="sr-only" aria-live="polite" aria-atomic="true">
        {state.toast}
      </div>
    </div>
  );
}

export default function App() {
  return (
    <PrototypeProvider>
      <CurrentScreen />
    </PrototypeProvider>
  );
}
