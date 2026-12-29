// @ts-check

const fs = require("fs");
const path = require("path");
const createChapterSidebar = require("./sidebars-chapters");
const cellsChapters = require("./sidebars-cells-chapters.json");
const emailChapters = require("./sidebars-email-chapters.json");
const wordsChapters = require("./sidebars-words-chapters.json");
const noteNetChapters = require("./sidebars-note-net-chapters.json");
const ocrNetChapters = require("./sidebars-ocr-net-chapters.json");
const fontNetChapters = require("./sidebars-font-net-chapters.json");
const pubNetChapters = require("./sidebars-pub-net-chapters.json");
const drawingNetChapters = require("./sidebars-drawing-net-chapters.json");
const pageNetChapters = require("./sidebars-page-net-chapters.json");
const financeNetChapters = require("./sidebars-finance-net-chapters.json");
const noteJavaChapters = require("./sidebars-note-java-chapters.json");
const ocrJavaChapters = require("./sidebars-ocr-java-chapters.json");
const fontJavaChapters = require("./sidebars-font-java-chapters.json");
const pubJavaChapters = require("./sidebars-pub-java-chapters.json");
const pageJavaChapters = require("./sidebars-page-java-chapters.json");

const config = {
  title: "Conholdate.Total Documentation",
  tagline: "Aggregated .NET documentation prototype",
  url: "https://docs.conholdate.com",
  baseUrl: "/",
  favicon: "img/favicon.ico",
  organizationName: "conholdate",
  projectName: "docs.conholdate.com",
  customFields: {
    docsOwnerSearchApiUrl:
      process.env.DOCS_OWNER_SEARCH_API_URL ||
      "http://127.0.0.1:3022/api/search",
    docsRoutes: discoverDocsRoutes(__dirname)
  },
  onBrokenLinks: "warn",
  markdown: {
    hooks: {
      onBrokenMarkdownLinks: "warn"
    }
  },
  i18n: {
    defaultLocale: "en",
    locales: ["en", "es"],
    localeConfigs: {
      en: {
        label: "English",
        htmlLang: "en"
      },
      es: {
        label: "Español",
        htmlLang: "es"
      }
    }
  },
  presets: [
    [
      "classic",
      {
        docs: false,
        blog: false,
        theme: {
          customCss: require.resolve("./src/css/custom.css")
        }
      }
    ]
  ],
  plugins: [
    [
      "@docusaurus/plugin-content-docs",
      {
        id: "net",
        path: "docs-net",
        routeBasePath: "net",
        sidebarPath: require.resolve("./sidebars-net.js"),
        sidebarItemsGenerator: createChapterSidebar(
          {cells: cellsChapters.net, email: emailChapters.net, words: wordsChapters.net, note: noteNetChapters, ocr: ocrNetChapters, font: fontNetChapters, pub: pubNetChapters, drawing: drawingNetChapters, page: pageNetChapters, finance: financeNetChapters}
        ),
        lastVersion: "current",
        versions: {
          current: {
            label: "26.7.0",
            banner: "none",
            badge: false
          }
        },
        showLastUpdateAuthor: false,
        showLastUpdateTime: false
      }
    ],
    [
      "@docusaurus/plugin-content-docs",
      {
        id: "java",
        path: "docs-java",
        routeBasePath: "java",
        sidebarPath: require.resolve("./sidebars-java.js"),
        sidebarItemsGenerator: createChapterSidebar(
          {cells: cellsChapters.java, email: emailChapters.java, words: wordsChapters.java, note: noteJavaChapters, ocr: ocrJavaChapters, font: fontJavaChapters, pub: pubJavaChapters, page: pageJavaChapters},
          require("./sidebars-java-pdf")
        ),
        lastVersion: "current",
        versions: {
          current: {
            label: "26.7.0",
            banner: "none",
            badge: false
          }
        },
        showLastUpdateAuthor: false,
        showLastUpdateTime: false
      }
    ]
  ],
  themeConfig: {
    navbar: {
      title: "Conholdate.Total Docs",
      items: [
        {
          type: "search",
          position: "left",
          className: "docs-search-navbar"
        },
        {
          type: "custom-platformDropdown",
          position: "right"
        },
        {
          type: "custom-versionDropdown",
          position: "right",
          dropdownActiveClassDisabled: true
        },
        {
          type: "localeDropdown",
          position: "right"
        }
      ]
    },
    footer: {
      style: "light",
      copyright: `Copyright ${new Date().getFullYear()} Conholdate.`
    },
    prism: {
      additionalLanguages: ["csharp", "java", "powershell", "bash", "docker"]
    }
  }
};

function discoverDocsRoutes(rootDir) {
  const routes = new Set();
  discoverCurrentDocsRoutes(rootDir, routes);
  discoverVersionedDocsRoutes(rootDir, routes);
  return Array.from(routes).sort();
}

function discoverCurrentDocsRoutes(rootDir, routes) {
  fs.readdirSync(rootDir, {withFileTypes: true})
    .filter((entry) => entry.isDirectory() && entry.name.startsWith("docs-"))
    .forEach((entry) => {
      const platform = entry.name.slice("docs-".length);
      collectMdxRoutes(path.join(rootDir, entry.name), `/${platform}`, routes);
    });
}

function discoverVersionedDocsRoutes(rootDir, routes) {
  fs.readdirSync(rootDir, {withFileTypes: true})
    .filter((entry) => entry.isDirectory() && entry.name.endsWith("_versioned_docs"))
    .forEach((entry) => {
      const platform = entry.name.replace(/_versioned_docs$/, "");
      const versionedDocsRoot = path.join(rootDir, entry.name);
      fs.readdirSync(versionedDocsRoot, {withFileTypes: true})
        .filter((versionEntry) => versionEntry.isDirectory() && versionEntry.name.startsWith("version-"))
        .forEach((versionEntry) => {
          const version = versionEntry.name.slice("version-".length);
          collectMdxRoutes(
            path.join(versionedDocsRoot, versionEntry.name),
            `/${platform}/${version}`,
            routes
          );
        });
    });
}

function collectMdxRoutes(root, routePrefix, routes, baseRoot = root) {
  if (!fs.existsSync(root)) {
    return;
  }

  fs.readdirSync(root, {withFileTypes: true}).forEach((entry) => {
    const absolute = path.join(root, entry.name);
    if (entry.isDirectory()) {
      collectMdxRoutes(absolute, routePrefix, routes, baseRoot);
      return;
    }
    if (!entry.isFile() || !entry.name.endsWith(".mdx")) {
      return;
    }

    const relative = path
      .relative(baseRoot, absolute)
      .replace(/\\/g, "/")
      .replace(/\.mdx$/, "")
      .replace(/\/index$/, "");
    const route = `${routePrefix}/${relative}`.replace(/\/+$/, "");
    routes.add(route || routePrefix);
  });
}

module.exports = config;
