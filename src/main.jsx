import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';

import { BrowserRouter } from "react-router-dom"; 
import { Provider } from 'react-redux';
import { store } from './App/Store.js';   // ✅ import your store
import LandingPage from './pages/LandingPage.jsx';

ReactDOM.createRoot(document.getElementById('root')).render(
 <BrowserRouter>
    <Provider store={store}>   {/* ✅ wrap the app */}
      <App />
      <LandingPage/>
    </Provider>
  </BrowserRouter>
);


