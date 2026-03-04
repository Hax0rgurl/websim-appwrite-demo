import { Client, Account } from 'appwrite';

class AppwriteService {
    constructor() {
        this.client = new Client();
        this.account = new Account(this.client);
        this.projectConfigured = false;
    }

    init(endpoint, projectId) {
        try {
            this.client
                .setEndpoint(endpoint)
                .setProject(projectId);
            this.projectConfigured = true;
            return true;
        } catch (e) {
            console.error("Appwrite Init Error:", e);
            return false;
        }
    }

    async getSession() {
        if (!this.projectConfigured) return null;
        try {
            return await this.account.get();
        } catch (error) {
            // No session active
            return null;
        }
    }

    async createAnonymousSession() {
        if (!this.projectConfigured) throw new Error("Appwrite not configured");
        return await this.account.createAnonymousSession();
    }

    async updatePrefs(prefs) {
        if (!this.projectConfigured) throw new Error("Appwrite not configured");
        return await this.account.updatePrefs(prefs);
    }
    
    async updateName(name) {
        if (!this.projectConfigured) throw new Error("Appwrite not configured");
        return await this.account.updateName(name);
    }

    async deleteSession() {
        if (!this.projectConfigured) return;
        return await this.account.deleteSession('current');
    }
}

export const appwrite = new AppwriteService();