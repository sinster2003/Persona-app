import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import SidebarPanel from './SidebarPanel'
import APIKeyNotFound from './APIKeyNotFound';

declare const chrome: any;

async function getHighlightedText() {
  return (await chrome.storage.local.get("selectedText"))?.selectedText;
}

async function getOpenAIAPIKey() {
  return (await chrome.storage.local.get("openAIAPI"))?.openAIAPI;
}

async function getComponent() {
  const openAIapiKey = await getOpenAIAPIKey();
  return openAIapiKey ? <SidebarPanel getHighlightedText={getHighlightedText} openAIapiKey={openAIapiKey} /> : <APIKeyNotFound />
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    {getComponent()}
  </StrictMode>,
)
