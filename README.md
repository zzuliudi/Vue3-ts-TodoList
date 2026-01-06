# Vue3 + TypeScript + Vite TodoList 项目

## 1. 项目目的

本项目旨在通过实现一个功能完整的 TodoList 应用，帮助开发者夯实 Vue3 + TypeScript 技术栈的基础知识和最佳实践。项目采用了现代前端开发的主流技术和架构模式，适合前端开发者学习和参考。

主要目标：
- 掌握 Vue3 Composition API 的核心概念和使用方法
- 理解 TypeScript 在 Vue 项目中的应用，提高代码的类型安全性
- 学习使用 Pinia 进行状态管理，了解现代前端状态管理的最佳实践
- 掌握组件化开发的思想，实现可复用、低耦合的组件
- 了解 Vite 构建工具的配置和使用
- 学习前端项目的模块化组织和架构设计

## 2. 项目技术栈及启动步骤

### 2.1 技术栈

| 技术           | 版本       | 用途                          |
|--------------|----------|-----------------------------|
| Vue          | 3.x      | 前端框架，构建用户界面                 |
| TypeScript   | 4.x/5.x  | JavaScript 超集，提供类型检查和更好的开发体验 |
| Vite         | 4.x      | 现代化前端构建工具，提供快速的开发体验        |
| Pinia        | 2.x      | Vue 官方状态管理库，替代 Vuex        |
| SCSS         | 5.x      | CSS 预处理器，提供更强大的样式编写能力       |
| Element Plus | 2.x      | Vue3 组件库，提供常用 UI 组件         |
| pinia-plugin-persistedstate | 3.x | Pinia 持久化插件，实现数据本地存储       |

### 2.2 启动步骤

1. **安装依赖**
   ```bash
   npm install
   ```

2. **启动开发服务器**
   ```bash
   npm run dev
   ```

3. **构建生产版本**
   ```bash
   npm run build
   ```

4. **预览生产版本**
   ```bash
   npm run preview
   ```

### 2.3 项目结构

```
src/
├── assets/            # 静态资源
├── components/        # 组件
│   └── TodoList/     # TodoList 相关组件
├── store/            # 状态管理
│   └── modules/      # Pinia store 模块
├── type/             # TypeScript 类型定义
├── utils/            # 工具函数
├── views/            # 页面视图
├── App.vue           # 根组件
├── main.ts           # 入口文件
└── style.css         # 全局样式
```

## 3. 项目功能点练习

### 3.1 Vue3 核心功能

- **Composition API**：使用 `setup` 语法糖，组织组件逻辑
- **响应式系统**：使用 `ref`、`reactive`、`computed`、`watch` 等 API 实现响应式
- **组件通信**：使用 `props` 进行父子组件通信，使用 `emits` 进行子父组件通信
- **模板语法**：使用 Vue3 的模板语法，包括指令、插值、事件绑定等

### 3.2 TypeScript 应用

- **接口定义**：使用 `interface` 定义数据结构
- **类型推断**：利用 TypeScript 的类型推断，提高开发效率
- **组件类型**：为组件的 `props` 和 `emits` 添加类型定义

### 3.3 状态管理

- **Pinia Store**：使用 Pinia 管理全局状态
- **状态持久化**：使用 `pinia-plugin-persistedstate` 实现数据持久化
- **响应式处理**：正确处理 Pinia store 解构后的响应式问题

### 3.4 组件开发

- **组件封装**：将 UI 和逻辑封装为可复用的组件
- **样式设计**：使用 SCSS 编写组件样式，支持嵌套和变量
- **条件渲染**：根据不同状态渲染不同的 UI

### 3.5 其他功能

- **表单处理**：实现 Todo 项的添加、编辑功能
- **搜索功能**：实现 Todo 项的搜索功能
- **数据过滤**：根据不同条件过滤 Todo 项
- **本地存储**：实现 Todo 数据的本地持久化

## 4. UI 效果

![TodoList UI 效果](./src/assets/image.png)