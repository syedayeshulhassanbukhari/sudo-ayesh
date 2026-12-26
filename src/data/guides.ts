// Written guides, one page each at /guide/<slug>/. Text may contain [label](url) links.
export interface GuideSection {
  title: string;
  text?: string[];
  table?: { head: string[]; rows: string[][] };
  steps?: string[]; // numbered
  list?: string[];
  after?: string; // paragraph below the steps, list or table
}

export interface Guide {
  slug: string;
  title: string;
  description: string; // search result text
  intro: string;
  published: string;
  updated: string;
  image: string;
  imageAlt: string;
  keywords: string[];
  project: string; // slug of the project the guide belongs to
  sections: GuideSection[];
}

export const GUIDES: Guide[] = [
  {
    slug: 'connect-claude-to-roblox-studio',
    title: 'How to connect Claude to Roblox Studio',
    description:
      'Two ways to connect Claude, Cursor or Codex to Roblox Studio on Windows, step by step: the built-in Studio MCP server and FLEX Roblox MCP. With fixes for common problems.',
    intro:
      'Claude can read scripts, build and playtest in an open Roblox place. It needs an MCP server, a small program that passes requests between Claude and Studio. There are two ways to set one up on Windows: the server built into Studio, or FLEX Roblox MCP. Both also work with Cursor, Codex, VS Code and Gemini CLI.',
    published: '2026-12-26',
    updated: '2026-12-26',
    image: 'projectImages/flex-mcp/video.webp',
    imageAlt: 'A rainbow path with coins that an AI app built in Roblox Studio',
    keywords: ['connect Claude to Roblox Studio', 'Roblox Studio MCP server', 'Roblox MCP', 'FLEX Roblox MCP', 'Claude Code', 'Claude Desktop', 'Cursor', 'Codex'],
    project: 'flex-mcp',
    sections: [
      {
        title: 'Which one should you use?',
        table: {
          head: ['', 'Built into Studio', 'FLEX Roblox MCP'],
          rows: [
            ['Made by', 'Roblox', 'Ayesh Ul Hassan, open source'],
            ['Works on', 'Windows and Mac', 'Windows'],
            ['Install', 'Nothing to download', 'One setup file'],
            ['Best for', 'Basic work, and creating meshes, materials and avatars from text', 'Edits to several scripts at once, playtests with several players, profilers, models from Blender'],
          ],
        },
        after: 'If you are new to this, start with the built-in server.',
      },
      {
        title: 'Option 1: the built-in server',
        steps: [
          'Update Roblox Studio and open Assistant.',
          'Choose … > Manage MCP Servers.',
          'Turn on Enable Studio as MCP server.',
          'Open Quick connect and turn on Claude Code or Claude Desktop.',
          'Restart Claude. A green indicator in the same window shows that it is connected.',
        ],
        after: 'If your app is not in the list, install it and restart Studio. Source: [Roblox\'s guide to the Studio MCP server](https://create.roblox.com/docs/studio/mcp).',
      },
      {
        title: 'Option 2: FLEX Roblox MCP',
        steps: [
          'Download FLEX-MCP-Setup.exe from the [newest release on GitHub](https://github.com/syedayeshulhassanbukhari/FLEX-MCP/releases/latest) and double-click it. The file is not signed, so Windows may ask first: choose More info, then Run anyway.',
          'Press Enter to add FLEX to every AI app on the PC, or type the numbers of the ones you want.',
          'Close Studio and Claude completely, then open them again.',
          'In Studio, open Plugins > FLEX MCP. The panel says Connected.',
        ],
      },
      {
        title: 'Try a first request',
        text: ['Open a test place and ask Claude:'],
        list: [
          '"List the scripts in this place and say what each one does."',
          '"Add a part that gives the player 10 coins when touched, then playtest it."',
        ],
      },
      {
        title: 'If it does not connect',
        list: [
          'Restart both Studio and Claude. This fixes most cases.',
          'Claude does not list the tools: close it completely, also in the system tray, and open it again.',
          'FLEX says Offline: start Claude first, then press Connect.',
          'FLEX stays on Connecting: allow the plugin to use localhost in Plugins > Manage Plugins.',
          'Still not working: press Check my setup in the FLEX panel. It names the problem and the fix.',
        ],
      },
      {
        title: 'Is it safe?',
        text: [
          'Claude can change anything in the open place, and Roblox\'s own server can also open your other places. Save before big changes, test in a copy first, and never paste API keys into the chat.',
        ],
      },
    ],
  },
];
