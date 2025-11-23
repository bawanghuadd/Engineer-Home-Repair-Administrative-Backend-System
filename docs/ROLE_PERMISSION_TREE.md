# 角色权限树形配置指南

## 概述

角色权限管理采用三级树形结构，提供直观的权限配置界面，支持父子节点联动、权限搜索、批量操作等功能。

## 权限树结构

### 三级结构说明

```
模块（一级）
├── 页面（二级）
│   ├── 操作（三级）
│   ├── 操作（三级）
│   └── 操作（三级）
└── 页面（二级）
    ├── 操作（三级）
    └── 操作（三级）
```

### 权限类型

1. **模块权限**（蓝色标签）
   - 代表系统的主要功能模块
   - 例如：订单管理、工程师管理、客户管理等

2. **页面权限**（绿色标签）
   - 代表模块下的具体页面
   - 例如：订单列表、订单详情、订单分配等

3. **操作权限**（橙色标签）
   - 代表页面内的具体操作
   - 例如：查看、编辑、删除、导出等

## 权限树配置

### 完整权限树结构

```javascript
const permissionTree = [
  {
    id: 1,
    name: '订单管理',
    type: '模块',
    icon: 'Document',
    description: '订单相关功能',
    children: [
      {
        id: 11,
        name: '订单列表',
        type: '页面',
        icon: 'List',
        description: '查看订单列表',
        children: [
          { id: 111, name: '查看订单', type: '操作', icon: 'View', description: '查看订单详情' },
          { id: 112, name: '导出订单', type: '操作', icon: 'Document', description: '导出订单数据' },
          { id: 113, name: '删除订单', type: '操作', icon: 'Delete', description: '删除订单记录' }
        ]
      }
    ]
  }
]
```

### 权限ID规则

- **模块ID**: 1位数字（1-9）
- **页面ID**: 2位数字（模块ID + 页面序号）
  - 例如：订单管理(1) -> 订单列表(11)、订单详情(12)
- **操作ID**: 3位数字（页面ID + 操作序号）
  - 例如：订单列表(11) -> 查看订单(111)、导出订单(112)

## 功能特性

### 1. 树形展示

- **父子联动**: 勾选父节点自动勾选所有子节点
- **半选状态**: 部分子节点被选中时，父节点显示半选状态
- **展开/收起**: 支持展开全部和收起全部操作

### 2. 权限搜索

```vue
<el-input
  v-model="permissionSearchText"
  placeholder="搜索权限"
  clearable
>
  <template #prefix>
    <el-icon><Search /></el-icon>
  </template>
</el-input>
```

- 实时搜索权限名称
- 自动过滤匹配的节点
- 保持树形结构层级

### 3. 批量操作

- **全选**: 一键选中所有权限
- **取消全选**: 一键清空所有选择
- **展开全部**: 展开所有树节点
- **收起全部**: 收起所有树节点

### 4. 权限摘要

在角色列表中显示角色拥有的模块权限摘要：

```vue
<el-table-column label="权限配置" min-width="300">
  <template #default="{ row }">
    <el-tag 
      v-for="perm in getPermissionSummary(row)" 
      :key="perm"
      size="small"
    >
      {{ perm }}
    </el-tag>
  </template>
</el-table-column>
```

### 5. 自定义节点样式

```vue
<template #default="{ node, data }">
  <div class="custom-tree-node">
    <span class="node-label">
      <el-icon v-if="data.icon">
        <component :is="data.icon" />
      </el-icon>
      {{ node.label }}
    </span>
    <el-tag :type="getPermissionType(data.type)" size="small">
      {{ data.type }}
    </el-tag>
    <span class="node-description">
      {{ data.description }}
    </span>
  </div>
</template>
```

## API 接口

### 1. 获取权限树

```javascript
/**
 * 获取权限树
 * @returns {Promise}
 */
export function getPermissionTree() {
  return request({
    url: '/permissions/tree',
    method: 'get'
  })
}
```

**响应示例**:
```json
{
  "code": 200,
  "data": [
    {
      "id": 1,
      "name": "订单管理",
      "type": "模块",
      "icon": "Document",
      "description": "订单相关功能",
      "children": [...]
    }
  ]
}
```

### 2. 获取角色权限

```javascript
/**
 * 获取角色权限
 * @param {String|Number} roleId 角色ID
 * @returns {Promise}
 */
export function getRolePermissions(roleId) {
  return request({
    url: `/roles/${roleId}/permissions`,
    method: 'get'
  })
}
```

**响应示例**:
```json
{
  "code": 200,
  "data": {
    "roleId": 1,
    "permissions": [111, 112, 113, 121, 122]
  }
}
```

### 3. 设置角色权限

```javascript
/**
 * 设置角色权限
 * @param {String|Number} roleId 角色ID
 * @param {Object} data 权限数据
 * @returns {Promise}
 */
export function setRolePermissions(roleId, data) {
  return request({
    url: `/roles/${roleId}/permissions`,
    method: 'post',
    data
  })
}
```

**请求参数**:
```json
{
  "permissions": [111, 112, 113, 121, 122],
  "halfCheckedPermissions": [1, 11, 12]
}
```

## 使用示例

### 1. 设置角色权限

```javascript
const handleSetPermission = (row) => {
  currentRole.value = row
  // 设置当前角色的权限
  checkedPermissions.value = row.permissions || []
  permissionDialogVisible.value = true
  
  // 延迟展开第一级节点
  setTimeout(() => {
    permissionTree.value.forEach(node => {
      const treeNode = permissionTreeRef.value.getNode(node.id)
      if (treeNode) {
        treeNode.expanded = true
      }
    })
  }, 100)
}
```

### 2. 保存权限配置

```javascript
const handleConfirmPermission = async () => {
  const checkedKeys = permissionTreeRef.value.getCheckedKeys()
  const halfCheckedKeys = permissionTreeRef.value.getHalfCheckedKeys()
  
  try {
    await setRolePermissions(currentRole.value.id, {
      permissions: checkedKeys,
      halfCheckedPermissions: halfCheckedKeys
    })
    
    ElMessage.success('权限设置成功')
    permissionDialogVisible.value = false
  } catch (error) {
    ElMessage.error('权限设置失败')
  }
}
```

### 3. 获取权限摘要

```javascript
const getPermissionSummary = (role) => {
  const permissions = role.permissions || []
  const summary = []
  
  permissionTree.value.forEach(module => {
    let hasPermission = false
    module.children?.forEach(page => {
      page.children?.forEach(action => {
        if (permissions.includes(action.id)) {
          hasPermission = true
        }
      })
    })
    if (hasPermission) {
      summary.push(module.name)
    }
  })
  
  return summary.length > 0 ? summary : ['无权限']
}
```

## 权限验证

### 前端权限验证

```javascript
// 检查是否有某个权限
const hasPermission = (permissionId) => {
  const userPermissions = store.state.user.permissions || []
  return userPermissions.includes(permissionId)
}

// 检查是否有某个模块的权限
const hasModulePermission = (moduleId) => {
  const userPermissions = store.state.user.permissions || []
  return userPermissions.some(p => Math.floor(p / 100) === moduleId)
}

// 在模板中使用
<el-button v-if="hasPermission(111)" @click="handleView">
  查看
</el-button>
```

### 自定义指令

```javascript
// directives/permission.js
export default {
  mounted(el, binding) {
    const { value } = binding
    const userPermissions = store.state.user.permissions || []
    
    if (value && !userPermissions.includes(value)) {
      el.parentNode?.removeChild(el)
    }
  }
}

// 使用
<el-button v-permission="111" @click="handleView">
  查看
</el-button>
```

## 最佳实践

### 1. 权限粒度

- **模块级**: 控制整个功能模块的访问
- **页面级**: 控制具体页面的访问
- **操作级**: 控制页面内的具体操作（推荐）

### 2. 权限命名

- 使用清晰、描述性的名称
- 保持命名规范一致
- 添加详细的描述信息

### 3. 默认权限

为新角色设置合理的默认权限：

```javascript
const defaultPermissions = {
  'admin': 'all', // 管理员拥有所有权限
  'operator': [111, 112, 121, 122, 211, 212], // 运营人员基础权限
  'finance': [111, 521, 522, 523], // 财务人员财务相关权限
  'viewer': [111, 121, 211, 311] // 查看者只读权限
}
```

### 4. 权限继承

考虑实现权限继承机制：

```javascript
// 角色继承
const roleInheritance = {
  'super_admin': ['admin'],
  'admin': ['operator', 'finance'],
  'operator': ['viewer']
}
```

## 注意事项

1. **权限ID唯一性**: 确保每个权限ID在系统中唯一
2. **父子关系**: 维护正确的父子关系，避免循环引用
3. **性能优化**: 大量权限时考虑懒加载或虚拟滚动
4. **权限缓存**: 合理使用缓存减少API调用
5. **权限变更**: 权限变更后及时更新用户会话

## 扩展功能

### 1. 权限导入导出

```javascript
// 导出权限配置
const exportPermissions = () => {
  const data = {
    roleId: currentRole.value.id,
    roleName: currentRole.value.name,
    permissions: permissionTreeRef.value.getCheckedKeys(),
    exportTime: new Date().toISOString()
  }
  
  const blob = new Blob([JSON.stringify(data, null, 2)], { 
    type: 'application/json' 
  })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = `${currentRole.value.name}_permissions.json`
  a.click()
}

// 导入权限配置
const importPermissions = (file) => {
  const reader = new FileReader()
  reader.onload = (e) => {
    const data = JSON.parse(e.target.result)
    permissionTreeRef.value.setCheckedKeys(data.permissions)
  }
  reader.readAsText(file)
}
```

### 2. 权限对比

```javascript
// 对比两个角色的权限差异
const comparePermissions = (role1, role2) => {
  const perm1 = new Set(role1.permissions)
  const perm2 = new Set(role2.permissions)
  
  return {
    common: [...perm1].filter(p => perm2.has(p)),
    onlyInRole1: [...perm1].filter(p => !perm2.has(p)),
    onlyInRole2: [...perm2].filter(p => !perm1.has(p))
  }
}
```

### 3. 权限模板

```javascript
// 预设权限模板
const permissionTemplates = {
  'full_access': {
    name: '完全访问',
    description: '拥有所有权限',
    permissions: 'all'
  },
  'read_only': {
    name: '只读访问',
    description: '只能查看，不能修改',
    permissions: [111, 121, 211, 311, 411, 511]
  },
  'order_manager': {
    name: '订单管理员',
    description: '订单相关的所有权限',
    permissions: [111, 112, 113, 121, 122, 123, 131, 132, 133]
  }
}
```

## 故障排查

### 常见问题

1. **权限不生效**
   - 检查权限ID是否正确
   - 确认用户会话是否更新
   - 验证后端权限验证逻辑

2. **树形结构显示异常**
   - 检查数据结构是否完整
   - 确认node-key设置正确
   - 验证children字段是否存在

3. **父子联动失效**
   - 确认check-strictly设置为false
   - 检查权限ID是否唯一
   - 验证树形数据结构

## 总结

树形权限配置提供了直观、灵活的权限管理方式，通过三级结构清晰地组织系统权限，支持丰富的交互功能，能够满足复杂的权限管理需求。

