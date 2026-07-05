import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import Explainer from './Explainer'
import './Explainer.css'

declare const chrome: any;

const root = document.createElement("div");
root.id = "persona-explainer-container";
root.className = "persona-explainer-container";

createRoot(root).render(
    <StrictMode>
        <Explainer cb={() => {
            // open sidebar on click of button
            chrome.runtime.sendMessage({ action: "open_sidebar" });
        }}/>
    </StrictMode>
)

// display the root on highlighting
document.addEventListener("selectionchange", async () => {
    const selObj = getSelection();

    // isCollapsed returns boolean true if highlighted text is collapsed or none of the highlighted text is present
    if(selObj && selObj.rangeCount > 0 && !selObj.isCollapsed) {
        const selectedEle = selObj.getRangeAt(0).startContainer.parentElement;
        selectedEle?.appendChild(root);
        const selectedText = selObj.toString().trim();
        await chrome.storage.local.set({ selectedText });
    }
    else {
        const personaContainer = document.getElementById("persona-explainer-container");
        if(personaContainer) personaContainer.remove();
    }
});