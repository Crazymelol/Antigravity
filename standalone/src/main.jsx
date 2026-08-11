import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import MovementAnalysis from './components/MovementAnalysis';

// A single screen — this app is only the analysis tool, so it needs no router
// and no authentication. Everything it computes stays on the device.
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <MovementAnalysis standalone />
  </StrictMode>,
);
