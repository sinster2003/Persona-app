import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import Explainer from './Explainer'

const root = document.createElement("div");
root.id = "persona-explainer-container";
// document.body.appendChild(root); // appends directly on body

createRoot(root).render(
    <StrictMode>
        <Explainer />
    </StrictMode>
)

// display the root on highlighting
document.addEventListener("selectionchange", () => {
    const selObj = getSelection();

    if(selObj && selObj.rangeCount > 0 && !selObj.isCollapsed) {
        const selectedEle = selObj.getRangeAt(0).startContainer.parentElement;
        selectedEle?.appendChild(root);
    }
});