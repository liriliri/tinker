import type { PluginCategory } from 'common/types'

export interface IMarketplacePlugin {
  id: string
  name: string
  description: string
  icon: string
  category?: PluginCategory
  locales?: Record<string, { name?: string; description?: string }>
}

export const marketplacePlugins: IMarketplacePlugin[] = [
  {
    id: 'tinker-2048',
    name: '2048',
    description: 'Join the numbers and get to the 2048 tile!',
    icon: 'tinker-2048.png',
    category: 'entertainment',
    locales: {
      'zh-CN': {
        name: '2048',
        description: '合并数字，冲向 2048 方块！',
      },
    },
  },
  {
    id: 'tinker-3d-viewer',
    name: '3D Viewer',
    description:
      'Preview and export 3D models (GLB, glTF, OBJ, FBX, STL, and more)',
    icon: 'tinker-3d-viewer.png',
    category: 'media',
    locales: {
      'zh-CN': {
        name: '3D 预览',
        description: '预览并导出 GLB、glTF、OBJ、FBX、STL 等 3D 模型',
      },
    },
  },
  {
    id: 'tinker-agent-notification',
    name: 'Agent Notification',
    description:
      'Configure notification sounds for coding agents like Claude, Cursor, and Codex',
    icon: 'tinker-agent-notification.png',
    category: 'dev',
    locales: {
      'zh-CN': {
        name: 'Agent 提示音',
        description: '为 Claude、Cursor、Codex 等编码 Agent 配置提示音',
      },
    },
  },
  {
    id: 'tinker-agent-pet',
    name: 'Agent Pet',
    description:
      'Browse, install, and run Petdex pets as an animated desktop companion',
    icon: 'tinker-agent-pet.png',
    category: 'entertainment',
    locales: {
      'zh-CN': {
        name: 'Agent 桌宠',
        description: '浏览 Petdex 宠物并在桌面启用动画桌宠',
      },
    },
  },
  {
    id: 'tinker-agent-skills',
    name: 'Agent Skills',
    description:
      'Browse and manage local agent skills for Claude, Codex, and more',
    icon: 'tinker-agent-skills.png',
    category: 'dev',
    locales: {
      'zh-CN': {
        name: 'Agent 技能',
        description: '浏览和管理 Claude、Codex 等本地 Agent 技能',
      },
    },
  },
  {
    id: 'tinker-ai-music',
    name: 'AI Music',
    description:
      'Local lyrics-to-song plugin for TINKER (ACE-Step via audio.cpp)',
    icon: 'tinker-ai-music.png',
    category: 'media',
    locales: {
      'zh-CN': {
        name: 'AI 音乐',
        description: '使用 ACE-Step 在本地根据风格与歌词生成带人声的歌曲',
      },
    },
  },
  {
    id: 'tinker-aquarium',
    name: 'Aquarium',
    description: 'Desktop aquarium fish tank simulation',
    icon: 'tinker-aquarium.png',
    category: 'entertainment',
    locales: {
      'zh-CN': {
        name: '水族箱',
        description: '桌面鱼缸模拟',
      },
    },
  },
  {
    id: 'tinker-asar',
    name: 'Asar Viewer',
    description: 'Browse and extract Electron asar archives',
    icon: 'tinker-asar.png',
    category: 'file',
    locales: {
      'zh-CN': {
        name: 'ASAR 查看器',
        description: '浏览并解压 Electron asar 文件',
      },
    },
  },
  {
    id: 'tinker-audio-transcriber',
    name: 'Audio Transcriber',
    description: 'Transcribe audio from long media files',
    icon: 'tinker-audio-transcriber.png',
    category: 'media',
    locales: {
      'zh-CN': {
        name: '音频转录',
        description: '将超长音频/影片音轨转写为文本',
      },
    },
  },
  {
    id: 'tinker-avd',
    name: 'AVD',
    description: 'List, start, and stop local Android Virtual Devices',
    icon: 'tinker-avd.png',
    category: 'dev',
    locales: {
      'zh-CN': {
        name: 'AVD 管理',
        description: '查找、启动和关闭本机 Android 虚拟设备',
      },
    },
  },
  {
    id: 'tinker-ball-maze',
    name: 'Ball Maze',
    description: 'Roll the ball through the maze and find the exit!',
    icon: 'tinker-ball-maze.png',
    category: 'entertainment',
    locales: {
      'zh-CN': {
        name: '滚球迷宫',
        description: '滚动小球穿越迷宫，找到出口！',
      },
    },
  },
  {
    id: 'tinker-battle-tank',
    name: 'Battle Tank',
    description:
      'Classic Battle City rebuilt in 3D — defend the eagle, upgrade your tank, outplay the AI.',
    icon: 'tinker-battle-tank.png',
    category: 'entertainment',
    locales: {
      'zh-CN': {
        name: '坦克大战',
        description:
          '经典坦克大战 3D 复刻——守护老鹰基地，升级坦克，与电脑敌军对战！',
      },
    },
  },
  {
    id: 'tinker-bg-remover',
    name: 'Background Remover',
    description: 'Remove image backgrounds locally with AI',
    icon: 'tinker-bg-remover.png',
    category: 'media',
    locales: {
      'zh-CN': {
        name: '抠图',
        description: '使用 AI 在本地移除图片背景',
      },
    },
  },
  {
    id: 'tinker-bilibili-downloader',
    name: 'Bilibili Downloader',
    description: 'Download Bilibili videos with quality selection',
    icon: 'tinker-bilibili-downloader.png',
    category: 'media',
    locales: {
      'zh-CN': {
        name: 'B站视频下载',
        description: '下载哔哩哔哩视频，支持画质选择',
      },
    },
  },
  {
    id: 'tinker-bongo-cat',
    name: 'Bongo Cat',
    description: 'Desktop pet that reacts to keyboard and mouse',
    icon: 'tinker-bongo-cat.png',
    category: 'entertainment',
    locales: {
      'zh-CN': {
        name: 'Bongo Cat',
        description: '跟随键盘与鼠标敲击的桌面猫咪',
      },
    },
  },
  {
    id: 'tinker-checkers',
    name: 'Checkers',
    description: 'Play English draughts against a friend or the computer.',
    icon: 'tinker-checkers.png',
    category: 'entertainment',
    locales: {
      'zh-CN': {
        name: '英式跳棋',
        description: '和朋友或电脑下一盘英式跳棋。',
      },
    },
  },
  {
    id: 'tinker-chess',
    name: 'Chess',
    description:
      'Play international chess against a friend or a thoughtful computer opponent.',
    icon: 'tinker-chess.png',
    category: 'entertainment',
    locales: {
      'zh-CN': {
        name: '国际象棋',
        description: '和朋友或电脑下一盘国际象棋。',
      },
    },
  },
  {
    id: 'tinker-chinese-chess',
    name: 'Chinese Chess',
    description:
      'Play Chinese chess against a friend or a thoughtful computer opponent.',
    icon: 'tinker-chinese-chess.png',
    category: 'entertainment',
    locales: {
      'zh-CN': {
        name: '中国象棋',
        description: '和朋友或电脑下一盘中国象棋。',
      },
    },
  },
  {
    id: 'tinker-clipboard-sync',
    name: 'Clipboard Sync',
    description: 'Sync clipboard between host and VM via shared files',
    icon: 'tinker-clipboard-sync.png',
    category: 'productivity',
    locales: {
      'zh-CN': {
        name: '剪贴板同步',
        description: '通过共享文件在宿主机和虚拟机之间同步剪贴板',
      },
    },
  },
  {
    id: 'tinker-coding-agent',
    name: 'Coding Agent',
    description: 'GUI coding agent for editing and coding tasks',
    icon: 'tinker-coding-agent.png',
    category: 'dev',
    locales: {
      'zh-CN': {
        name: '编程助手',
        description: '图形化编程助手，用于编辑与编码任务',
      },
    },
  },
  {
    id: 'tinker-color-bg',
    name: 'Color Background',
    description: 'Generate colorful abstract backgrounds',
    icon: 'tinker-color-bg.png',
    category: 'media',
    locales: {
      'zh-CN': {
        name: '炫彩背景',
        description: '生成彩色抽象背景图',
      },
    },
  },
  {
    id: 'tinker-cpu-ranking',
    name: 'CPU Ranking',
    description: 'Browse desktop and laptop CPU performance rankings',
    icon: 'tinker-cpu-ranking.png',
    category: 'system',
    locales: {
      'zh-CN': {
        name: 'CPU 天梯',
        description: '查看桌面与笔记本 CPU 性能天梯图',
      },
    },
  },
  {
    id: 'tinker-deepseek-harness',
    name: 'DeepSeek Harness',
    description: 'Run the DeepSeek Harness (dsh) web UI inside Tinker',
    icon: 'tinker-deepseek-harness.png',
    category: 'dev',
    locales: {
      'zh-CN': {
        name: 'DeepSeek Harness',
        description: '在 Tinker 内运行 DeepSeek Harness (dsh) Web 界面',
      },
    },
  },
  {
    id: 'tinker-dictionary',
    name: 'Dictionary',
    description: 'Look up word definitions and translations',
    icon: 'tinker-dictionary.png',
    category: 'productivity',
    locales: {
      'zh-CN': {
        name: '词典',
        description: '查询单词定义和翻译',
      },
    },
  },
  {
    id: 'tinker-dos',
    name: 'DOS',
    description: 'Run DOS programs and games',
    icon: 'tinker-dos.png',
    category: 'entertainment',
    locales: {
      'zh-CN': {
        name: 'DOS',
        description: '运行 DOS 程序与游戏',
      },
    },
  },
  {
    id: 'tinker-electron-debug',
    name: 'Electron Debug',
    description: 'Remote debugger for Electron applications',
    icon: 'tinker-electron-debug.png',
    category: 'dev',
    locales: {
      'zh-CN': {
        name: 'Electron 调试',
        description: '远程调试 Electron 应用',
      },
    },
  },
  {
    id: 'tinker-electron-screencast',
    name: 'Electron Screencast',
    description: 'LAN screencast server for remote Electron app control',
    icon: 'tinker-electron-screencast.png',
    category: 'dev',
    locales: {
      'zh-CN': {
        name: 'Electron 投屏',
        description: '局域网投屏服务，远程操控 Electron 应用',
      },
    },
  },
  {
    id: 'tinker-emoji',
    name: 'Emoji',
    description: 'Search and copy emojis quickly',
    icon: 'tinker-emoji.png',
    category: 'productivity',
    locales: {
      'zh-CN': {
        name: 'Emoji',
        description: '快速搜索并复制表情符号',
      },
    },
  },
  {
    id: 'tinker-exchange',
    name: 'Currency Exchange',
    description: 'Currency exchange rate calculator',
    icon: 'tinker-exchange.png',
    category: 'productivity',
    locales: {
      'zh-CN': {
        name: '汇率换算',
        description: '货币汇率计算器',
      },
    },
  },
  {
    id: 'tinker-game-music',
    name: 'Game Music',
    description: 'Browse and preview video game MIDI music from VGMusic',
    icon: 'tinker-game-music.png',
    category: 'entertainment',
    locales: {
      'zh-CN': {
        name: '游戏音乐',
        description: '浏览并试听 VGMusic 上的游戏 MIDI 音乐',
      },
    },
  },
  {
    id: 'tinker-gamepad',
    name: 'Gamepad',
    description: 'Test and visualize gamepad inputs',
    icon: 'tinker-gamepad.png',
    category: 'system',
    locales: {
      'zh-CN': {
        name: '手柄测试',
        description: '测试并可视化游戏手柄输入',
      },
    },
  },
  {
    id: 'tinker-gba',
    name: 'GBA',
    description: 'Play Game Boy Advance ROMs',
    icon: 'tinker-gba.png',
    category: 'entertainment',
    locales: {
      'zh-CN': {
        name: 'GBA',
        description: '运行 Game Boy Advance 游戏',
      },
    },
  },
  {
    id: 'tinker-geometry-fighter',
    name: 'Geometry Fighter',
    description:
      'Twin-stick geometry shooter — survive escalating swarms, chain multipliers, clear the grid!',
    icon: 'tinker-geometry-fighter.png',
    category: 'entertainment',
    locales: {
      'zh-CN': {
        name: '几何战机',
        description: '双摇杆几何射击——扛住越来越猛的敌潮，叠倍率清场！',
      },
    },
  },
  {
    id: 'tinker-gltf-optimizer',
    name: 'GLTF Optimizer',
    description:
      'Optimize GLB and GLTF models with Draco, WebP, and mesh simplify',
    icon: 'tinker-gltf-optimizer.png',
    category: 'media',
    locales: {
      'zh-CN': {
        name: 'GLTF 优化',
        description: '使用 Draco、WebP 和网格简化优化 GLB/GLTF 模型',
      },
    },
  },
  {
    id: 'tinker-gold-price',
    name: 'Gold Price',
    description: 'Query gold prices',
    icon: 'tinker-gold-price.png',
    category: 'productivity',
    locales: {
      'zh-CN': {
        name: '金价',
        description: '查询黄金价格',
      },
    },
  },
  {
    id: 'tinker-gomoku',
    name: 'Gomoku',
    description: 'Play five in a row against a friend or the computer.',
    icon: 'tinker-gomoku.png',
    category: 'entertainment',
    locales: {
      'zh-CN': {
        name: '五子棋',
        description: '和朋友或电脑对弈，连成五子即可获胜。',
      },
    },
  },
  {
    id: 'tinker-gpu-ranking',
    name: 'GPU Ranking',
    description: 'Browse desktop and laptop GPU performance rankings',
    icon: 'tinker-gpu-ranking.png',
    category: 'system',
    locales: {
      'zh-CN': {
        name: 'GPU 天梯',
        description: '查看桌面与笔记本 GPU 性能天梯图',
      },
    },
  },
  {
    id: 'tinker-hanzi-converter',
    name: 'Hanzi Converter',
    description: 'Chinese character tools for pinyin and conversion',
    icon: 'tinker-hanzi-converter.png',
    category: 'productivity',
    locales: {
      'zh-CN': {
        name: '汉字转换',
        description: '汉字拼音、大写金额、简繁转换工具',
      },
    },
  },
  {
    id: 'tinker-ip-info',
    name: 'IP Info',
    description: 'View LAN/public IP, latency and DNS exits',
    icon: 'tinker-ip-info.png',
    category: 'system',
    locales: {
      'zh-CN': {
        name: 'IP 信息',
        description: '查看本机/公网 IP、延迟与 DNS 出口',
      },
    },
  },
  {
    id: 'tinker-jigsaw',
    name: 'Jigsaw',
    description: 'Drag the pieces together until the picture is whole again.',
    icon: 'tinker-jigsaw.png',
    category: 'entertainment',
    locales: {
      'zh-CN': {
        name: '拼图',
        description: '把碎片拖回原位，拼出整张图。',
      },
    },
  },
  {
    id: 'tinker-js13k',
    name: 'JS13K Games',
    description: 'Play curated JS13K games',
    icon: 'tinker-js13k.png',
    category: 'entertainment',
    locales: {
      'zh-CN': {
        name: 'JS13K 游戏',
        description: '畅玩精选 JS13K 游戏',
      },
    },
  },
  {
    id: 'tinker-jump-jump',
    name: 'Jump Jump',
    description: 'Hold to charge, release to jump — land on the next platform!',
    icon: 'tinker-jump-jump.png',
    category: 'entertainment',
    locales: {
      'zh-CN': {
        name: '跳一跳',
        description: '长按蓄力，松手起跳，落上下一个台子！',
      },
    },
  },
  {
    id: 'tinker-lan-share',
    name: 'Lan Share',
    description: 'Share files over LAN via HTTP',
    icon: 'tinker-lan-share.png',
    category: 'file',
    locales: {
      'zh-CN': {
        name: '局域网分享',
        description:
          '在局域网内创建 HTTP 文件分享服务，其他设备可通过浏览器访问',
      },
    },
  },
  {
    id: 'tinker-life-progress',
    name: 'Life Progress',
    description: 'Visualize life, year, month, week, and day progress',
    icon: 'tinker-life-progress.png',
    category: 'productivity',
    locales: {
      'zh-CN': {
        name: '人生进度',
        description: '可视化人生、月份和每日进度',
      },
    },
  },
  {
    id: 'tinker-live2d',
    name: 'Live2D',
    description: 'Run Live2D models as animated desktop companions',
    icon: 'tinker-live2d.png',
    category: 'entertainment',
    locales: {
      'zh-CN': {
        name: 'Live2D 桌宠',
        description: '在桌面启用 Live2D 动画桌宠',
      },
    },
  },
  {
    id: 'tinker-lunar-calendar',
    name: 'Lunar Calendar',
    description:
      'A perpetual calendar with lunar dates, solar terms, Chinese holidays, and almanac details (gan-zhi, yi/ji, chong/sha)',
    icon: 'tinker-lunar-calendar.png',
    category: 'productivity',
    locales: {
      'zh-CN': {
        name: '万年历',
        description:
          '支持农历、节气、法定节假日与黄历宜忌（干支、冲煞等）的万年历',
      },
    },
  },
  {
    id: 'tinker-mailbox',
    name: 'Mailbox',
    description: 'Email client for reading and sending mail',
    icon: 'tinker-mailbox.png',
    category: 'productivity',
    locales: {
      'zh-CN': {
        name: '邮箱',
        description: '用于收发邮件的邮箱客户端',
      },
    },
  },
  {
    id: 'tinker-map',
    name: 'Map',
    description: 'Search places, get current location and manage bookmarks',
    icon: 'tinker-map.png',
    category: 'productivity',
    locales: {
      'zh-CN': {
        name: '地图',
        description: '搜索地点、获取当前位置和管理标注',
      },
    },
  },
  {
    id: 'tinker-markdown-live',
    name: 'Markdown Live',
    description: 'A WYSIWYG markdown editor with live editing',
    icon: 'tinker-markdown-live.png',
    category: 'productivity',
    locales: {
      'zh-CN': {
        name: 'Markdown 实时编辑',
        description: '所见即所得的 Markdown 编辑器',
      },
    },
  },
  {
    id: 'tinker-mbti-test',
    name: 'MBTI Test',
    description: 'MBTI personality type test',
    icon: 'tinker-mbti-test.png',
    category: 'entertainment',
    locales: {
      'zh-CN': {
        name: 'MBTI 人格测试',
        description: 'MBTI 十六型人格测试工具',
      },
    },
  },
  {
    id: 'tinker-meme',
    name: 'Meme',
    description: 'Search and browse memes',
    icon: 'tinker-meme.png',
    category: 'productivity',
    locales: {
      'zh-CN': {
        name: '表情包',
        description: '搜索表情包',
      },
    },
  },
  {
    id: 'tinker-minesweeper',
    name: 'Minesweeper',
    description: 'Clear the minefield without detonating a bomb!',
    icon: 'tinker-minesweeper.png',
    category: 'entertainment',
    locales: {
      'zh-CN': {
        name: '扫雷',
        description: '避开地雷，清空所有安全格子！',
      },
    },
  },
  {
    id: 'tinker-mouse-tester',
    name: 'Mouse Tester',
    description: 'Test and visualize mouse inputs',
    icon: 'tinker-mouse-tester.png',
    category: 'system',
    locales: {
      'zh-CN': {
        name: '鼠标测试',
        description: '测试并可视化鼠标输入',
      },
    },
  },
  {
    id: 'tinker-n64',
    name: 'N64',
    description: 'Play N64 ROMs with save state support',
    icon: 'tinker-n64.png',
    category: 'entertainment',
    locales: {
      'zh-CN': {
        name: 'N64',
        description: '运行 N64 游戏，支持存档',
      },
    },
  },
  {
    id: 'tinker-nes',
    name: 'NES',
    description: 'Play NES ROMs with save state support',
    icon: 'tinker-nes.png',
    category: 'entertainment',
    locales: {
      'zh-CN': {
        name: '红白机',
        description: '运行 NES 游戏，支持存档',
      },
    },
  },
  {
    id: 'tinker-node-manager',
    name: 'Node Manager',
    description: 'Manage local Node.js versions with fnm',
    icon: 'tinker-node-manager.png',
    category: 'dev',
    locales: {
      'zh-CN': {
        name: 'Node 管理',
        description: '使用 fnm 管理本机 Node.js 版本',
      },
    },
  },
  {
    id: 'tinker-npm',
    name: 'NPM',
    description:
      'Search npm packages, install globally, or download and extract tarballs',
    icon: 'tinker-npm.png',
    category: 'dev',
    locales: {
      'zh-CN': {
        name: 'NPM',
        description: '搜索查看 npm 包信息，全局安装或下载解压到本地',
      },
    },
  },
  {
    id: 'tinker-ocr',
    name: 'OCR',
    description: 'Recognize text from images using Tesseract.js',
    icon: 'tinker-ocr.png',
    category: 'productivity',
    locales: {
      'zh-CN': {
        name: 'OCR 识别',
        description: '使用 Tesseract.js 识别图片中的文字',
      },
    },
  },
  {
    id: 'tinker-office',
    name: 'Office',
    description: 'Open and edit Word, Excel, and PowerPoint documents',
    icon: 'tinker-office.png',
    category: 'productivity',
    locales: {
      'zh-CN': {
        name: 'Office',
        description: '打开并编辑 Word、Excel、PowerPoint 文档',
      },
    },
  },
  {
    id: 'tinker-piano',
    name: 'Piano',
    description: 'Virtual piano with Salamander grand piano samples',
    icon: 'tinker-piano.png',
    category: 'entertainment',
    locales: {
      'zh-CN': {
        name: '钢琴',
        description: '可弹奏的虚拟钢琴，使用真实钢琴采样',
      },
    },
  },
  {
    id: 'tinker-radio',
    name: 'Radio',
    description: 'Search and play internet radio stations',
    icon: 'tinker-radio.png',
    category: 'entertainment',
    locales: {
      'zh-CN': {
        name: '电台',
        description: '搜索并收听网络电台',
      },
    },
  },
  {
    id: 'tinker-remesher',
    name: 'Remesher',
    description: 'Quad and isotropic remeshing for GLB models',
    icon: 'tinker-remesher.png',
    category: 'media',
    locales: {
      'zh-CN': {
        name: '重拓扑',
        description: '对 GLB 模型做四边形或各向同性重网格',
      },
    },
  },
  {
    id: 'tinker-reversi',
    name: 'Reversi',
    description: 'Capture territory in the classic game of Reversi.',
    icon: 'tinker-reversi.png',
    category: 'entertainment',
    locales: {
      'zh-CN': {
        name: '黑白棋',
        description: '在经典黑白棋中包围并翻转对手的棋子。',
      },
    },
  },
  {
    id: 'tinker-rubiks-cube',
    name: "Rubik's Cube",
    description:
      "Drag layers to twist a 3D Rubik's Cube — scramble, time your solve, and chase a new best.",
    icon: 'tinker-rubiks-cube.png',
    category: 'entertainment',
    locales: {
      'zh-CN': {
        name: '魔方',
        description: '拖拽转层玩 3D 魔方，打乱计时，挑战最佳成绩。',
      },
    },
  },
  {
    id: 'tinker-search-all',
    name: 'Search All',
    description: 'Unified search across files, apps, and plugins',
    icon: 'tinker-search-all.png',
    category: 'system',
    locales: {
      'zh-CN': {
        name: '全局搜索',
        description: '统一搜索文件、应用、插件',
      },
    },
  },
  {
    id: 'tinker-screen-tester',
    name: 'Screen Tester',
    description:
      'Test screen for dead pixels, backlight bleed, and color issues',
    icon: 'tinker-screen-tester.png',
    category: 'system',
    locales: {
      'zh-CN': {
        name: '屏幕测试',
        description: '全屏检测屏幕坏点、漏光与色阶问题',
      },
    },
  },
  {
    id: 'tinker-sound-effect',
    name: 'Sound Effect',
    description: 'Local sound effect generation plugin for TINKER (audio.cpp)',
    icon: 'tinker-sound-effect.png',
    category: 'media',
    locales: {
      'zh-CN': {
        name: '音效生成',
        description: '使用 audio.cpp 在本地根据文本生成音效',
      },
    },
  },
  {
    id: 'tinker-spider-solitaire',
    name: 'Spider Solitaire',
    description:
      'Build complete suits from King to Ace in this classic card game.',
    icon: 'tinker-spider-solitaire.png',
    category: 'entertainment',
    locales: {
      'zh-CN': {
        name: '蜘蛛纸牌',
        description: '经典纸牌游戏，凑齐 K 到 A 的同花顺即可获胜。',
      },
    },
  },
  {
    id: 'tinker-speed-test',
    name: 'Speed Test',
    description: 'Test network latency, download and upload speed',
    icon: 'tinker-speed-test.png',
    category: 'system',
    locales: {
      'zh-CN': {
        name: '网速测试',
        description: '测试网络延迟、下载与上传速度',
      },
    },
  },
  {
    id: 'tinker-stock',
    name: 'Stock',
    description: 'View real-time stock information',
    icon: 'tinker-stock.png',
    category: 'productivity',
    locales: {
      'zh-CN': {
        name: '股票',
        description: '查看股票实时信息',
      },
    },
  },
  {
    id: 'tinker-sudoku',
    name: 'Sudoku',
    description: 'Fill the grid so every row, column, and box contains 1–9.',
    icon: 'tinker-sudoku.png',
    category: 'entertainment',
    locales: {
      'zh-CN': {
        name: '数独',
        description: '在九宫格中填入 1–9，使每行、每列、每个宫格都不重复。',
      },
    },
  },
  {
    id: 'tinker-svg-editor',
    name: 'SVG Editor',
    description: 'Draw and edit SVG vector graphics, with PNG export',
    icon: 'tinker-svg-editor.png',
    category: 'media',
    locales: {
      'zh-CN': {
        name: 'SVG 编辑',
        description: '绘制与编辑 SVG 矢量图，支持导出 PNG',
      },
    },
  },
  {
    id: 'tinker-tcp-tunnel',
    name: 'TCP Tunnel',
    description: 'Expose local TCP ports through a public relay',
    icon: 'tinker-tcp-tunnel.png',
    category: 'dev',
    locales: {
      'zh-CN': {
        name: 'TCP 隧道',
        description: '通过公网中继暴露本地 TCP 端口',
      },
    },
  },
  {
    id: 'tinker-token-usage',
    name: 'Token Usage',
    description: 'Track token usage statistics for AI coding tools',
    icon: 'tinker-token-usage.png',
    category: 'dev',
    locales: {
      'zh-CN': {
        name: 'Token 统计',
        description: '跟踪 AI 编程工具的 Token 用量统计',
      },
    },
  },
  {
    id: 'tinker-translate',
    name: 'Translate',
    description: 'Translate text with multiple translation services',
    icon: 'tinker-translate.png',
    category: 'productivity',
    locales: {
      'zh-CN': {
        name: '翻译',
        description: '使用多种翻译服务翻译文本',
      },
    },
  },
  {
    id: 'tinker-trap-the-cat',
    name: 'Trap the Cat',
    description: 'Click dots to trap the cat before it escapes!',
    icon: 'tinker-trap-the-cat.png',
    category: 'entertainment',
    locales: {
      'zh-CN': {
        name: '圈小猫',
        description: '点击圆点围住小猫，别让它跑到边缘！',
      },
    },
  },
  {
    id: 'tinker-trending',
    name: 'Trending',
    description: 'Browse trending topics from multiple platforms',
    icon: 'tinker-trending.png',
    category: 'productivity',
    locales: {
      'zh-CN': {
        name: '热搜榜',
        description: '浏览多个平台的热搜榜',
      },
    },
  },
  {
    id: 'tinker-tts',
    name: 'Text to Speech',
    description: 'Convert text to speech with Microsoft Edge TTS',
    icon: 'tinker-tts.png',
    category: 'media',
    locales: {
      'zh-CN': {
        name: '语音合成',
        description: '使用 Microsoft Edge TTS 将文本合成为语音',
      },
    },
  },
  {
    id: 'tinker-typing-test',
    name: 'Typing Test',
    description: 'Test and improve your typing speed',
    icon: 'tinker-typing-test.png',
    category: 'entertainment',
    locales: {
      'zh-CN': {
        name: '打字测速',
        description: '测试并提高你的打字速度',
      },
    },
  },
  {
    id: 'tinker-video-converter',
    name: 'Video Converter',
    description: 'Convert video formats with FFmpeg',
    icon: 'tinker-video-converter.png',
    category: 'media',
    locales: {
      'zh-CN': {
        name: '视频转换',
        description: '使用 FFmpeg 转换视频格式',
      },
    },
  },
  {
    id: 'tinker-video-downloader',
    name: 'Video Downloader',
    description: 'Download videos with yt-dlp',
    icon: 'tinker-video-downloader.png',
    category: 'media',
    locales: {
      'zh-CN': {
        name: '视频下载',
        description: '使用 yt-dlp 下载视频（需自行安装 yt-dlp）',
      },
    },
  },
  {
    id: 'tinker-voice-clone',
    name: 'Voice Clone',
    description: 'Clone voices and synthesize speech locally with audio.cpp',
    icon: 'tinker-voice-clone.png',
    category: 'media',
    locales: {
      'zh-CN': {
        name: '音色克隆',
        description: '使用 audio.cpp 在本地克隆音色并合成语音',
      },
    },
  },
  {
    id: 'tinker-vrm-viewer',
    name: 'VRM Viewer',
    description: 'Preview VRM 3D avatar models',
    icon: 'tinker-vrm-viewer.png',
    category: 'media',
    locales: {
      'zh-CN': {
        name: 'VRM 预览',
        description: '预览 VRM 3D 角色模型',
      },
    },
  },
  {
    id: 'tinker-wallpaper',
    name: 'Wallpaper',
    description: 'Search, preview and set desktop wallpapers',
    icon: 'tinker-wallpaper.png',
    category: 'system',
    locales: {
      'zh-CN': {
        name: '壁纸',
        description: '搜索、预览并设置桌面壁纸',
      },
    },
  },
  {
    id: 'tinker-weather',
    name: 'Weather',
    description: 'Check real-time weather and forecasts',
    icon: 'tinker-weather.png',
    category: 'productivity',
    locales: {
      'zh-CN': {
        name: '天气',
        description: '查看实时天气和天气预报',
      },
    },
  },
  {
    id: 'tinker-white-noise',
    name: 'White Noise',
    description: 'Play ambient white noise with visual effects',
    icon: 'tinker-white-noise.png',
    category: 'entertainment',
    locales: {
      'zh-CN': {
        name: '白噪音',
        description: '播放环境白噪音，配合视觉效果',
      },
    },
  },
  {
    id: 'tinker-whois',
    name: 'WHOIS',
    description: 'Query WHOIS information for domains, IPs, and ASNs',
    icon: 'tinker-whois.png',
    category: 'dev',
    locales: {
      'zh-CN': {
        name: 'WHOIS 查询',
        description: '查询域名、IP 和 ASN 的 WHOIS 信息',
      },
    },
  },
]
