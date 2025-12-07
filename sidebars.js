// // @ts-check

// // This runs in Node.js - Don't use client-side code here (browser APIs, JSX...)

// /**
//  * Creating a sidebar enables you to:
//  - create an ordered group of docs
//  - render a sidebar for each doc of that group
//  - provide next/previous navigation

//  The sidebars can be generated from the filesystem, or explicitly defined here.

//  Create as many sidebars as you want.

//  @type {import('@docusaurus/plugin-content-docs').SidebarsConfig}
//  */
// const sidebars = {
//   // By default, Docusaurus generates a sidebar from the docs folder structure
//   tutorialSidebar: [
//     'intro',
//     'hello',
//     {
//       type: 'category',
//       label: 'Tutorial',
//       items: ['tutorial-basics/create-a-a-document', 'tutorial-basics/create-a-blog-post', 'tutorial-basics/create-a-page', 'tutorial-basics/deploy-your-site', 'tutorial-basics/markdown-features'],
//     },
//   ],

//   // But you can create a sidebar manually
//   /*
//   tutorialSidebar: [
//     'intro',
//     'hello',
//     {
//       type: 'category',
//       label: 'Tutorial',
//       items: ['tutorial-basics/create-a-document'],
//     },
//   ],
//    */
// };

// export default sidebars;

// @ts-check

// This runs in Node.js - Don't use client-side code here (browser APIs, JSX...)

 /**
  * Creating a sidebar enables you to:
  * - create an ordered group of docs
  * - render a sidebar for each doc of that group
  * - provide next/previous navigation
  *
  * The sidebars can be generated from the filesystem, or explicitly defined here.
  *
  * Create as many sidebars as you want.
  *
  * @type {import('@docusaurus/plugin-content-docs').SidebarsConfig}
  */
const sidebars = {
  // Manual sidebar for your AI & Humanoid Robotics book
  tutorialSidebar: [
    'introduction',
    'course-overview',
    'module1-ros2',
    'module2-digital-twin',
    'module3-isaac',
    'module4-vla',
    'hardware-lab',
    'final-notes',
  ],
};

export default sidebars;
