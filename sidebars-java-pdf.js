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
  },
  {
    label: "Advanced Operations",
    doc: "pdf/advanced-operations",
    items: [
      {
        label: "Working with Documents",
        doc: "pdf/working-with-documents",
        items: [
          "pdf/create-pdf-document",
          "pdf/formatting-pdf-document",
          "pdf/manipulate-pdf-document",
          "pdf/optimize-pdf",
          "pdf/merge-pdf-documents",
          "pdf/split-pdf-document"
        ]
      },
      {
        label: "Working with Pages",
        doc: "pdf/working-with-pages",
        items: [
          "pdf/add-pages",
          "pdf/change-page-size",
          "pdf/add-headers-and-footers-of-pdf-file",
          "pdf/crop-pages",
          "pdf/delete-pages",
          "pdf/extract-pages",
          "pdf/get-and-set-page-properties",
          "pdf/move-pages",
          "pdf/rotate-pages",
          {
            label: "Stamping",
            doc: "pdf/stamping",
            items: [
              "pdf/image-stamps-in-pdf-page",
              "pdf/text-stamps-in-the-pdf-file",
              "pdf/add-page-number",
              "pdf/page-stamps-in-the-pdf-file"
            ]
          }
        ]
      },
      {
        label: "Working with Text",
        doc: "pdf/working-with-text",
        items: [
          "pdf/add-text-to-pdf-file",
          "pdf/pdf-tooltip",
          "pdf/floating-box",
          "pdf/replace-text-in-pdf",
          "pdf/rotate-text-inside-pdf",
          "pdf/search-and-get-text-from-pdf",
          "pdf/text-formatting-inside-pdf"
        ]
      },
      {
        label: "Working with Images",
        doc: "pdf/working-with-images",
        items: [
          "pdf/add-image-to-existing-pdf-file",
          "pdf/delete-images-from-pdf-file",
          "pdf/extract-images-from-pdf-file",
          "pdf/search-and-get-images-from-pdf-document",
          "pdf/replace-image-in-existing-pdf-file"
        ]
      }
    ]
  }
]});
