// @ts-check

/**
 * @type {import('@docusaurus/plugin-content-docs').SidebarsConfig}
 */
const sidebars = {
  // We'll call your main sidebar 'xythumSidebar'.
  // You can change this ID, but if you do, remember to update docusaurus.config.js
  // where it says `sidebarId: 'tutorialSidebar'`.
  xythumSidebar: [
    {
      type: 'doc',
      id: 'xythum-docs', // The main starting page of your docs
      label: 'Welcome to Xythum Docs',
    },
    {
      type: 'category',
      label: 'Darkpool PROTOCOL',
      collapsed: false, // Keep this open by default
      items: [
        {
          type: 'category',
          label: 'Darkpool Derivatives',
          items: [
            'Darkpool-PROTOCOL/darkpool-derivatives/future-darkpool-derivative-products',
            {
              type: 'category',
              label: 'Darkpool Gateway for RISEchain',
              items: [
                'Darkpool-PROTOCOL/darkpool-derivatives/Darkpool Gateway for RISEchain/hybrid-dark-pool-ris-gateway',
              ],
            },
            {
              type: 'category',
              label: 'Realtime CDP',
              items: [
                'Darkpool-PROTOCOL/darkpool-derivatives/Realtime CDP/Realtime CDP platform (1) 23c074fb39f68029964ad421d8106b76',
              ],
            },
            {
              type: 'category',
              label: 'Scalable Perp and Clob Design',
              items: [
                'Darkpool-PROTOCOL/darkpool-derivatives/Scalable Perp and Clob Design/Scalable perpetual and-options-cLOB-based-design',
              ],
            },
          ],
        },
        {
          type: 'category',
          label: 'Defi Gateway',
          items: [
            'Darkpool-PROTOCOL/defi-gateway/business-model-revenue-streams-2',
            'Darkpool-PROTOCOL/defi-gateway/dark-pool-defi-gateway',
            'Darkpool-PROTOCOL/defi-gateway/executive-summary',
            'Darkpool-PROTOCOL/defi-gateway/future-growth-market-sizing',
            'Darkpool-PROTOCOL/defi-gateway/gtm-strategy-user-acquisition',
            'Darkpool-PROTOCOL/defi-gateway/kpi-and-financial-projections',
            'Darkpool-PROTOCOL/defi-gateway/product-roadmap-2025-2030',
            'Darkpool-PROTOCOL/defi-gateway/technical-spec',
            'Darkpool-PROTOCOL/defi-gateway/use-cases-and-target-audience',
          ],
        },
        {
          type: 'category',
          label: 'Interchain Protocol',
          items: [
            'Darkpool-PROTOCOL/interchain-protocol/hyper-efficient-interchain-messaging',
            {
              type: 'category',
              label: 'Business, Execution & GTM',
              items: [
                'Darkpool-PROTOCOL/interchain-protocol/Buisness,Execution&GTM/bridging-bitcoin-to-dexes',
                'Darkpool-PROTOCOL/interchain-protocol/Buisness,Execution&GTM/bringing-bitcoin-to-uniswap',
                'Darkpool-PROTOCOL/interchain-protocol/Buisness,Execution&GTM/business-model-revenue-streams-2',
                'Darkpool-PROTOCOL/interchain-protocol/Buisness,Execution&GTM/comparison',
                'Darkpool-PROTOCOL/interchain-protocol/Buisness,Execution&GTM/financial-projections',
                'Darkpool-PROTOCOL/interchain-protocol/Buisness,Execution&GTM/go-to-market-strategy',
                'Darkpool-PROTOCOL/interchain-protocol/Buisness,Execution&GTM/market-overview',
                'Darkpool-PROTOCOL/interchain-protocol/Buisness,Execution&GTM/market-sizing-and-future-growth',
                'Darkpool-PROTOCOL/interchain-protocol/Buisness,Execution&GTM/node-ecosystem-incentives',
                'Darkpool-PROTOCOL/interchain-protocol/Buisness,Execution&GTM/potential-strategic-partnerships',
                'Darkpool-PROTOCOL/interchain-protocol/Buisness,Execution&GTM/product-roadmap-and-milestones',
                'Darkpool-PROTOCOL/interchain-protocol/Buisness,Execution&GTM/use-cases-target-audience-deep-dive',
                'Darkpool-PROTOCOL/interchain-protocol/Buisness,Execution&GTM/xythum-roadmap-and-plan-of-action',
                'Darkpool-PROTOCOL/interchain-protocol/Buisness,Execution&GTM/xythum-target-audience',
              ],
            },
            {
              type: 'category',
              label: 'Protocol and Team',
              items: [
                'Darkpool-PROTOCOL/interchain-protocol/Protocol_and_Team/architecture',
                'Darkpool-PROTOCOL/interchain-protocol/Protocol_and_Team/asset-and-context-transfers',
                'Darkpool-PROTOCOL/interchain-protocol/Protocol_and_Team/communication-between-nodes',
                'Darkpool-PROTOCOL/interchain-protocol/Protocol_and_Team/executive-summary-1',
                'Darkpool-PROTOCOL/interchain-protocol/Protocol_and_Team/governance-model',
                'Darkpool-PROTOCOL/interchain-protocol/Protocol_and_Team/mvp-stats-1',
                'Darkpool-PROTOCOL/interchain-protocol/Protocol_and_Team/reward-and-taxation',
                'Darkpool-PROTOCOL/interchain-protocol/Protocol_and_Team/team-experience-background-1',
                'Darkpool-PROTOCOL/interchain-protocol/Protocol_and_Team/ui-steps',
                'Darkpool-PROTOCOL/interchain-protocol/Protocol_and_Team/why-and-hows-of-obtc',
                'Darkpool-PROTOCOL/interchain-protocol/Protocol_and_Team/xythum-comparison-report',
              ],
            },
          ],
        },
        {
          type: 'category',
          label: 'Layer2',
          items: [
            'Darkpool-PROTOCOL/layer2/darkpool-layer2-encrypted-mempool',
            {
              type: 'category',
              label: 'BNB Chain',
              items: [
                'Darkpool-PROTOCOL/layer2/BNB Chain/bnb-chain',
                'Darkpool-PROTOCOL/layer2/BNB Chain/xythum-l2-benchmarking-4',
              ],
            },
            {
              type: 'category',
              label: 'Execution',
              items: [
                'Darkpool-PROTOCOL/layer2/EXECUTION/execution-1',
              ],
            },
            {
              type: 'category',
              label: 'L2 Benchmarking',
              items: [
                'Darkpool-PROTOCOL/layer2/L2 Benchmarking/xythum-l2-benchmarking-1',
              ],
            },
            {
              type: 'category',
              label: 'MEV Resistant Rollup',
              items: [
                'Darkpool-PROTOCOL/layer2/MEV Resistant Rollup/mev-resistant-rollup',
              ],
            },
            {
              type: 'category',
              label: 'MEV in Space',
              items: [
                'Darkpool-PROTOCOL/layer2/MEV-IN-SPACE/mev-in-space-1',
              ],
            },
            {
              type: 'category',
              label: 'Xythum GTM',
              items: [
                'Darkpool-PROTOCOL/layer2/XYTHUM GTM/xythum-gtm-strategy-1',
              ],
            },
          ],
        },
      ],
    },
    {
      type: 'category',
      label: 'Pen Products',
      items: [
        'pen-products/xythum-instant-2-party-co-signed-channel',
      ],
    },
    {
      type: 'category',
      label: 'Protocol and Team',
      items: [
        'Protocol-AND-Team/executive-summary-2',
        'Protocol-AND-Team/governance-model-1',
        'Protocol-AND-Team/mvp-stats-2',
        'Protocol-AND-Team/team-experience-background-2',
      ],
    },
    {
      type: 'category',
      label: 'Tokenomics',
      items: [
        'TOKENOMICS/token-economics',
        'TOKENOMICS/xythum-tokenomics',
      ],
    },
    {
      type: 'category',
      label: 'Additional Resources',
      items: [
        'UTILS/fundraising-ask-and-investment-terms',
        'UTILS/seeking-incubation',
      ],
    },
  ],
};

export default sidebars;