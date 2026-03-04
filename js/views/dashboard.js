import { appwrite } from '../services/appwrite.js';
import { playSound, showToast } from '../main.js';

export function renderDashboard(container, state, navigate) {
    const user = state.user;
    const isDark = user.prefs && user.prefs.theme === 'dark';

    const section = document.createElement('div');
    section.className = 'view';
    
    section.innerHTML = `
        <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 32px;">
            <h1>Dashboard</h1>
            <button id="logout" style="background:none; border:none; color: var(--primary); font-weight:600;">Logout</button>
        </div>

        <div class="card">
            <h2>User Profile</h2>
            <div class="data-row">
                <span>User ID</span>
                <span class="data-val">${user.$id}</span>
            </div>
            
            <label style="margin-top: 20px;">Display Name</label>
            <div style="display: flex; gap: 8px;">
                <input type="text" id="name-input" value="${user.name || 'Anonymous'}" style="margin-bottom: 0;">
                <button id="save-name" class="btn" style="width: auto;">Save</button>
            </div>
        </div>

        <div class="card">
            <h2>Preferences</h2>
            <p>Data persisted to your Appwrite Account.</p>
            
            <div style="display: flex; align-items: center; justify-content: space-between;">
                <span>Dark Mode</span>
                <button id="toggle-theme" class="btn ${isDark ? '' : 'btn-secondary'}" style="width: 100px;">
                    ${isDark ? 'ON' : 'OFF'}
                </button>
            </div>
        </div>
        
        <div style="margin-top: auto; text-align: center; opacity: 0.5; font-size: 12px;">
            Connected to Appwrite 14.0.1
        </div>
    `;

    // Logout
    section.querySelector('#logout').addEventListener('click', async () => {
        await appwrite.deleteSession();
        state.user = null;
        document.documentElement.removeAttribute('data-theme');
        navigate('login');
    });

    // Update Name
    const nameInput = section.querySelector('#name-input');
    section.querySelector('#save-name').addEventListener('click', async () => {
        const newName = nameInput.value;
        try {
            const updated = await appwrite.updateName(newName);
            state.user = updated;
            playSound();
            showToast('Name updated successfully');
        } catch (e) {
            showToast('Error: ' + e.message);
        }
    });

    // Toggle Theme
    const themeBtn = section.querySelector('#toggle-theme');
    themeBtn.addEventListener('click', async () => {
        const currentIsDark = document.documentElement.getAttribute('data-theme') === 'dark';
        const newTheme = currentIsDark ? 'light' : 'dark';
        
        // Optimistic UI Update
        if (newTheme === 'dark') {
            document.documentElement.setAttribute('data-theme', 'dark');
            themeBtn.textContent = 'ON';
            themeBtn.className = 'btn';
        } else {
            document.documentElement.removeAttribute('data-theme');
            themeBtn.textContent = 'OFF';
            themeBtn.className = 'btn btn-secondary';
        }

        try {
            const updated = await appwrite.updatePrefs({ theme: newTheme });
            state.user = updated;
            playSound();
        } catch (e) {
            showToast('Failed to save preference');
            // Revert on error
            if (currentIsDark) document.documentElement.setAttribute('data-theme', 'dark');
            else document.documentElement.removeAttribute('data-theme');
        }
    });

    container.appendChild(section);
}