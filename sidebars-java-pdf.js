const createChapterSidebar = require("./sidebars-chapters");

module.exports = createChapterSidebar({pdf: [
  {
    label: "Overview",
    doc: "pdf/overview",
    items: ["pdf/supported-file-formats", "pdf/key-features", "pdf/system-requirements", "pdf/installation", "pdf/licensing", "pdf/technical-support"]
  },
  {
    label: "Get Started",
    doc: "pdf/get-started",
    items: ["pdf/hello-world-example", "pdf/complex-pdf-example"]
  },
  {
    label: "Basic Operations",
    doc: "pdf/basic-operations",
    items: ["pdf/create-document", "pdf/open-pdf-document", "pdf/save-pdf-document", "pdf/merge-pdf", "pdf/split-pdf", "pdf/protect-pdf-file"]
  },
  {
    label: "Converting Documents",
    doc: "pdf/converting",
    items: [
      "pdf/convert-pdf-to-word",
      "pdf/convert-pdf-to-excel",
      "pdf/convert-pdf-to-powerpoint",
      "pdf/convert-html-to-pdf",
      "pdf/convert-pdf-to-html",
      "pdf/convert-images-format-to-pdf",
      "pdf/convert-pdf-to-images-format",
      "pdf/convert-other-files-to-pdf",
      "pdf/convert-pdf-to-other-files",
      "pdf/convert-pdf-to-pdf_x",
      "pdf/convert-pdf_x-to-pdf"
    ]
  },
  {
    label: "Parsing PDF Documents",
    doc: "pdf/parsing",
    items: [
      {
        label: "Extract Text from PDF",
        doc: "pdf/extract-text-from-pdf",
        items: [
          "pdf/basic-text-extraction",
          "pdf/region-based-extraction",
          "pdf/annotation-and-special-text",
          "pdf/text-extraction-from-multi-column-pdf"
        ]
      },
      "pdf/extract-images-from-the-pdf-file",
      "pdf/extract-fonts-from-pdf",
      "pdf/extract-data-from-acroform",
      "pdf/extract-data-from-table-in-pdf",
      "pdf/extract-vector-data-from-pdf"
    ]
  }
]});
