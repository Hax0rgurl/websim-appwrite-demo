import { appwrite } from './services/appwrite.js';
import { renderSetup } from './views/setup.js';
import { renderLogin } from './views/login.js';
import { renderDashboard } from './views/dashboard.js';

const app = document.getElementById('app');

// State
const state = {
    view: 'loading',
    config: {
        endpoint: localStorage.getItem('aw_endpoint') || 'https://cloud.appwrite.io/v1',
        projectId: localStorage.getItem('aw_projectid') || ''
    },
    user: null
};

// Routing Logic
async function router() {
    app.innerHTML = '';
    
    // Check if configured
    if (!state.config.projectId) {
        renderSetup(app, state, navigate);
        return;
    }

    // Initialize SDK
    appwrite.init(state.config.endpoint, state.config.projectId);

    // Check Auth Status if we aren't explicitly going to login page
    if (state.view === 'loading' || state.view === 'dashboard') {
        try {
            const user = await appwrite.getSession();
            if (user) {
                state.user = user;
                applyUserTheme(user.prefs);
                renderDashboard(app, state, navigate);
            } else {
                renderLogin(app, state, navigate);
            }
        } catch (e) {
            renderLogin(app, state, navigate);
        }
    } else if (state.view === 'setup') {
        renderSetup(app, state, navigate);
    } else if (state.view === 'login') {
        renderLogin(app, state, navigate);
    }
}

// Helpers
function navigate(viewName) {
    state.view = viewName;
    router();
}

function applyUserTheme(prefs) {
    if (prefs && prefs.theme === 'dark') {
        document.documentElement.setAttribute('data-theme', 'dark');
    } else {
        document.documentElement.removeAttribute('data-theme');
    }
}

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    // Hide loading after a brief moment
    setTimeout(() => {
        router();
    }, 500);
});

// Sound Effect Helper
export function playSound() {
    const audio = new Audio('notification.mp3');
    audio.volume = 0.5;
    audio.play().catch(e => console.log("Audio play blocked", e));
}

// Toast Helper
export function showToast(message) {
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = message;
    document.body.appendChild(toast);
    
    // Trigger reflow
    toast.offsetHeight;
    
    toast.classList.add('show');
    
    setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => toast.remove(), 300);
    }, 2000);
}