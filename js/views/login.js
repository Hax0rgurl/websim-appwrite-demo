import { appwrite } from '../services/appwrite.js';
import { playSound, showToast } from '../main.js';

export function renderLogin(container, state, navigate) {
    const section = document.createElement('div');
    section.className = 'view view-center';
    
    section.innerHTML = `
        <img src="logo.png" class="logo" alt="Logo">
        <h1>Authentication</h1>
        <p>Connect to Project: ${state.config.projectId.substring(0, 6)}...</p>
        
        <div style="width: 100%; max-width: 400px;">
            <button id="login-anon" class="btn">Login Anonymously</button>
            <button id="reset-config" class="btn btn-secondary" style="margin-top: 12px;">Back to Setup</button>
        </div>
    `;

    const loginBtn = section.querySelector('#login-anon');
    const resetBtn = section.querySelector('#reset-config');

    loginBtn.addEventListener('click', async () => {
        loginBtn.textContent = 'Connecting...';
        loginBtn.disabled = true;

        try {
            await appwrite.createAnonymousSession();
            playSound();
            navigate('dashboard');
        } catch (error) {
            console.error(error);
            showToast('Login Failed: ' + error.message);
            loginBtn.textContent = 'Login Anonymously';
            loginBtn.disabled = false;
        }
    });

    resetBtn.addEventListener('click', () => {
        // Clear config to force setup view
        localStorage.removeItem('aw_projectid');
        state.config.projectId = '';
        navigate('setup');
    });

    container.appendChild(section);
}