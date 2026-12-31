import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import './index.css';
import {installClickGuard} from './utils/installClickGuard';

installClickGuard();

createRoot(document.getElementById('root')!).render(<App />);
