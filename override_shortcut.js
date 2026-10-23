/* 
Edge's settings UI blocks you from assigning reserved system shortcuts like "Ctrl+Tab" to extensions. 
This script uses a privileged internal API to bypass the UI restriction and force the shortcut binding.

HOW TO USE:
1. Go to edge://extensions and copy this extension's 32-character ID.
2. Replace "YOUR_EXTENSION_ID_HERE" below with your actual ID.
3. While still on the edge://extensions page, open the Console (F12).
4. (If warned about pasting, type "allow pasting" and hit Enter).
5. Paste this entire block and hit Enter.
*/

chrome.developerPrivate.updateExtensionCommand({
    extensionId: "dkbhcekbddodalgpmhkbekkjgdodenkj",
    commandName: "switch-tab",
    keybinding: "Ctrl+Tab"
});