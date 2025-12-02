/**
 * Vue.js Example - Vercel Web Analytics Integration
 * 
 * For Vue applications, call inject() in your main.js entry point
 */

import { createApp } from 'vue';
import { inject } from '@vercel/analytics';
import App from './App.vue';

// Initialize Vercel Web Analytics
inject();

const app = createApp(App);
app.mount('#app');

console.log('Vue application initialized with Vercel Web Analytics');
