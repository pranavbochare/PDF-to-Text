import * as pdfjsLib from "./libs/pdf.min.mjs";

// Worker path
pdfjsLib.GlobalWorkerOptions.workerSrc = chrome.runtime.getURL("libs/pdf.worker.min.mjs");

const extractBtn = document.getElementById("extractBtn");
const pdfFile = document.getElementById("pdfFile");
const output = document.getElementById("output");

extractBtn.addEventListener("click", async () => {
  const file = pdfFile.files[0];

  if (!file) {
    alert("Select PDF file");
    return;
  }

  const arrayBuffer = await file.arrayBuffer();

  const pdf = await pdfjsLib.getDocument({
    data: arrayBuffer,
  }).promise;

  let fullText = "";

  for (let pageNum = 1; pageNum <= pdf.numPages; pageNum++) {
    const page = await pdf.getPage(pageNum);

    const textContent = await page.getTextContent();

    const text = textContent.items.map((item) => item.str).join(" ");

    fullText += `\n\n--- Page ${pageNum} ---\n`;
    fullText += text;
  }

  console.log("full text -------------> ", fullText);

  output.textContent = fullText;
});
