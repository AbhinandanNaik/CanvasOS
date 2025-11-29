
import { WindowProvider } from './frontend/context/WindowContext';
import { ContextMenuProvider } from './frontend/context/ContextMenuContext';
import { SettingsProvider } from './frontend/context/SettingsContext';
import { Desktop } from './frontend/Desktop';
import { ContextMenu } from './frontend/components/ContextMenu';

function App() {
  return (
    <WindowProvider>
      <SettingsProvider>
        <ContextMenuProvider>
          <Desktop />
          <ContextMenu />
        </ContextMenuProvider>
      </SettingsProvider>
    </WindowProvider>
  );
}

export default App;
