<template>
  <div class="sidebar-container">
    <div class="logo-container">
      <transition name="logo-fade">
        <span v-if="!appStore.sidebarCollapsed" class="logo-title">维修管理系统</span>
        <span v-else class="logo-mini">维修</span>
      </transition>
    </div>
    
    <el-scrollbar class="sidebar-scrollbar">
      <el-menu
        :default-active="activeMenu"
        :collapse="appStore.sidebarCollapsed"
        :collapse-transition="false"
        background-color="#001529"
        text-color="#fff"
        active-text-color="#1890ff"
        router
      >
        <sidebar-item
          v-for="route in menuRoutes"
          :key="route.path"
          :item="route"
          :base-path="resolvePath(route.path)"
        />
      </el-menu>
    </el-scrollbar>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useAppStore } from '@/stores/app'
import SidebarItem from './SidebarItem.vue'

const route = useRoute()
const router = useRouter()
const appStore = useAppStore()

const activeMenu = computed(() => route.path)

const menuRoutes = computed(() => {
  const mainRoute = router.options.routes.find(r => r.path === '/')
  if (!mainRoute || !mainRoute.children) return []
  
  return mainRoute.children.filter(r => !r.meta?.hidden)
})

// 解析路径为绝对路径
const resolvePath = (path) => {
  if (path.startsWith('/')) {
    return path
  }
  return `/${path}`
}
</script>

<style scoped lang="scss">
.sidebar-container {
  height: 100%;
  display: flex;
  flex-direction: column;
  
  .logo-container {
    height: 60px;
    display: flex;
    align-items: center;
    justify-content: center;
    background-color: #002140;
    color: #fff;
    font-size: 18px;
    font-weight: 600;
    
    .logo-title,
    .logo-mini {
      display: inline-block;
    }
  }
  
  .sidebar-scrollbar {
    flex: 1;
    
    :deep(.el-scrollbar__wrap) {
      overflow-x: hidden;
    }
  }
  
  :deep(.el-menu) {
    border-right: none;
  }
  
  :deep(.el-menu-item),
  :deep(.el-sub-menu__title) {
    &:hover {
      background-color: rgba(255, 255, 255, 0.1) !important;
    }
  }
  
  :deep(.el-menu-item.is-active) {
    background-color: #1890ff !important;
  }
}

.logo-fade-enter-active,
.logo-fade-leave-active {
  transition: opacity 0.3s;
}

.logo-fade-enter-from,
.logo-fade-leave-to {
  opacity: 0;
}
</style>

