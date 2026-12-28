import { defineConfig } from "vitepress";
import { transformerNotationMap } from "@shikijs/transformers";
import llmstxt from "vitepress-plugin-llms";
import { copyOrDownloadAsMarkdownButtons } from "vitepress-plugin-llms";

// https://vitepress.dev/reference/site-config
export default defineConfig({
  srcExclude: ["hnpedia/**"],
  vite: {
    plugins: [
      llmstxt({
        excludeIndexPage: false,
        customLLMsTxtTemplate: `# {title}

{description}

{details}

## Table of Contents

- [menu & about](/index.md)

{toc}
`,
      }),
    ],
  },
  title: "Hacknet.wiki",
  description: "Hacknet (Extension) 文档中心",
  lang: "zh-CN",
  lastUpdated: true,
  cleanUrls: true,
  sitemap: {
    hostname: "https://hacknet.wiki",
  },
  themeConfig: {
    outline: "deep",
    footer: {
      message: `Documentation is licensed under the CC BY-NC-SA 4.0 License.`,
      copyright: "Copyright © 2025 FBIK. All rights reserved.",
    },
    // https://vitepress.dev/reference/default-theme-config
    nav: [
      { text: "主页", link: "/" },
      { text: "Extension 教程", link: "/extension-tutorial/" },
      { text: "参考文档", link: "/reference/" },
      { text: "常见问题", link: "/hnfaq" },
      {
        text: "Awesome",
        link: "https://hacknet.wiki/awesome/",
        target: "_blank",
        rel: "noopener",
      },
      {
        text: "关于",
        items: [
          {
            text: "行为准则",
            link: "https://github.com/UnHacknet/hacknet-wiki/blob/master/code_of_conduct.md",
          },
          {
            text: "贡献指南",
            link: "https://github.com/UnHacknet/hacknet-wiki/blob/master/contributing.md",
          },
        ],
      },
    ],
    search: {
      provider: "local",
    },

    sidebar: {
      "/hnfaq": [],
      "/extension-tutorial/": [
        {
          text: "Extension 教程",
          items: [
            { text: "介绍", link: "/extension-tutorial/" },
            { text: "准备工作", link: "/extension-tutorial/preparing" },
            { text: "项目结构", link: "/extension-tutorial/structure" },
            { text: "XML 注意事项", link: "/extension-tutorial/XMLNotice" },
          ],
        },
        {
          text: "Mission",
          items: [
            {
              text: "Mission",
              link: "/extension-tutorial/Mission",
            },
            {
              text: "MissionEmail",
              link: "/extension-tutorial/MissionEmail",
            },
            {
              text: "Goal",
              link: "/extension-tutorial/Goal",
            },
            {
              text: "NextMission",
              link: "/extension-tutorial/NextMission",
            },
            {
              text: "Posting",
              link: "/extension-tutorial/Posting",
            },
            {
              text: "MissionFunction",
              link: "/extension-tutorial/MissionFunction",
            },
            {
              text: "BranchMissions",
              link: "/extension-tutorial/BranchMissions",
            },
          ],
        },
        {
          text: "Flag",
          link: "/extension-tutorial/Flag",
        },
        {
          text: "Action",
          link: "/extension-tutorial/Action",
        },
        {
          text: "ExtensionInfo",
          link: "/extension-tutorial/ExtensionInfo",
        },
        {
          text: "ESequencer",
          link: "/extension-tutorial/ESequencer",
        },
        {
          text: "Logo",
          link: "/extension-tutorial/Logo",
        },
      ],
      "/reference/": [
        {
          text: "参考文档",
          items: [{ text: "Hacknet 参考", link: "/reference/" }],
        },
        {
          text: "Extension",
          items: [
            {
              text: "ExtensionInfo",
              link: "/reference/ExtensionInfo",
            },
            {
              text: "Logo",
              link: "/reference/Logo",
            },
            {
              text: "Action & Faction",
              items: [
                {
                  text: "Action",
                  link: "/reference/Action",
                },
                {
                  text: "ConditionalActions",
                  link: "/reference/ConditionalActions",
                },
                {
                  text: "Faction",
                  link: "/reference/Faction",
                },
              ],
            },
            {
              text: "Mission",
              items: [
                {
                  text: "Mission",
                  link: "/reference/Mission",
                },
                {
                  text: "Goal",
                  link: "/reference/Goal",
                },
                {
                  text: "MissionEmail",
                  link: "/reference/MissionEmail",
                },
                {
                  text: "BranchMissions",
                  link: "/reference/BranchMissions",
                },
                {
                  text: "MissionFunction",
                  link: "/reference/MissionFunction",
                },
              ],
            },
            {
              text: "HackerScripts",
              link: "/reference/HackerScripts",
            },
            {
              text: "占位符",
              link: "/reference/Placeholder",
            },
          ],
        },
      ],
    },

    socialLinks: [{ icon: "github", link: "https://github.com/UnHacknet/hacknet-wiki" }],
    editLink: {
      pattern: "https://github.com/UnHacknet/hacknet-wiki/blob/master/docs/:path",
      text: "在 GitHub 上查看或编辑此页",
    },
  },

  markdown: {
    codeTransformers: [
      // 通过变更diff高亮标记来让vitepress的xml代码片段支持diff高亮
      // 参考：https://juejin.cn/post/7475597817010503692
      transformerNotationMap({
        classMap: { add: "diff add", del: "diff remove" },
        classActivePre: "has-diff",
        matchAlgorithm: "v3",
      }),
    ],
    image: {
      lazyLoad: true,
    },
    config(md) {
      md.use(copyOrDownloadAsMarkdownButtons);
    },
  },
});
