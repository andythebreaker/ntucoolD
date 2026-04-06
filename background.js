const TARGET_HOST = "cool.ntu.edu.tw";
const WRAPPER_CLASS = "unpinned-discussions-v2__wrapper";

chrome.action.onClicked.addListener(async (tab) => {
  if (!tab || !tab.id || !tab.url) return;

  let url;
  try {
    url = new URL(tab.url);
  } catch {
    return;
  }

  if (url.host !== TARGET_HOST) {
    return;
  }

  const [{ result: links }] = await chrome.scripting.executeScript({
    target: { tabId: tab.id },
    func: (wrapperClass) => {
      const wrapper = document.querySelector(`.${wrapperClass}`);
      if (!wrapper) return [];
      const hrefs = Array.from(wrapper.querySelectorAll("a[href]")).map(
        (a) => a.href
      );
      return Array.from(new Set(hrefs));
    },
    args: [WRAPPER_CLASS],
  });

  await chrome.storage.session.set({
    links,
    sourceUrl: tab.url,
    collectedAt: Date.now(),
  });

  await chrome.windows.create({
    url: chrome.runtime.getURL("popup.html"),
    type: "popup",
    width: 800,
    height: 600,
  });
});