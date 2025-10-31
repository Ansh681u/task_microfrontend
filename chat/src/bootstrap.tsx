import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';

export function mount(element?: HTMLElement | null) {
	if (document.querySelector('[data-microfrontend="chat"]')) {
		console.warn('Chat app is already mounted');
		return;
	}
	
	const el = element ?? document.getElementById('root');
	if (!el) return;
	
	// Mark this instance as mounted
	el.setAttribute('data-microfrontend', 'chat');
	
	const root = createRoot(el);
	root.render(<App />);
	return () => {
		root.unmount();
		el.removeAttribute('data-microfrontend');
	};
}

// Auto-mount only when running standalone (dev server on port 3001)
if (typeof window !== 'undefined' && 
    window.location.port === '3001' && 
    !window.location.pathname.includes('host')) {
	mount();
}
