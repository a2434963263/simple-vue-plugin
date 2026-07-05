<template>
  <div :class="['base-page', className]" :style="pageStyle">
    <slot name="navbar"></slot>

    <div class="main-content">
      <slot></slot>
    </div>

    <slot name="footer"></slot>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';

interface Props {
  className?: string;
  useDefaultBg?: boolean;
  customStyle?: Record<string, string>;
}

const props = withDefaults(defineProps<Props>(), {
  useDefaultBg: true,
  customStyle: () => ({})
});

const pageStyle = computed(() => {
  const style: Record<string, string> = {};

  if (props.useDefaultBg) {
    style.backgroundColor = '#faf9f7';
  }

  return { ...style, ...props.customStyle };
});
</script>

<style lang="scss" scoped>
.base-page {
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  box-sizing: border-box;
  overflow: hidden;
}

.main-content {
  flex: 1;
  display: flex;
  flex-direction: column;
  overflow: auto;
  box-sizing: border-box;
  padding: 15px 20px;
  padding-bottom: 0;
}
</style>