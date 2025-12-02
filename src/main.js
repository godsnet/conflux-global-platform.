/**
 * Main application entry point
 * Vercel Web Analytics is initialized here
 */

import { inject } from '@vercel/analytics';

// Initialize Vercel Web Analytics
// This must run on the client side
inject();

console.log('Conflux Global Platform initialized with Vercel Web Analytics');

// Your application code here
document.addEventListener('DOMContentLoaded', () => {
    console.log('Application ready');
});
