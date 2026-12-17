const createChapterSidebar = require("./sidebars-chapters");

module.exports = createChapterSidebar({pdf: [
  "pdf/whatsnew",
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
  },
  {
    label: "Plugins",
    doc: "pdf/plugins",
    items: [
      {
        label: "Aspose.PDF Java for Struts 1.3",
        doc: "pdf/aspose-pdf-java-for-struts-1-3",
        items: [
          "pdf/downloads-and-configure-aspose-pdf-in-struts-1-3",
          "pdf/support-extend-and-contribute-to-aspose-pdf-in-struts"
        ]
      },
      {
        label: "Aspose.PDF Java for Ruby",
        doc: "pdf/aspose-pdf-java-for-ruby",
        items: [
          "pdf/download-and-configure-aspose-pdf-in-ruby",
          {
            label: "Ruby Programmers Guide",
            doc: "pdf/ruby-programmers-guide",
            items: [
              {
                label: "Working with Document Object in Ruby",
                doc: "pdf/working-with-document-object-in-ruby",
                items: [
                  "pdf/adding-javascript-in-ruby",
                  "pdf/add-layers-to-pdf-file-in-ruby",
                  "pdf/add-toc-to-existing-pdf-in-ruby",
                  "pdf/get-document-window-and-page-display-properties-in-ruby",
                  "pdf/get-pdf-file-information-in-ruby",
                  "pdf/get-xmp-metadata-from-pdf-file-in-ruby",
                  "pdf/optimize-pdf-document-for-the-web-in-ruby",
                  "pdf/optimize-pdf-file-size-in-ruby",
                  "pdf/remove-metadata-from-pdf-in-ruby",
                  "pdf/set-document-window-and-page-display-properties-in-ruby",
                  "pdf/set-pdf-expiration-in-ruby",
                  "pdf/set-pdf-file-information-in-ruby"
                ]
              },
              {
                label: "Working with Pages in Ruby",
                doc: "pdf/working-with-pages-in-ruby",
                items: [
                  "pdf/concatenate-pdf-files-in-ruby",
                  "pdf/delete-a-particular-page-from-the-pdf-file-in-ruby",
                  "pdf/get-a-particular-page-in-a-pdf-file-in-ruby",
                  "pdf/get-page-count-of-pdf-in-ruby",
                  "pdf/get-page-properties-in-ruby",
                  "pdf/insert-an-empty-page-at-end-of-pdf-file-in-ruby",
                  "pdf/insert-an-empty-page-into-a-pdf-file-in-ruby",
                  "pdf/split-pdf-file-into-individual-pages-in-ruby",
                  "pdf/update-page-dimensions-in-ruby"
                ]
              },
              {
                label: "Working with Text in Ruby",
                doc: "pdf/working-with-text-in-ruby",
                items: [
                  "pdf/add-html-string-using-dom-in-ruby",
                  "pdf/add-text-to-an-existing-pdf-file-in-ruby",
                  "pdf/extract-text-from-all-the-pages-of-a-pdf-document-in-ruby"
                ]
              },
              {
                label: "Working with Document Conversion in Ruby",
                doc: "pdf/working-with-document-conversion-in-ruby",
                items: [
                  "pdf/convert-html-to-pdf-format-in-ruby",
                  "pdf/convert-pdf-pages-to-images-in-ruby",
                  "pdf/convert-pdf-to-doc-or-docx-format-in-ruby",
                  "pdf/convert-pdf-to-excel-workbook-in-ruby",
                  "pdf/convert-pdf-to-svg-format-in-ruby",
                  "pdf/convert-svg-file-to-pdf-format-in-ruby"
                ]
              }
            ]
          },
          "pdf/support-extend-and-contribute-to-aspose-pdf-in-ruby"
        ]
      },
      {
        label: "Aspose.PDF Java for IntelliJ IDEA - Maven",
        doc: "pdf/aspose-pdf-java-for-intellij-idea-maven",
        items: [
          "pdf/installing-and-using-aspose-pdf-for-intellij-idea-maven"
        ]
      },
      {
        label: "Aspose.PDF Java for Python",
        doc: "pdf/aspose-pdf-java-for-python",
        items: [
          "pdf/download-and-configure-aspose-pdf-in-python",
          {
            label: "Python Programmers Guide",
            doc: "pdf/python-programmers-guide",
            items: [
              {
                label: "Working with Document Conversion in Python",
                doc: "pdf/working-with-document-conversion-in-python",
                items: [
                  "pdf/convert-pdf-to-doc-or-docx-format-in-python",
                  "pdf/convert-pdf-to-excel-workbook-in-python",
                  "pdf/convert-pdf-to-svg-format-in-python",
                  "pdf/convert-svg-file-to-pdf-format-in-python"
                ]
              },
              {
                label: "Working with Document Object in Python",
                doc: "pdf/working-with-document-object-in-python",
                items: [
                  "pdf/adding-javascript-in-python",
                  "pdf/add-toc-to-existing-pdf-in-python",
                  "pdf/get-document-window-and-page-display-properties-in-python",
                  "pdf/get-pdf-file-information-in-python",
                  "pdf/get-xmp-metadata-from-pdf-file-in-python",
                  "pdf/optimize-pdf-document-for-the-web-in-python",
                  "pdf/remove-metadata-from-pdf-in-python",
                  "pdf/set-pdf-expiration-in-python",
                  "pdf/set-pdf-file-information-in-python"
                ]
              },
              {
                label: "Working with Pages in Python",
                doc: "pdf/working-with-pages-in-python",
                items: [
                  "pdf/concatenate-pdf-files-in-python",
                  "pdf/delete-a-particular-page-from-the-pdf-file-in-python",
                  "pdf/get-a-particular-page-in-a-pdf-file-in-python",
                  "pdf/get-page-count-of-pdf-in-python",
                  "pdf/get-page-properties-in-python",
                  "pdf/insert-an-empty-page-at-end-of-pdf-file-in-python",
                  "pdf/insert-an-empty-page-into-a-pdf-file-in-python",
                  "pdf/split-pdf-file-into-individual-pages-in-python",
                  "pdf/update-page-dimensions-in-python"
                ]
              },
              {
                label: "Working with Text in Python",
                doc: "pdf/working-with-text-in-python",
                items: [
                  "pdf/add-html-string-using-dom-in-python",
                  "pdf/add-text-to-an-existing-pdf-file-in-python",
                  "pdf/extract-text-from-all-the-pages-of-a-pdf-document-in-python"
                ]
              }
            ]
          },
          "pdf/support-extend-and-contribute-to-aspose-pdf-in-python"
        ]
      },
      {
        label: "Aspose.PDF Java for PHP",
        doc: "pdf/aspose-pdf-java-for-php",
        items: [
          "pdf/download-and-configure-aspose-pdf-in-php",
          {
            label: "PHP Programmers Guide",
            doc: "pdf/php-programmers-guide",
            items: [
              {
                label: "Working with Document Conversion in PHP",
                doc: "pdf/working-with-document-conversion-in-php",
                items: [
                  "pdf/convert-pdf-to-doc-or-docx-format-in-php",
                  "pdf/convert-pdf-to-excel-workbook-in-php",
                  "pdf/convert-pdf-to-svg-format-in-php",
                  "pdf/convert-svg-file-to-pdf-format-in-php"
                ]
              },
              {
                label: "Working with Document Object in PHP",
                doc: "pdf/working-with-document-object-in-php",
                items: [
                  "pdf/adding-javascript-in-php",
                  "pdf/add-toc-to-existing-pdf-in-php",
                  "pdf/get-document-window-and-page-display-properties-in-php",
                  "pdf/get-pdf-file-information-in-php",
                  "pdf/get-xmp-metadata-from-pdf-file-in-php",
                  "pdf/optimize-pdf-document-for-the-web-in-php",
                  "pdf/remove-metadata-from-pdf-in-php",
                  "pdf/set-pdf-expiration-in-php",
                  "pdf/set-pdf-file-information-in-php"
                ]
              },
              {
                label: "Working with Pages in PHP",
                doc: "pdf/working-with-pages-in-php",
                items: [
                  "pdf/concatenate-pdf-files-in-php",
                  "pdf/delete-a-particular-page-from-the-pdf-file-in-php",
                  "pdf/get-a-particular-page-in-a-pdf-file-in-php",
                  "pdf/get-page-count-of-pdf-in-php",
                  "pdf/get-page-properties-in-php",
                  "pdf/insert-an-empty-page-at-end-of-pdf-file-in-php",
                  "pdf/insert-an-empty-page-into-a-pdf-file-in-php",
                  "pdf/split-pdf-file-into-individual-pages-in-php",
                  "pdf/update-page-dimensions-in-php"
                ]
              },
              {
                label: "Working with Text in PHP",
                doc: "pdf/working-with-text-in-php",
                items: [
                  "pdf/add-html-string-using-dom-in-php",
                  "pdf/add-text-to-an-existing-pdf-file-in-php",
                  "pdf/extract-text-from-all-the-pages-of-a-pdf-document-in-php"
                ]
              }
            ]
          },
          "pdf/support-extend-and-contribute-to-aspose-pdf-in-php"
        ]
      },
      {
        label: "Aspose.PDF Java for Jython",
        doc: "pdf/aspose-pdf-java-for-jython",
        items: [
          {
            label: "Jython Programmers Guide",
            doc: "pdf/jython-programmers-guide",
            items: [
              {
                label: "Working With Document Conversion in Jython",
                doc: "pdf/working-with-document-conversion-in-jython",
                items: [
                  "pdf/convert-pdf-to-doc-or-docx-format-in-jython",
                  "pdf/convert-pdf-to-excel-workbook-in-jython",
                  "pdf/convert-pdf-to-svg-format-in-jython",
                  "pdf/convert-svg-file-to-pdf-format-in-jython"
                ]
              },
              {
                label: "Working With Document Object in Jython",
                doc: "pdf/working-with-document-object-in-jython",
                items: [
                  "pdf/adding-javascript-using-dom-in-jython",
                  "pdf/get-document-window-and-page-display-properties-in-jython",
                  "pdf/get-pdf-file-information-in-jython",
                  "pdf/get-xmp-metadata-from-pdf-file-in-jython",
                  "pdf/optimize-pdf-document-in-jython",
                  "pdf/set-pdf-expiration-in-jython",
                  "pdf/set-pdf-file-information-in-jython"
                ]
              },
              {
                label: "Working With Pages in Jython",
                doc: "pdf/working-with-pages-in-jython",
                items: [
                  "pdf/concatenate-pdf-files-in-jython",
                  "pdf/delete-a-particular-page-from-the-pdf-file-in-jython",
                  "pdf/get-number-of-pages-in-jython",
                  "pdf/get-page-count-of-pdf-in-jython",
                  "pdf/get-page-properties-in-jython",
                  "pdf/insert-an-empty-page-at-end-of-pdf-file-in-jython",
                  "pdf/insert-an-empty-page-into-a-pdf-file-in-jython",
                  "pdf/split-pdf-file-into-individual-pages-in-jython",
                  "pdf/update-page-dimensions-in-jython"
                ]
              },
              {
                label: "Working With Text in Jython",
                doc: "pdf/working-with-text-in-jython",
                items: [
                  "pdf/add-html-string-using-dom-in-jython",
                  "pdf/add-text-to-an-existing-pdf-file-in-jython",
                  "pdf/extract-text-from-all-the-pages-of-a-pdf-document-in-jython"
                ]
              }
            ]
          }
        ]
      },
      {
        label: "Aspose.PDF Java for NetBeans - Maven",
        doc: "pdf/aspose-pdf-java-for-netbeans-maven",
        items: [
          "pdf/installing-and-using-aspose-pdf-for-netbeans-maven"
        ]
      },
      {
        label: "Aspose.PDF Java using Maven for Eclipse",
        doc: "pdf/aspose-pdf-java-using-maven-for-eclipse",
        items: [
          "pdf/installing-and-using-aspose-pdf-java-maven-for-eclipse"
        ]
      }
    ]
  },
  {
    label: "Working with PDF Facades",
    doc: "pdf/working-with-facades",
    items: [
      {
        label: "PdfFileEditor Class",
        doc: "pdf/pdffileeditor-class",
        items: [
          {
            label: "Booklet and N-Up Layout",
            doc: "pdf/booklet-and-nup-layout",
            items: [
              "pdf/create-n-up-pdf-document",
              "pdf/create-pdf-booklet"
            ]
          },
          {
            label: "Page Layout and Margins",
            doc: "pdf/page-layout-and-margins",
            items: [
              "pdf/add-margins-to-pdf-pages",
              "pdf/add-page-breaks-in-pdf",
              "pdf/resize-pdf-page-contents"
            ]
          },
          {
            label: "Page Management",
            doc: "pdf/page-management",
            items: [
              "pdf/append-pages-to-pdf",
              "pdf/delete-pages-from-pdf",
              "pdf/extract-pages-from-pdf",
              "pdf/insert-pages-into-pdf"
            ]
          },
          {
            label: "Merge PDF Files",
            doc: "pdf/page-merging",
            items: [
              "pdf/concatenate-pdf-files",
              "pdf/concatenate-two-files"
            ]
          },
          {
            label: "Split PDF Documents",
            doc: "pdf/splitting-pdf-documents",
            items: [
              "pdf/split-pdf-from-beginning",
              "pdf/split-pdf-into-single-pages",
              "pdf/split-pdf-to-end"
            ]
          }
        ]
      },
      {
        label: "PdfContentEditor Class",
        doc: "pdf/pdfcontenteditor-class",
        items: [
          {
            label: "Attachments",
            doc: "pdf/pdfcontenteditor-attachments",
            items: [
              "pdf/add-attachment",
              "pdf/remove-attachments"
            ]
          },
          {
            label: "Document Actions",
            doc: "pdf/pdfcontenteditor-document-actions",
            items: [
              "pdf/add-document-action",
              "pdf/remove-open-action"
            ]
          },
          "pdf/pdfcontenteditor-image-operations",
          "pdf/pdfcontenteditor-multimedia",
          {
            label: "Stamps Management",
            doc: "pdf/pdfcontenteditor-stamps-management",
            items: [
              "pdf/add-rubber-stamp",
              "pdf/list-stamps"
            ]
          },
          {
            label: "Text Operations",
            doc: "pdf/pdfcontenteditor-text-operations",
            items: [
              "pdf/replace-text-simple",
              "pdf/replace-text-with-state"
            ]
          },
          {
            label: "Viewer Preferences",
            doc: "pdf/pdfcontenteditor-viewer-preferences",
            items: [
              "pdf/get-viewer-preferences",
              "pdf/change-viewer-preferences"
            ]
          }
        ]
      },
      {
        label: "PdfAnnotationEditor Class",
        doc: "pdf/pdfannotationeditor-class",
        items: [
          {
            label: "Add, Delete and Get Annotation",
            doc: "pdf/pdfannotationeditor-class/add-delete-and-get-annotation",
            items: [
              "pdf/pdfannotationeditor-class/text-based-annotations",
              "pdf/pdfannotationeditor-class/markup-annotations",
              "pdf/pdfannotationeditor-class/interactive-annotations",
              "pdf/pdfannotationeditor-class/shape-annotations",
              "pdf/pdfannotationeditor-class/security-annotations",
              "pdf/pdfannotationeditor-class/watermark-annotations"
            ]
          },
          "pdf/pdfannotationeditor-class/import-export-annotations"
        ]
      },
      {
        label: "PdfFileSignature Class",
        doc: "pdf/pdffilesignature-class",
        items: [
          "pdf/pdf-signing",
          "pdf/pdf-certification",
          "pdf/signature-extraction",
          "pdf/signature-information",
          "pdf/signature-integrity-checks",
          "pdf/signature-management",
          "pdf/signature-verification",
          "pdf/usage-rights-management"
        ]
      },
      {
        label: "PdfFileInfo Class",
        doc: "pdf/pdffileinfo-class",
        items: [
          {
            label: "Document Properties",
            doc: "pdf/document-properties",
            items: [
              "pdf/get-document-privileges",
              "pdf/get-pdf-version"
            ]
          },
          {
            label: "Page Information",
            doc: "pdf/page-information",
            items: [
              "pdf/get-page-info",
              "pdf/get-page-offset"
            ]
          },
          {
            label: "PDF Metadata",
            doc: "pdf/pdf-metadata",
            items: [
              "pdf/clear-pdf-metadata",
              "pdf/get-pdf-metadata",
              "pdf/save-metadata-with-xmp",
              "pdf/set-pdf-metadata"
            ]
          }
        ]
      },
      {
        label: "PdfFileSecurity Class",
        doc: "pdf/pdffilesecurity-class",
        items: [
          "pdf/change-password",
          "pdf/decrypt-pdf-file",
          "pdf/encrypt-pdf-file",
          "pdf/set-privileges"
        ]
      },
      "pdf/pdfviewer-class",
      {
        label: "Form Class",
        doc: "pdf/form-class",
        items: [
          {
            label: "Exporting Form Data",
            doc: "pdf/exporting-form-data",
            items: [
              "pdf/export-to-fdf",
              "pdf/export-to-xfdf",
              "pdf/export-to-xml"
            ]
          },
          {
            label: "Importing Form Data",
            doc: "pdf/importing-form-data",
            items: [
              "pdf/import-fdf-data",
              "pdf/import-xfdf-data",
              "pdf/import-xml-data"
            ]
          },
          {
            label: "Filling Form Fields",
            doc: "pdf/filling-form-fields",
            items: [
              "pdf/fill-text-fields",
              "pdf/fill-check-box-fields",
              "pdf/fill-radio-button-fields",
              "pdf/fill-list-box",
              "pdf/fill-barcode-fields",
              "pdf/fill-fields-by-name-and-value"
            ]
          },
          "pdf/button-fields-and-images",
          {
            label: "Managing Form Fields",
            doc: "pdf/managing-form-fields",
            items: [
              "pdf/flatten-all-fields",
              "pdf/rename-form-fields"
            ]
          },
          "pdf/reading-form-values"
        ]
      },
      {
        label: "FormEditor Class",
        doc: "pdf/formeditor-class",
        items: [
          {
            label: "Creating Form Fields",
            doc: "pdf/creating-form-field",
            items: [
              "pdf/create-textbox-field",
              "pdf/create-checkbox-field",
              "pdf/create-combobox-field",
              "pdf/create-listbox-field",
              "pdf/create-radiobutton-field",
              "pdf/create-submit-button"
            ]
          },
          {
            label: "Modifying Form Fields",
            doc: "pdf/modifying-form-fields",
            items: [
              "pdf/add-list-item",
              "pdf/del-list-item",
              "pdf/move-field",
              "pdf/remove-field",
              "pdf/rename-field",
              "pdf/single-to-multiple",
              "pdf/copy-inner-field",
              "pdf/copy-outer-field"
            ]
          },
          {
            label: "Customizing Field Appearance",
            doc: "pdf/customizing-field-appearance",
            items: [
              "pdf/decorate-field",
              "pdf/set-field-alignment",
              "pdf/set-field-alignment-vertical",
              "pdf/set-field-appearance",
              "pdf/set-field-limit",
              "pdf/set-field-comb-number"
            ]
          },
          {
            label: "Adding Scripts and Submit Actions",
            doc: "pdf/adding-scripts-and-submit-actions",
            items: [
              "pdf/set-field-script",
              "pdf/set-submit-url",
              "pdf/set-submit-flag",
              "pdf/remove-field-action"
            ]
          }
        ]
      },
      "pdf/stamp-class",
      {
        label: "PdfFileStamp Class",
        doc: "pdf/pdffilestamp-class",
        items: [
          "pdf/add-footer",
          "pdf/add-header",
          "pdf/page-number",
          "pdf/add-stamp"
        ]
      }
    ]
  },
  "pdf/faq"
]});
