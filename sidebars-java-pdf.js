const chapters = [
  {
    label: "Overview",
    landing: "overview",
    children: ["supported-file-formats", "key-features", "system-requirements", "installation", "licensing", "technical-support"]
  },
  {
    label: "Get Started",
    landing: "get-started",
    children: ["hello-world-example", "complex-pdf-example"]
  },
  {
    label: "Basic Operations",
    landing: "basic-operations",
    children: ["create-document", "open-pdf-document", "save-pdf-document", "merge-pdf", "split-pdf", "protect-pdf-file"]
  },
  {
    label: "Converting Documents",
    landing: "converting",
    children: [
      "convert-pdf-to-word",
      "convert-pdf-to-excel",
      "convert-pdf-to-powerpoint",
      "convert-html-to-pdf",
      "convert-pdf-to-html",
      "convert-images-format-to-pdf",
      "convert-pdf-to-images-format",
      "convert-other-files-to-pdf",
      "convert-pdf-to-other-files",
      "convert-pdf-to-pdf_x",
      "convert-pdf_x-to-pdf"
    ]
  }
];

module.exports = async function generateJavaSidebar(args) {
  const generated = await args.defaultSidebarItemsGenerator(args);
  if (args.item.dirName !== "pdf" || args.version.versionName !== "current") {
    return generated;
  }

  const docs = new Map(generated.filter(item => item.type === "doc").map(item => [item.id, item]));
  const grouped = new Set();
  const categories = [];
  for (const chapter of chapters) {
    const landing = docs.get(`pdf/${chapter.landing}`);
    const children = chapter.children.map(slug => docs.get(`pdf/${slug}`)).filter(Boolean);
    if (!landing || children.length === 0) continue;

    grouped.add(landing.id);
    for (const child of children) grouped.add(child.id);
    categories.push({
      type: "category",
      key: landing.key,
      label: chapter.label,
      link: {type: "doc", id: landing.id},
      items: children
    });
  }

  return [...categories, ...generated.filter(item => item.type !== "doc" || !grouped.has(item.id))];
};
