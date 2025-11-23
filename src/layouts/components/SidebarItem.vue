<template>
  <template v-if="!item.meta?.hidden">
    <!-- 有子菜单 -->
    <el-sub-menu v-if="hasChildren" :index="basePath">
      <template #title>
        <el-icon v-if="item.meta?.icon">
          <component :is="item.meta.icon" />
        </el-icon>
        <span>{{ item.meta?.title }}</span>
      </template>
      <sidebar-item
        v-for="child in visibleChildren"
        :key="child.path"
        :item="child"
        :base-path="resolvePath(child.path)"
      />
    </el-sub-menu>
    
    <!-- 无子菜单 -->
    <el-menu-item v-else :index="basePath">
      <el-icon v-if="item.meta?.icon">
        <component :is="item.meta.icon" />
      </el-icon>
      <span>{{ item.meta?.title }}</span>
    </el-menu-item>
  </template>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  item: {
    type: Object,
    required: true
  },
  basePath: {
    type: String,
    default: ''
  }
})

const hasChildren = computed(() => {
  return props.item.children && props.item.children.some(child => !child.meta?.hidden)
})

const visibleChildren = computed(() => {
  return props.item.children?.filter(child => !child.meta?.hidden) || []
})

const resolvePath = (routePath) => {
  // 如果是绝对路径，直接返回
  if (routePath.startsWith('/')) {
    return routePath
  }
  // 如果 basePath 为空或为根路径，返回 /routePath
  if (!props.basePath || props.basePath === '/') {
    return `/${routePath}`
  }
  // 拼接路径并规范化
  const path = `${props.basePath}/${routePath}`
  return path.replace(/\/+/g, '/')
}
</script>

