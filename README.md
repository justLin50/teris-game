

# Teris Game

一个基于 TypeScript 和 Canvas 实现的经典俄罗斯方块游戏。

## 项目简介

Teris Game 是一个完整的俄罗斯方块游戏实现，使用 TypeScript 编写前端逻辑，通过 HTML5 Canvas 进行渲染。玩家可以通过键盘控制方块的移动、旋转和下落，目标是消除行来获得分数。

## 功能特性

- 🎮 经典俄罗斯方块游戏玩法
- 🏆 分数系统
- 📦 下一个方块预览
- ⌨️ 键盘控制（方向键移动/旋转）
- 💾 游戏状态保存

## 技术栈

- **语言**: TypeScript
- **构建工具**: Webpack
- **渲染**: HTML5 Canvas

## 快速开始

### 安装依赖

```bash
npm install
```

### 开发模式

```bash
npm run dev
```

### 构建生产版本

```bash
npm run build
```

## 操作说明

- **← →**: 左右移动方块
- **↑**: 旋转方块
- **↓**: 加速下落
- **空格**: 方块快速下落

## 项目结构

```
├── public/
│   └── index.html      # HTML 模板
├── src/
│   ├── core/           # 核心游戏逻辑
│   │   ├── Game.ts     # 游戏主类
│   │   ├── GameConfig.ts
│   │   ├── Square.ts   # 方块单元
│   │   ├── SquareGroup.ts
│   │   ├── TerusRule.ts
│   │   ├── types.ts
│   │   └── viewer/     # 视图层
│   └── index.ts        # 入口文件
├── package.json
├── tsconfig.json
└── webpack.config.js
```

## 许可证

MIT License