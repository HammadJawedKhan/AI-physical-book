const sidebars = {
  tutorialSidebar: [
    'introduction',
    'module1-ros2',
    'module2-digital-twin',
    'module3-isaac',
    'module4-vla',

    {
      type: 'category',
      label: 'Humanoid Basics',
      items: [
        'humanoid-basics/index',
        'humanoid-basics/sensors',
        'humanoid-basics/motors',
        'humanoid-basics/movement',
      ],
    },

    {
      type: 'category',
      label: 'AI Systems',
      items: [
        'ai-systems/index',
        'ai-systems/perception',
        'ai-systems/models',
        'ai-systems/llm-integration',
      ],
    },

    {
      type: 'category',
      label: 'Simulation',
      items: [
        'simulation/index',
        'simulation/gazebo',
      ],
    },

    {
      type: 'category',
      label: 'Projects',
      items: [
        'projects/index',
        'projects/mini-robot',
        'projects/ai-control',
      ],
    },
  ],
};

export default sidebars;
