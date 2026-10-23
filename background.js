let tabHistory = [];

// Record tab history
chrome.tabs.onActivated.addListener((info) => {
    tabHistory = tabHistory.filter(id => id !== info.tabId); // Remove the tab if it's already in the history array

    tabHistory.push(info.tabId); // Add the newly activated tab to the very end of the array
});

// Clean up history when a tab is closed
chrome.tabs.onRemoved.addListener((tabId) => {
    tabHistory = tabHistory.filter(id => id !== tabId); // Remove the tab if it's in the history array
});

// Listen for the keyboard shortcut
chrome.commands.onCommand.addListener((command) => {
    if (command === "switch-tab" && tabHistory.length >= 2) 
    {
        // The current tab is at the end of the array (length - 1)
        // The previously active tab is right before it (length - 2)
        const prevTabId = tabHistory[tabHistory.length - 2];

        // Switch to the previous tab
        chrome.tabs.update(prevTabId, { active: true });

        // When this is called, "Record tab history" above also gets called and moves this tab to the end of the history array.
    }
});