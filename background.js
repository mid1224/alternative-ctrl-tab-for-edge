const HISTORY_KEY = "tabHistory";
let tabHistory = [];
let historyQueue = chrome.storage.session.get(HISTORY_KEY).then((result) => {
    if (Array.isArray(result[HISTORY_KEY])) {
        tabHistory = result[HISTORY_KEY];
    }
});

function enqueueHistoryTask(task) {
    historyQueue = historyQueue.then(task).catch((error) => {
        console.error("Failed to process tab history", error);
    });
}

// Record tab history
chrome.tabs.onActivated.addListener((info) => {
    enqueueHistoryTask(async () => {
        tabHistory = tabHistory.filter(id => id !== info.tabId);
        tabHistory.push(info.tabId);
        await chrome.storage.session.set({ [HISTORY_KEY]: tabHistory });
    });
});

// Clean up history when a tab is closed
chrome.tabs.onRemoved.addListener((tabId) => {
    enqueueHistoryTask(async () => {
        tabHistory = tabHistory.filter(id => id !== tabId);
        await chrome.storage.session.set({ [HISTORY_KEY]: tabHistory });
    });
});

// Listen for the keyboard shortcut
chrome.commands.onCommand.addListener((command) => {
    if (command !== "switch-tab") {
        return;
    }

    enqueueHistoryTask(async () => {
        if (tabHistory.length < 2) {
            return;
        }

        const prevTabId = tabHistory[tabHistory.length - 2];
        await chrome.tabs.update(prevTabId, { active: true });

        tabHistory = tabHistory.filter(id => id !== prevTabId);
        tabHistory.push(prevTabId);
        await chrome.storage.session.set({ [HISTORY_KEY]: tabHistory });
    });
});