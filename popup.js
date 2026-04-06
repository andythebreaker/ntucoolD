const meta = document.getElementById("meta");
const empty = document.getElementById("empty");
const linkRows = document.getElementById("linkRows");

chrome.storage.session.get(["links", "sourceUrl", "collectedAt"], (data) => {
  const links = Array.isArray(data.links) ? data.links : [];
  const source = data.sourceUrl ? `Source: ${data.sourceUrl}` : "Source: n/a";
  const time = data.collectedAt
    ? `Collected: ${new Date(data.collectedAt).toLocaleString()}`
    : "Collected: n/a";

  meta.textContent = `${source} | ${time} | Count: ${links.length}`;

  if (links.length === 0) {
    empty.hidden = false;
    return;
  }

  links.forEach((href, idx) => {
    const tr = document.createElement("tr");
    const tdIndex = document.createElement("td");
    const tdLink = document.createElement("td");
    const a = document.createElement("a");

    tdIndex.textContent = String(idx + 1);
    a.href = href;
    a.textContent = href;
    a.target = "_blank";
    a.rel = "noopener";

    tdLink.appendChild(a);
    tr.appendChild(tdIndex);
    tr.appendChild(tdLink);
    linkRows.appendChild(tr);
  });
});