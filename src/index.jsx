/* @refresh reload */
import { render } from 'solid-js/web';
import { Router } from '@solidjs/router';
import App from './App';
import './styles/globals.css';
import './styles/variables.css';
import './styles/components.css';

const root = document.getElementById('root');

render(() => (
  <Router>
    <App />
  </Router>
), root);