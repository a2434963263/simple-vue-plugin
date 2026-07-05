# simple-vue-plugin

[![npm version](https://badge.fury.io/js/simple-vue-plugin.svg)](https://badge.fury.io/js/simple-vue-plugin)
[![License: ISC](https://img.shields.io/badge/License-ISC-blue.svg)](https://opensource.org/licenses/ISC)

A simple Vue 3 plugin with utilities, directives, and components.

## Features

- **Utils**: Date formatting utilities
- **Directives**: `v-focus`, `v-debounce`, `v-throttle`
- **Components**: `BasePage` - Basic page layout component
- **TypeScript**: Full type support
- **CSS Auto-Injected**: Styles automatically injected via JS, no manual CSS import needed

## Installation

```bash
npm install simple-vue-plugin
```

## Quick Start

### Global Registration

```typescript
import { createApp } from 'vue'
import App from './App.vue'
import SimpleVuePlugin from 'simple-vue-plugin'

const app = createApp(App)
app.use(SimpleVuePlugin)
app.mount('#app')
```

### Partial Import

```typescript
import { formatDate, BasePage } from 'simple-vue-plugin'
```

## API

### Utilities

#### `formatDate(date, format?)`

Format a date into a string.

| Parameter | Type | Default | Description |
|-----------|------|---------|-------------|
| `date` | `string \| number \| Date` | - | Date to format |
| `format` | `string` | `'yyyy-MM-dd'` | Format template |

**Supported format tokens:**
- `yyyy`: 4-digit year
- `MM`: 2-digit month
- `dd`: 2-digit day
- `HH`: 2-digit hour (24h)
- `mm`: 2-digit minute
- `ss`: 2-digit second
- `q`: Quarter
- `S`: Milliseconds

**Examples:**

```typescript
import { formatDate } from 'simple-vue-plugin'

formatDate(new Date())                    // '2024-01-15'
formatDate(new Date(), 'yyyy-MM-dd HH:mm:ss') // '2024-01-15 10:30:45'
formatDate(1705312245000, 'yyyy/MM/dd')   // '2024/01/15'
```

### Directives

#### `v-focus`

Automatically focus an input element when mounted.

```vue
<template>
  <input v-focus />
</template>
```

#### `v-debounce:delay`

Debounce click events.

| Parameter | Type | Default | Description |
|-----------|------|---------|-------------|
| `delay` | `number` | `500` | Debounce delay in ms |

```vue
<template>
  <button v-debounce:500="handleClick">Submit</button>
</template>

<script setup>
const handleClick = () => {
  console.log('Clicked!')
}
</script>
```

#### `v-throttle:interval`

Throttle events.

| Parameter | Type | Default | Description |
|-----------|------|---------|-------------|
| `interval` | `number` | `500` | Throttle interval in ms |

```vue
<template>
  <button v-throttle:1000="handleScroll">Load More</button>
</template>

<script setup>
const handleScroll = () => {
  console.log('Scrolled!')
}
</script>
```

### Components

#### `BasePage`

Basic page layout component with slots for navbar, content, and footer.

**Props:**

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `className` | `string` | - | Custom class name |
| `useDefaultBg` | `boolean` | `true` | Use default background color |
| `customStyle` | `Record<string, string>` | `{}` | Custom inline styles |

**Slots:**

| Slot | Description |
|------|-------------|
| `navbar` | Top navigation bar area |
| default | Main content area |
| `footer` | Fixed bottom area |

**Example:**

```vue
<template>
  <BasePage className="custom-page">
    <!-- Navbar -->
    <template #navbar>
      <div class="navbar">
        <span class="title">Page Title</span>
      </div>
    </template>

    <!-- Main Content -->
    <div class="content">
      <p>Page Content</p>
      <button v-debounce:500="handleClick">Submit</button>
    </div>

    <!-- Footer -->
    <template #footer>
      <div class="footer">
        <span>Footer Content</span>
      </div>
    </template>
  </BasePage>
</template>

<style scoped>
.navbar {
  height: 56px;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: #fff;
  border-bottom: 1px solid #eee;
  
  .title {
    font-size: 18px;
    font-weight: 600;
    color: #333;
  }
}

.content {
  padding: 16px 0;
}

.footer {
  height: 60px;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: #fff;
  border-top: 1px solid #eee;
}
</style>
```

## CDN Usage

```html
<!-- Vue -->
<script src="https://unpkg.com/vue@3/dist/vue.global.js"></script>

<!-- Plugin -->
<script src="https://unpkg.com/simple-vue-plugin/dist/simple-vue-plugin.umd.js"></script>

<script>
  const { createApp } = Vue
  const { formatDate } = SimpleVuePlugin
  
  const app = createApp({
    setup() {
      return { formatDate }
    },
    template: `<div>{{ formatDate(new Date()) }}</div>`
  })
  
  app.use(SimpleVuePlugin)
  app.mount('#app')
</script>
```

## Development

```bash
# Install dependencies
npm install

# Build
npm run build

# Type check
npm run tsc
```

## License

ISC