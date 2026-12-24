import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { HelmetProvider } from "react-helmet-async";
import App, { preloadRoute } from './App.tsx';
import './index.css';

const container = document.getElementById('root')!;
const start = () =>
  createRoot(container).render(
    <StrictMode>
      <HelmetProvider>
        <App />
      </HelmetProvider>
    </StrictMode>
  );

// If the server already sent this page's text (prerendered pages and blog posts), download
// the page's code first so React takes over without flashing a loading spinner.
if (container.firstElementChild) preloadRoute(window.location.pathname).then(start, start);
else start();
// createRoot(document.getElementById('root')!).render(
//   <StrictMode>
//     <App />
//   </StrictMode>
// );



