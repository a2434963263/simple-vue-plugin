# 从零开始实现一个 Vue3 npm 插件包

在日常开发中，我们经常需要将通用的工具函数、指令、组件等封装成 npm 包，以便在多个项目中复用。本文将以 `simple-vue-plugin` 为例，详细介绍如何从零开始创建一个高质量的 Vue3 npm 插件包。

## 一、创建包的步骤

### 1.1 项目初始化

首先，创建项目目录并初始化 npm 包：

```bash
mkdir simple-vue-plugin && cd simple-vue-plugin
npm init -y
```

### 1.2 安装依赖

```bash
# 核心依赖
npm install vue@^3.0.0 --save-peer

# 开发依赖
npm install vite @vitejs/plugin-vue typescript vue-tsc @types/node --save-dev
```

### 1.3 配置 package.json

```json
{
  "name": "simple-vue-plugin",
  "version": "1.0.0",
  "description": "A simple Vue 3 plugin with utils and directives",
  "type": "module",
  "main": "./dist/simple-vue-plugin.cjs.js",
  "module": "./dist/simple-vue-plugin.es.js",
  "browser": "./dist/simple-vue-plugin.umd.js",
  "unpkg": "./dist/simple-vue-plugin.umd.js",
  "types": "./dist/index.d.ts",
  "exports": {
    ".": {
      "import": "./dist/simple-vue-plugin.es.js",
      "require": "./dist/simple-vue-plugin.cjs.js",
      "browser": "./dist/simple-vue-plugin.umd.js",
      "types": "./dist/index.d.ts"
    }
  },
  "files": ["dist"],
  "scripts": {
    "build": "vite build && vue-tsc --declaration --emitDeclarationOnly",
    "dev": "vite",
    "tsc": "tsc --noEmit"
  },
  "peerDependencies": {
    "vue": "^3.0.0"
  }
}
```

**关键字段说明：**

| 字段 | 作用 |
|------|------|
| `type: "module"` | 声明使用 ES Module |
| `main` | CommonJS 格式入口，供 require 使用 |
| `module` | ES Module 格式入口，供 import 使用 |
| `browser` | 浏览器环境入口，供 CDN 和浏览器使用 |
| `unpkg` | unpkg CDN 默认入口文件 |
| `types` | TypeScript 类型声明文件路径 |
| `exports` | 现代 package.json 导出字段，支持条件导出 |
| `files` | 发布时包含的文件/目录 |
| `peerDependencies` | 声明依赖的宿主包版本（由使用者提供） |

### 1.4 配置 vite.config.ts

```typescript
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { resolve } from 'path'
import cssInjectedByJsPlugin from 'vite-plugin-css-injected-by-js'

export default defineConfig({
  plugins: [vue(), cssInjectedByJsPlugin()],
  
  build: {
    cssCodeSplit: false,
    lib: {
      entry: resolve(__dirname, 'src/index.ts'),
      name: 'SimpleVuePlugin',
      fileName: (format) => `simple-vue-plugin.${format}.js`,
      formats: ['es', 'cjs', 'umd']
    },
    rollupOptions: {
      external: ['vue'],
      output: {
        exports: 'named',
        globals: {
          vue: 'Vue'
        }
      }
    }
  }
})
```

**配置要点：**

- `build.lib`：启用库模式打包，而非应用模式
- `entry`：指定入口文件
- `name`：全局变量名（用于 UMD/IIFE 格式）
- `formats: ['es', 'cjs', 'umd']`：同时输出 ES Module、CommonJS 和 UMD 格式（UMD 支持 CDN 引入）
- `external: ['vue']`：将 vue 标记为外部依赖，不打包进产物
- `globals`：CDN 引入时的全局变量映射

### 1.5 配置 tsconfig.json

```json
{
  "compilerOptions": {
    "target": "ES2020",
    "module": "ESNext",
    "moduleResolution": "bundler",
    "lib": ["ES2020", "DOM"],
    "strict": true,
    "declaration": true,
    "declarationDir": "./dist",
    "rootDir": "./src",
    "types": ["node"],
    "paths": {
      "@/*": ["./src/*"]
    }
  },
  "include": ["src/**/*.ts", "src/**/*.tsx", "src/**/*.vue"],
  "exclude": ["node_modules", "dist"]
}
```

**关键配置：**

- `declaration: true`：生成类型声明文件
- `declarationDir: "./dist"`：类型声明文件输出目录
- `rootDir: "./src"`：源码根目录

### 1.6 项目结构

```
simple-vue-plugin/
├── src/
│   ├── components/          # 组件模块
│   │   ├── BasePage.vue     # 基础页面布局组件
│   │   └── index.ts         # 组件统一导出
│   ├── directives/          # 指令模块
│   │   ├── debounce.ts      # 防抖指令
│   │   ├── throttle.ts      # 节流指令
│   │   ├── focus.ts         # 自动聚焦指令
│   │   └── index.ts         # 指令统一导出
│   ├── utils/               # 工具函数模块
│   │   ├── common.ts        # 通用工具函数
│   │   └── index.ts         # 工具函数统一导出
│   ├── types/               # 类型定义
│   │   └── global.d.ts      # 全局类型声明
│   └── index.ts             # 插件主入口
├── vite.config.ts           # Vite 配置
├── tsconfig.json            # TypeScript 配置
└── package.json             # npm 配置
```

### 1.7 编写工具函数

在 `utils/common.ts` 中实现日期格式化函数：

```typescript
export function formatDate(date: string | number | Date, format: string = 'yyyy-MM-dd'): string {
  if (!date) return ''
  
  const d = new Date(date as string)
  if (isNaN(d.getTime())) return ''
  
  const o: Record<string, number> = {
    'M+': d.getMonth() + 1,
    'd+': d.getDate(),
    'H+': d.getHours(),
    'm+': d.getMinutes(),
    's+': d.getSeconds(),
    'q+': Math.floor((d.getMonth() + 3) / 3),
    'S': d.getMilliseconds()
  }
  
  if (/(y+)/.test(format)) {
    format = format.replace(RegExp.$1, (d.getFullYear() + '').substr(4 - RegExp.$1.length))
  }
  
  for (const k in o) {
    if (new RegExp('(' + k + ')').test(format)) {
      format = format.replace(
        RegExp.$1,
        RegExp.$1.length === 1 ? String(o[k]) : ('00' + o[k]).substr(('' + o[k]).length)
      )
    }
  }
  
  return format
}
```

### 1.8 工具函数统一导出

在 `utils/index.ts` 中聚合导出：

```typescript
export { formatDate } from './common'
```

### 1.9 编写指令

以防抖指令 `directives/debounce.ts` 为例：

```typescript
import type { Directive } from 'vue'

const debounce: Directive = {
  mounted(el: HTMLElement, binding) {
    const delay = parseInt(binding.arg) || 500
    const handler = binding.value
    let timer: ReturnType<typeof setTimeout> | null = null

    el.addEventListener('click', () => {
      if (timer) clearTimeout(timer)
      timer = setTimeout(() => {
        handler()
      }, delay)
    })
  }
}

export default debounce
```

### 1.10 指令统一导出

在 `directives/index.ts` 中聚合导出：

```typescript
export { default as focus } from './focus'
export { default as debounce } from './debounce'
export { default as throttle } from './throttle'
```

### 1.11 插件主入口

在 `src/index.ts` 中创建插件并导出所有功能：

```typescript
import type { App, Plugin } from 'vue'
import * as directives from './directives'
import * as utils from './utils'

export * from './utils'
export * from './directives'

const SimpleVuePlugin: Plugin = {
  install(app: App) {
    for (const [name, directive] of Object.entries(directives)) {
      app.directive(name, directive)
    }
  }
}

export default SimpleVuePlugin
```

**关键设计：**

- `export * from './utils'`：重导出所有工具函数
- `export * from './directives'`：重导出所有指令
- `install` 方法：自动注册所有全局指令

### 1.12 构建包

```bash
npm run build
```

构建完成后，`dist` 目录会生成以下文件：

```
dist/
├── simple-vue-plugin.es.js     # ES Module 格式
├── simple-vue-plugin.cjs.js    # CommonJS 格式
├── simple-vue-plugin.umd.js    # UMD 格式（支持 CDN 引入）
└── index.d.ts                  # TypeScript 类型声明
```

---

## 二、使用包的方案

### 方案一：npm 安装使用（推荐）

#### 安装

```bash
npm install simple-vue-plugin
```

#### 在 Vue 项目中使用

**main.ts**：

```typescript
import { createApp } from 'vue'
import App from './App.vue'
import SimpleVuePlugin from 'simple-vue-plugin'

const app = createApp(App)
app.use(SimpleVuePlugin)  // 注册全局指令
app.mount('#app')
```

**组件中使用工具函数**：

```vue
<script setup lang="ts">
import { formatDate } from 'simple-vue-plugin'

const currentDate = formatDate(new Date(), 'yyyy-MM-dd HH:mm:ss')
console.log(currentDate)
</script>

<template>
  <div>{{ formatDate(new Date()) }}</div>
</template>
```

**组件中使用指令**：

```vue
<template>
  <!-- 防抖指令，500ms 延迟 -->
  <button v-debounce:500="handleClick">点击提交</button>
  
  <!-- 节流指令，1000ms 间隔 -->
  <button v-throttle:1000="handleScroll">滚动加载</button>
  
  <!-- 自动聚焦指令 -->
  <input v-focus />
</template>
```

**组件中使用 BasePage 组件**：

`BasePage` 是一个基础页面布局组件，提供了标准的页面结构：顶部导航栏区域、主内容区域、底部固定区域。

```vue
<script setup lang="ts">
import { BasePage } from 'simple-vue-plugin'

const handleClick = () => {
  console.log('按钮点击')
}
</script>

<template>
  <BasePage className="custom-page" :custom-style="{ backgroundColor: '#f5f5f5' }">
    <!-- 顶部导航栏区域 -->
    <template #navbar>
      <view class="navbar">
        <text class="title">页面标题</text>
      </view>
    </template>

    <!-- 页面主内容区域（默认 slot） -->
    <view class="content">
      <text>页面内容区域</text>
      <button v-debounce:500="handleClick">点击提交</button>
    </view>

    <!-- 底部固定区域 -->
    <template #footer>
      <view class="footer">
        <text>底部固定内容</text>
      </view>
    </template>
  </BasePage>
</template>

<style lang="scss" scoped>
.navbar {
  height: 88rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: #fff;
  border-bottom: 1rpx solid #eee;
  
  .title {
    font-size: 32rpx;
    font-weight: 600;
    color: #333;
  }
}

.content {
  padding: 20rpx 0;
}

.footer {
  height: 100rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: #fff;
  border-top: 1rpx solid #eee;
}
</style>
```

**BasePage 组件 Props**：

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| `className` | `string` | - | 自定义类名 |
| `useDefaultBg` | `boolean` | `true` | 是否使用默认背景色 |
| `customStyle` | `Record<string, string>` | `{}` | 自定义样式 |

**BasePage 组件 Slots**：

| 插槽名 | 说明 |
|--------|------|
| `navbar` | 顶部导航栏区域 |
| 默认插槽 | 页面主内容区域 |
| `footer` | 底部固定区域 |

### 方案二：CDN 引入使用

**注意**：CDN 引入需要使用 UMD 格式的文件，因此需要在 `vite.config.ts` 中添加 `'umd'` 格式支持：

```typescript
formats: ['es', 'cjs', 'umd']
```

```html
<!-- 引入 Vue -->
<script src="https://unpkg.com/vue@3/dist/vue.global.js"></script>

<!-- 引入插件（使用 UMD 格式） -->
<script src="https://unpkg.com/simple-vue-plugin/dist/simple-vue-plugin.umd.js"></script>

<script>
  const { createApp } = Vue
  const { formatDate } = SimpleVuePlugin
  
  const app = createApp({
    setup() {
      return {
        formatDate
      }
    },
    template: `<div>{{ formatDate(new Date()) }}</div>`
  })
  
  app.use(SimpleVuePlugin)
  app.mount('#app')
</script>
```

### 方案三：本地开发调试

在开发阶段，可以通过 npm link 在本地测试：

```bash
# 在插件目录执行
npm link

# 在目标项目目录执行
npm link simple-vue-plugin
```

这样修改插件代码后，目标项目会自动同步更新，方便调试。

---

## 三、核心设计要点

### 3.1 模块化架构

采用模块化设计，每个功能独立维护：

```
src/
├── directives/   # 指令模块（可独立扩展）
├── utils/        # 工具函数模块（可独立扩展）
└── index.ts      # 统一出口
```

### 3.2 类型安全

通过 TypeScript 提供完整的类型支持：

- 函数参数类型定义
- 类型声明文件自动生成
- IDE 智能提示

### 3.3 Tree Shaking 支持

使用 ES Module 格式，支持 Tree Shaking：

```typescript
// 只导入需要的函数，未使用的代码会被打包工具移除
import { formatDate } from 'simple-vue-plugin'
```

### 3.4 外部依赖处理

将 `vue` 标记为外部依赖：

- 避免重复打包
- 减小包体积
- 确保版本一致性

---

## 四、发布到 npm

### 4.1 发布前准备

#### 4.1.1 清理调试代码

发布前务必删除所有调试代码，如 `console.log`、测试数据等：

```typescript
// ❌ 发布前需删除
console.log("000000000000000")
console.log(formatDate(new Date()))

// ✅ 清理后
```

#### 4.1.2 创建 .npmignore 文件

创建 `.npmignore` 文件，指定不需要发布的文件：

```plaintext
node_modules/
src/
.git/
.gitignore
vite.config.ts
tsconfig.json
```

**注意**：不要包含 `dist/` 目录，否则构建产物将不会被发布！

**注意**：`package.json` 中的 `files` 字段优先级高于 `.npmignore`，建议两者配合使用。

#### 4.1.3 验证发布内容

使用 `npm pack` 命令模拟打包，查看即将发布的内容：

```bash
npm pack
```

执行后会生成 `.tgz` 文件，解压查看确认内容正确：

```bash
tar -xvf simple-vue-plugin-1.0.0.tgz
ls -la package/
```

确认 `dist/` 目录包含正确的文件：
- `simple-vue-plugin.es.js`
- `simple-vue-plugin.cjs.js`
- `simple-vue-plugin.umd.js`
- `index.d.ts`

### 4.2 登录 npm

```bash
npm login
```

### 4.3 发布包

```bash
npm publish
```

### 4.4 更新版本

```bash
npm version patch   # 1.0.0 → 1.0.1（修复 bug）
npm version minor   # 1.0.0 → 1.1.0（新增功能）
npm version major   # 1.0.0 → 2.0.0（破坏性变更）
npm publish
```

---

## 总结

创建一个高质量的 npm 包需要关注以下几点：

1. **配置规范**：正确配置 package.json、vite.config.ts、tsconfig.json
2. **模块化设计**：合理划分模块，便于维护和扩展
3. **类型支持**：提供完整的 TypeScript 类型声明
4. **多格式输出**：同时支持 ES Module、CommonJS 和 UMD
5. **发布前准备**：清理调试代码、配置 `.npmignore`、使用 `npm pack` 验证
6. **文档完善**：添加详细的注释和使用说明

通过以上步骤，你可以轻松创建一个可复用、易维护的 Vue3 npm 插件包。

---

## 附录：完整配置文件清单

### vite.config.ts

```typescript
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { resolve } from 'path'

export default defineConfig({
  plugins: [vue()],
  
  build: {
    lib: {
      entry: resolve(__dirname, 'src/index.ts'),
      name: 'SimpleVuePlugin',
      fileName: (format) => `simple-vue-plugin.${format}.js`,
      formats: ['es', 'cjs', 'umd']
    },
    rollupOptions: {
      external: ['vue'],
      output: {
        exports: 'named',
        globals: {
          vue: 'Vue'
        }
      }
    }
  }
})
```

### .npmignore

```plaintext
node_modules/
src/
.git/
.gitignore
vite.config.ts
tsconfig.json
```