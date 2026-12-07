import { SimulationPanel } from './components/SimulationPanel';
import { Toasts } from './components/Toasts';
import { AppStateProvider, useApp } from './state/AppState';
import { currentScreen } from './state/reducer';
import type { ScreenId } from './state/types';
import { AssistanceScreen } from './screens/AssistanceScreen';
import { BleErrorScreen } from './screens/BleErrorScreen';
import { CameraScreen } from './screens/CameraScreen';
import { EndTripScreen } from './screens/EndTripScreen';
import { LeaveDialog } from './screens/LeaveDialog';
import { NewDamageScreen } from './screens/NewDamageScreen';
import { OfflineModeScreen } from './screens/OfflineModeScreen';
import { PhotoPreviewScreen } from './screens/PhotoPreviewScreen';
import { ProtocolScreen } from './screens/ProtocolScreen';
import { SevereConfirmScreen } from './screens/SevereConfirmScreen';
import { SuccessScreen } from './screens/SuccessScreen';
import { SummaryScreen } from './screens/SummaryScreen';
import { VehicleCheckScreen } from './screens/VehicleCheckScreen';

const screens: Record<ScreenId, () => JSX.Element> = {
  'end-trip': EndTripScreen,
  check: VehicleCheckScreen,
  'new-damage': NewDamageScreen,
  camera: CameraScreen,
  preview: PhotoPreviewScreen,
  summary: SummaryScreen,
  success: SuccessScreen,
  'offline-mode': OfflineModeScreen,
  'ble-error': BleErrorScreen,
  'severe-confirm': SevereConfirmScreen,
  assistance: AssistanceScreen,
  protocol: ProtocolScreen,
};

function Router() {
  const { state } = useApp();
  const id = currentScreen(state);
  const Current = screens[id];
  return (
    <div className="page">
      <a href="#obsah" className="skip-link">
        Preskočiť na obsah
      </a>
      <div className="app-frame">
        <Current key={id} />
        <Toasts />
      </div>
      <SimulationPanel />
      <LeaveDialog />
    </div>
  );
}

export default function App() {
  return (
    <AppStateProvider>
      <Router />
    </AppStateProvider>
  );
}
