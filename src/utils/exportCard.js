import { toPng } from "html-to-image";

async function renderPng(layout) {
  const stage = document.createElement("div");
  stage.className = "result-export-stage";
  stage.setAttribute("aria-hidden", "true");

  const source = layout.querySelector(".personality-card");
  const copy = source.cloneNode(true);
  copy.classList.add("result-export-card");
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

export async function exportCard(layout, code) {
  const link = document.createElement("a");
  link.href = await renderPng(layout);
  link.download = `before-remedial-${code.toLowerCase()}-card.png`;
  document.body.append(link);
  try {
    link.click();
  } finally {
    link.remove();
  }
}
