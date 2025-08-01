// @ts-check
// `@type` JSDoc annotations allow editor autocompletion and type checking
// (when paired with `@ts-check`).
// See: https://docusaurus.io/docs/api/docusaurus-config

import {themes as prismThemes} from 'prism-react-renderer';

// This runs in Node.js - Don't use client-side code here (browser APIs, JSX...)

/** @type {import('@docusaurus/types').Config} */
const config = {
  // Update the title and tagline to reflect your project's identity.
  title: 'Xythum Docs',
  tagline: 'The official documentation for Xythum Protocol',
  favicon: 'img/logo.png', // You might want to update this with your own favicon.

  // Future flags, see https://docusaurus.io/docs/api/docusaurus-config#future
  future: {
    v4: true, // Improve compatibility with the upcoming Docusaurus v4
  },

  // Set the production url of your site here
  url: 'https://docs.xythum.io',
  // Set the /<baseUrl>/ pathname under which your site is served
  // For a subdomain like docs.xythum.io, the baseUrl should be '/'.
  baseUrl: '/',

  // Update these with your own GitHub organization and repository.
  organizationName: 'your-github-org', // Replace with your GitHub org/user name.
  projectName: 'xythum-docs', // Replace with your repo name.

  onBrokenLinks: 'throw',
  onBrokenMarkdownLinks: 'warn',

  // Even if you don't use internationalization, you can use this field to set
  // useful metadata like html lang. For example, if your site is Chinese, you
  // may want to replace "en" with "zh-Hans".
  i18n: {
    defaultLocale: 'en',
    locales: ['en'],
  },

  presets: [
    [
      'classic',
      /** @type {import('@docusaurus/preset-classic').Options} */
      ({
        docs: {
          sidebarPath: './sidebars.js',
          // New: Set the docs root path to '/'
          routeBasePath: '/',
          // Please change this to your repo.
          // Remove this to remove the "edit this page" links.
          editUrl:
            'https://github.com/your-github-org/xythum-docs/tree/main/', // Update this to your repo path.
        },
        blog: false, // The blog plugin has been disabled.
        // New: Disable the default pages plugin
        pages: false,
        theme: {
          customCss: './src/css/custom.css',
        },
      }),
    ],
  ],

  themeConfig:
    /** @type {import('@docusaurus/preset-classic').ThemeConfig} */
    ({
      // New: Configure color mode to be dark only.
      colorMode: {
        defaultMode: 'dark',
        disableSwitch: true,
        respectPrefersColorScheme: false,
      },
      // Replace with your project's social card
      image: 'img/logo.png', // You should create your own image for this.
      navbar: {
        // Change the navbar title to 'Xythum' or something similar.
        title: 'Xythum',
        // Update the logo info.
        logo: {
          alt: 'Xythum Logo',
          src: 'img/logo.png', // Make sure your logo file is in the `static/img` folder.
          // New: Add href to redirect to the main website when the logo is clicked.
          href: 'https://xythum.io',
        },
        items: [
          {
            type: 'docSidebar',
            sidebarId: 'xythumSidebar', // Corrected ID
            position: 'left',
            label: 'Docs', // Change 'Tutorial' to 'Docs'.
          },
          // The GitHub link has been removed from here.
        ],
      },
      footer: {
        style: 'dark',
        links: [
          {
            title: 'Docs',
            items: [
              {
                label: 'Getting Started',
                to: '/', // Updated the link to point to the new homepage.
              },
            ],
          },
          {
            title: 'Community',
            items: [
              {
                label: 'Website',
                href: 'https://xythum.io',
              },
              {
                label: 'Discord',
                href: 'https://discordapp.com/invite/your-discord-invite', // Add your Discord invite link.
              },
              {
                label: 'X',
                href: 'https://x.com/xythum', // Add your X (Twitter) handle.
              },
            ],
          },
          {
            title: 'More',
            items: [
              // The GitHub link is still here, but can be removed if desired.
              {
                label: 'GitHub',
                href: 'https://github.com/your-github-org/xythum-docs', // Update to your project's GitHub repo.
              },
            ],
          },
        ],
        copyright: `Copyright © ${new Date().getFullYear()} Xythum, Inc. Built with Docusaurus.`,
      },
      prism: {
        theme: prismThemes.github,
        darkTheme: prismThemes.dracula,
      },
    }),
};

export default config;