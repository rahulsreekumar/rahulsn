function renderJournal(data) {
  const list = document.getElementById("journal-posts");
  const existing = new Map(Array.from(list.querySelectorAll("a"), a => [a.href, a]));
  const rows = [];
  for (const entry of data.feed?.entry || []) {
    const href = entry.link?.find(link => link.rel === "alternate")?.href;
    if (!href || new URL(href).origin !== "https://blog.rahulsn.com") continue;
    const row = document.createElement("li");
    const link = document.createElement("a");
    link.href = href;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    const time = document.createElement("time");
    time.dateTime = entry.published.$t.slice(0, 10);
    time.textContent = time.dateTime.slice(0, 4);
    const title = document.createElement("strong");
    title.textContent = entry.title.$t;
    link.append(time, title);
    const description = existing.get(href)?.querySelector("span");
    if (description) link.append(description.cloneNode(true));
    row.append(link);
    rows.push(row);
  }
  if (rows.length) list.replaceChildren(...rows);
}
