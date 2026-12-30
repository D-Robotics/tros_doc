// @ts-check
// `@type` JSDoc annotations allow editor autocompletion and type checking
// (when paired with `@ts-check`).
// There are various equivalent ways to declare your Docusaurus config.
// See: https://docusaurus.io/docs/api/docusaurus-config

import { themes as prismThemes } from "prism-react-renderer";
import remarkDirective from "remark-directive";
import remarkDocScope from "./src/remark/remark-doc-scope.js";
import rehypeWrapTables from "./src/rehype/rehype-wrap-tables.js";

const guajiAssistantOrigin = process.env.GUAJI_ASSISTANT_ORIGIN?.trim();

const buildProduct = process.env.DOC_BUILD_PRODUCT?.trim() || "";
const buildVersion = process.env.DOC_BUILD_VERSION?.trim() || "";
const COPYRIGHT_START_YEAR = 2024;
const currentYear = new Date().getFullYear();
const copyrightYearLabel =
  currentYear > COPYRIGHT_START_YEAR
    ? `${COPYRIGHT_START_YEAR}-${currentYear}`
    : `${COPYRIGHT_START_YEAR}`;

const localePrefix = process.env.DOCUSAURUS_CURRENT_LOCALE === "en" ? "/en" : "";

/** @type {import('@docusaurus/types').Config} */
const config = {
  title:
    process.env.DOCUSAURUS_CURRENT_LOCALE === "en"
      ? "TROS User Manual"
      : "TROS 用户手册",
  // tagline: 'Dinosaurs are cool',
  favicon: "img/logo.png",
  // Set the production url of your site here
  url: "https://developer.d-robotics.cc",
  // Set the /<baseUrl>/ pathname under which your site is served
  // For GitHub pages deployment, it is often '/<projectName>/'
  baseUrl: "/tros_doc/",

  // GitHub pages deployment config.
  // If you aren't using GitHub pages, you don't need these.
  organizationName: "D-Robotics", // Usually your GitHub org/user name.
  projectName: "tros_doc", // Usually your repo name.

  // onBrokenLinks: 'throw',

  //add by xgs for build reduce bug
  onBrokenLinks: "warn", // 或 'ignore'
  onBrokenMarkdownLinks: "warn",
  customFields: {
    docBuildScope:
      process.env.DOC_BUILD_PRODUCT?.trim() && process.env.DOC_BUILD_VERSION?.trim()
        ? {
            enabled: true,
            product: process.env.DOC_BUILD_PRODUCT.trim(),
            version: process.env.DOC_BUILD_VERSION.trim(),
          }
        : null,

    feedbackFloat: {
      enabled: false,
          questionnaireUrl: "https://horizonrobotics.feishu.cn/share/base/form/shrcnLQ9OfYQO03cebdkNfOmkCh",
          questionnaireUrlByLocale: {
            "zh-Hans": "https://horizonrobotics.feishu.cn/share/base/form/shrcnLQ9OfYQO03cebdkNfOmkCh",
            en: "https://horizonrobotics.feishu.cn/share/base/form/shrcnrLwiznJOrzZkV75fYD92He",
      },
      // 站点内路径规则（基于 baseUrl 之后的路径）：
      // - "/*" 匹配全部页面（中英文均生效）
      showOnPathRules: ["/*"],
      hideOnPathRules: [],
    },
},

  //add vy xgs for analysis
  scripts: [
    {
      src: "https://hm.baidu.com/hm.js?24dd63cad43b63889ea6bede5fd1ab9e",
      async: true,
    },
    // Dify Chatbot Configuration

    {
      src: `/tros_doc${localePrefix}/js/umami-events.js`,
      async: true,
    },

  ],

  headTags: [
    {
      tagName: "script",
      attributes: {
        defer: "defer",
        src: "https://cloud.umami.is/script.js",
        "data-website-id": "b0c771b8-947e-4fa4-8880-606ecab89c36",
      },
    },
  ],
  // add by xgs for translate
  i18n: {
    defaultLocale: "zh-Hans",
    locales: ["zh-Hans", "en"],
    localeConfigs: {
      en: {
        label: "EN",
      },
      "zh-Hans": {
        label: "CN",
      },
    },
  },

  presets: [
    [
      "classic",
      /** @type {import('@docusaurus/preset-classic').Options} */
      ({
        docs: {
          routeBasePath: "/", // 修改默认文档路径
          sidebarPath: "./sidebars.js",
          showLastUpdateTime: true,
          // DocScope 必须在 Docusaurus 内置的 headings / toc 之前执行：
          // 产品站构建时整块剥掉不属于该产品的小节，否则目录（右侧 On this page）
          // 仍会列出这些已被剥掉的小节，页面上留下点不开的锚点。
          beforeDefaultRemarkPlugins: [remarkDirective, remarkDocScope],
          rehypePlugins: [rehypeWrapTables],
        },
        blog: { showReadingTime: true },
        pages: { exclude: ["/imager/**", "**/dl/**"] },
        theme: { customCss: "./src/css/custom.css" },
        sitemap: { lastmod: "date" },
      }),
    ],
  ],
  plugins:  [['@d-robotics/docusaurus-plugin-guaji', guajiAssistantOrigin ? { assistantOrigin: guajiAssistantOrigin } : {}],
    require.resolve("./src/plugins/sidebar-scope-config-plugin"),
    require.resolve("docusaurus-plugin-image-zoom"),
    [
      "docusaurus-plugin-copy-page-button",
      {
        // Match the requested dropdown actions in screenshot.
        enabledActions: ["copy", "view", "claude"],
        // Static .md routes are incompatible with OSS "append /index.html" rules.
        generateMarkdownRoutes: false,
      },
    ],
  ],
  markdown: {
    mermaid: true,
  },
  themeConfig:
    /** @type {import('@docusaurus/preset-classic').ThemeConfig} */
    ({
      // Replace with your project's social card
      image: "img/docusaurus-social-card.jpg",
      // ✅ 新增：支持 h2 ~ h5 add by xgs for table of contents
    tableOfContents: {
      minHeadingLevel: 2,
      maxHeadingLevel: 5,
    },
      navbar: {
        title: "D-Robotics",
        logo: {
          alt: "地瓜 logo",
          src: "img/logo.png",
          href: "https://d-robotics.cc/", // 修改为文档根路径
        },
        items: [
          {
            type: "custom-DocScopeSelectors",
            position: "left",
          },
          // {
          //   type: "docSidebar",
          //   sidebarId: "tutorialSidebar",
          //   position: "left",
          //   label: "Model Zoo",
          // },
          // add by xgs for S100_doc 2025 年 4 月 21 日 16:34:51 新增S100_doc npm install 去新增插件
          // {
          //   to: '/docs_s/',  // 与routeBasePath保持一致
          //   label: 'RDK S Series',
          //   position: 'left',
          //   // activeBaseRegex: '/docs_s/',
          // },
          // {
          //   type: "docSidebar",
          //   sidebarId: "tutorialSidebar",
          //   docsPluginId: "docs_s",
          //   position: "left",
          //   label: "RDK S100",
          // },

          {
            href: (() => {
              if (process.env.DOCUSAURUS_CURRENT_LOCALE === "en") {
                return "https://developer.d-robotics.cc/en";
              }
              return "https://developer.d-robotics.cc/";
            })(),
            label: "Community",
            position: "left",
          },

          {
            href: "https://github.com/D-Robotics",
            label: "GitHub",
            position: "right",
            className: "navbar-github-link",
          },
          {
            type: "search",
            position: "right",
          },
          // add by xgs for translate show
          {
            type: "localeDropdown",
            position: "right",
            className: "navbar-locale-switch",
          },
        ],
      },
      footer: {
        style: "dark",
        links: [
          {
            title: "友情链接",
            items: [
              {
                label: "古月居",
                href: "https://www.guyuehome.com/",
              },
            ],
          },
          {
            title: "联系我们",
            items: [
              {
                label: "GitHub",
                href: "https://github.com/D-Robotics",
              },
              {
                label: "Bilibili",
                href: (() => {
                  if (process.env.DOCUSAURUS_CURRENT_LOCALE === "en") {
                    return "https://www.youtube.com/@D-Robotics";
                  }
                  return "https://space.bilibili.com/437998606";
                })(),
              },
            ],
          },
        ],
        copyright: `Copyright © ${copyrightYearLabel} D-Robotics.`,
      },
      prism: {
        theme: prismThemes.github,
        darkTheme: prismThemes.dracula,
      },
      zoom: {
        selector: ".markdown img",
        background: {
          light: "rgb(255, 255, 255)",
          dark: "rgb(50, 50, 50)",
        },
        config: {
          margin: 24,
          scrollOffset: 80,
        },
      },
      algolia: {
        appId: process.env.ALGOLIA_APP_ID || "1VU781LYTV",
        apiKey: process.env.ALGOLIA_SEARCH_API_KEY || "fb65c6e54a52ce6fba0645bd2630e79b",
        indexName: process.env.ALGOLIA_INDEX_NAME || "tros_doc",
        contextualSearch: true,
        searchPagePath: "search",
        // 本站无结果时给一条「在全部手册中搜索」，落到资料中心（联邦索引覆盖 18 个站）。
        getMissingResultsUrl: ({ query }) => {
          const isEn =
            typeof window !== "undefined" &&
            /\/en(\/|$)/.test(window.location.pathname);
          const base = isEn ? "/rdk_doc_center/en/" : "/rdk_doc_center/";
          return `${base}?q=${encodeURIComponent(query || "")}`;
        },
      },
    }),
  themes: ["@docusaurus/theme-mermaid"],
};

export default config;
