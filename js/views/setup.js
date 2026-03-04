import { showToast } from '../main.js';

export function renderSetup(container, state, navigate) {
    const section = document.createElement('div');
    section.className = 'view view-center';
    
    section.innerHTML = `
        <img src="logo.png" class="logo" alt="Logo">
        <h1>Welcome</h1>
        <p>Enter your Appwrite Project details to connect.</p>
        
        <div style="width: 100%; max-width: 400px; text-align: left;">
            <label>Project ID</label>
            <input type="text" id="project-id" placeholder="e.g. 65ba..." value="${state.config.projectId}">
            
            <label>API Endpoint</label>
            <input type="text" id="endpoint" placeholder="https://cloud.appwrite.io/v1" value="${state.config.endpoint}">
            
            <button id="save-config" class="btn">Connect</button>
            <div style="margin-top: 16px; text-align: center;">
                <a href="#" style="font-size: 14px; color: var(--primary);" id="demo-mode">Don't have one? Get started</a>
            </div>
        </div>
    `;

    const saveBtn = section.querySelector('#save-config');
    const projectIdInput = section.querySelector('#project-id');
    const endpointInput = section.querySelector('#endpoint');

    saveBtn.addEventListener('click', () => {
        const pid = projectIdInput.value.trim();
        const end = endpointInput.value.trim();

        if (!pid) {
            showToast('Project ID is required');
            return;
        }

        // Save to local storage
        localStorage.setItem('aw_projectid', pid);
        localStorage.setItem('aw_endpoint', end);
        
        // Update state
        state.config.projectId = pid;
        state.config.endpoint = end;

        showToast('Configuration saved!');
        navigate('login');
    });
    
    section.querySelector('#demo-mode').addEventListener('click', (e) => {
        e.preventDefault();
        window.open('https://appwrite.io', '_blank');
    });

    container.appendChild(section);
}