import { toPng } from "html-to-image";

async function renderPng(layout, part) {
  const stage = document.createElement("div");
  stage.className = "result-export-stage";
  stage.setAttribute("aria-hidden", "true");

  const source = layout.querySelector(part === "card" ? ".personality-card" : ".personality-receipt");
  const copy = source.cloneNode(true);
  copy.classList.add(`result-export-${part}`);
  stage.append(copy);
  document.body.append(stage);

  try {
    await Promise.all([
      document.fonts?.ready,
      ...Array.from(copy.querySelectorAll("img"), image => image.decode()),
    ]);
    return await toPng(copy, { pixelRatio: 2 });
  } finally {
    stage.remove();
  }
}

export async function exportCard(layout, part, code) {
  const parts = part === "both" ? ["card", "receipt"] : [part];
  const images = await Promise.all(parts.map(item => renderPng(layout, item)));
  for (const [index, url] of images.entries()) {
    const link = document.createElement("a");
    link.href = url;
    link.download = `before-remedial-${code.toLowerCase()}-${parts[index]}.png`;
    document.body.append(link);
    try {
      link.click();
    } finally {
      link.remove();
    }
  }
}
