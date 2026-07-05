// event listener that listens to side panel open actions
chrome.runtime.onMessage.addListener(async (message, sender, sendResponse) => {
    if(message.action === "open_sidebar") {
        await chrome.sidePanel.open({ windowId: sender.tab?.windowId });
    }
})