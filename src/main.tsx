import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { System } from './backend/System';
import { SystemProvider } from './frontend/context/SystemContext';
import { ErrorBoundary } from './frontend/components/ErrorBoundary';

const system = new System();

// Verification: Log VFS state
console.log('VFS Root:', system.fileSystemService.listDirectory('/'));
console.log('VFS Desktop:', system.fileSystemService.listDirectory('/Desktop'));
const testFile = system.fileSystemService.writeFile('/Desktop/test.txt', 'Hello VFS!');
console.log('Created File:', testFile);
console.log('Read File:', system.fileSystemService.readFile('/Desktop/test.txt'));

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ErrorBoundary>
      <SystemProvider system={system}>
        <App />
      </SystemProvider>
    </ErrorBoundary>
  </StrictMode>,
)
