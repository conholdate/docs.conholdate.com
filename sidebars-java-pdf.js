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
      },
      "pdf/working-with-pdf-layers",
      {
        label: "Working with Tables",
        doc: "pdf/working-with-tables",
        items: [
          "pdf/adding-tables",
          "pdf/extracting-table",
          "pdf/integrate-table",
          "pdf/manipulating-tables",
          "pdf/removing-tables"
        ]
      },
      {
        label: "Working with Forms",
        doc: "pdf/working-with-forms",
        items: [
          {
            label: "AcroForms",
            doc: "pdf/acroforms",
            items: [
              "pdf/create-form",
              "pdf/fill-form",
              "pdf/extract-form",
              "pdf/modifying-form",
              "pdf/remove-form",
              "pdf/posting-form",
              "pdf/import-export-form-data"
            ]
          },
          "pdf/xfa-forms"
        ]
      },
      {
        label: "Working with Graphs",
        doc: "pdf/working-with-graphs",
        items: [
          "pdf/add-arc",
          "pdf/add-circle",
          "pdf/add-curve",
          "pdf/add-line",
          "pdf/add-rectangle",
          "pdf/add-ellipse",
          "pdf/checking-shape-bounds"
        ]
      },
      "pdf/working-with-operators",
      {
        label: "Navigation and interaction",
        doc: "pdf/navigation-and-interaction",
        items: [
          {
            label: "Links",
            doc: "pdf/links",
            items: [
              "pdf/create-links",
              "pdf/update-links",
              "pdf/extract-links"
            ]
          },
          "pdf/actions",
          {
            label: "Bookmarks",
            doc: "pdf/bookmarks",
            items: [
              "pdf/add-and-delete-bookmark",
              "pdf/get-update-and-expand-bookmark"
            ]
          }
        ]
      },
      {
        label: "Working with ZUGFeRD",
        doc: "pdf/working-with-zugferd",
        items: [
          "pdf/attach-zugferd"
        ]
      },
      {
        label: "PDF Annotations",
        doc: "pdf/annotations",
        items: [
          {
            label: "Add, Delete and Get Annotation",
            doc: "pdf/add-delete-and-get-annotation",
            items: [
              "pdf/text-based-annotations",
              "pdf/shape-annotations",
              "pdf/markup-annotations",
              "pdf/media-annotations",
              "pdf/interactive-annotations",
              "pdf/watermark-annotations",
              "pdf/security-annotations"
            ]
          },
          "pdf/import-export-annotations"
        ]
      },
      "pdf/working-with-vector-graphics",
      "pdf/compare-pdf-documents",
      {
        label: "Working with Attachments",
        doc: "pdf/attachments",
        items: [
          "pdf/add-attachment-to-pdf-document",
          "pdf/portfolio",
          "pdf/removing-attachment-from-an-existing-pdf",
          "pdf/extract-attachment"
        ]
      },
      {
        label: "Working with Artifacts",
        doc: "pdf/artifacts",
        items: [
          "pdf/add-bates-numbering",
          "pdf/add-backgrounds",
          "pdf/add-watermarks",
          "pdf/counting-artifacts",
          "pdf/extract-watermarks",
          "pdf/artifacts-header-footer",
          "pdf/remove-backgrounds",
          "pdf/remove-watermarks",
          "pdf/remove-bates-numbering",
          "pdf/remove-headers-footers"
        ]
      },
      {
        label: "Accessibility. Tagged PDF",
        doc: "pdf/accessibility-tagged-pdf",
        items: [
          "pdf/create-tagged-pdf",
          "pdf/extract-tagged-content-from-tagged-pdfs",
          "pdf/setting-structure-elements-properties",
          "pdf/working-with-table-in-tagged-pdfs"
        ]
      },
      "pdf/pdf-file-metadata",
      {
        label: "Securing and signing in PDF",
        doc: "pdf/securing-and-signing",
        items: [
          "pdf/digitally-sign-pdf-file",
          "pdf/extract-image-and-signature-information",
          "pdf/sign-pdf-document-from-smart-card",
          "pdf/set-privileges-encrypt-and-decrypt-pdf-file"
        ]
      }
    ]
  }
]});
