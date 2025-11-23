<template>
  <div class="system-roles">
    <PageHeader title="角色权限" description="管理系统角色和权限">
      <template #extra>
        <el-button type="primary" @click="handleAdd">
          <el-icon><Plus /></el-icon>
          新增角色
        </el-button>
      </template>
    </PageHeader>
    
    <el-card shadow="never">
      <el-table v-loading="loading" :data="roleList" style="width: 100%">
        <el-table-column prop="name" label="角色名称" width="150" />
        <el-table-column prop="code" label="角色编码" width="150" />
        <el-table-column prop="description" label="角色描述" min-width="200" />
        <el-table-column prop="userCount" label="用户数" width="100" align="center" />
        <el-table-column label="权限配置" min-width="300">
          <template #default="{ row }">
            <el-tag 
              v-for="perm in getPermissionSummary(row)" 
              :key="perm"
              size="small"
              style="margin-right: 5px; margin-bottom: 5px;"
            >
              {{ perm }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="createTime" label="创建时间" width="160">
          <template #default="{ row }">
            {{ formatDate(row.createTime) }}
          </template>
        </el-table-column>
        <el-table-column label="操作" width="200" fixed="right">
          <template #default="{ row }">
            <el-button type="primary" link @click="handleSetPermission(row)">
              设置权限
            </el-button>
            <el-button type="primary" link @click="handleEdit(row)">
              编辑
            </el-button>
            <el-button type="danger" link @click="handleDelete(row)">
              删除
            </el-button>
          </template>
        </el-table-column>
      </el-table>
    </el-card>
    
    <!-- 新增/编辑对话框 -->
    <el-dialog
      v-model="dialogVisible"
      :title="dialogTitle"
      width="600px"
    >
      <el-form
        ref="formRef"
        :model="form"
        :rules="formRules"
        label-width="100px"
      >
        <el-form-item label="角色名称" prop="name">
          <el-input v-model="form.name" placeholder="请输入角色名称" />
        </el-form-item>
        <el-form-item label="角色编码" prop="code">
          <el-input v-model="form.code" placeholder="请输入角色编码" :disabled="!!form.id" />
        </el-form-item>
        <el-form-item label="角色描述" prop="description">
          <el-input
            v-model="form.description"
            type="textarea"
            :rows="3"
            placeholder="请输入角色描述"
          />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="dialogVisible = false">取消</el-button>
        <el-button type="primary" @click="handleSubmit">确定</el-button>
      </template>
    </el-dialog>
    
    <!-- 设置权限对话框 - 树形配置 -->
    <el-dialog
      v-model="permissionDialogVisible"
      title="设置权限"
      width="800px"
      :close-on-click-modal="false"
    >
      <div class="permission-config">
        <div class="permission-header">
          <el-input
            v-model="permissionSearchText"
            placeholder="搜索权限"
            clearable
            style="width: 300px; margin-bottom: 16px;"
          >
            <template #prefix>
              <el-icon><Search /></el-icon>
            </template>
          </el-input>
          <div class="permission-actions">
            <el-button size="small" @click="handleExpandAll">展开全部</el-button>
            <el-button size="small" @click="handleCollapseAll">收起全部</el-button>
            <el-button size="small" @click="handleCheckAll">全选</el-button>
            <el-button size="small" @click="handleUncheckAll">取消全选</el-button>
          </div>
        </div>
        
        <el-alert
          title="权限说明"
          type="info"
          :closable="false"
          style="margin-bottom: 16px;"
        >
          <template #default>
            <div style="font-size: 13px;">
              <p style="margin: 0 0 8px 0;">• 勾选父节点将自动勾选所有子节点</p>
              <p style="margin: 0 0 8px 0;">• 部分勾选的父节点显示为半选状态</p>
              <p style="margin: 0;">• 不同颜色标签代表不同权限类型：模块(蓝色)、页面(绿色)、操作(橙色)</p>
            </div>
          </template>
        </el-alert>
        
        <el-scrollbar height="500px">
          <el-tree
            ref="permissionTreeRef"
            :data="filteredPermissionTree"
            :props="treeProps"
            show-checkbox
            node-key="id"
            :default-checked-keys="checkedPermissions"
            :default-expand-all="false"
            :filter-node-method="filterNode"
            :check-strictly="false"
            class="permission-tree"
          >
            <template #default="{ node, data }">
              <div class="custom-tree-node">
                <span class="node-label">
                  <el-icon v-if="data.icon" style="margin-right: 5px;">
                    <component :is="data.icon" />
                  </el-icon>
                  {{ node.label }}
                </span>
                <el-tag 
                  :type="getPermissionType(data.type)" 
                  size="small"
                  effect="plain"
                  style="margin-left: 8px;"
                >
                  {{ data.type }}
                </el-tag>
                <span v-if="data.description" class="node-description">
                  {{ data.description }}
                </span>
              </div>
            </template>
          </el-tree>
        </el-scrollbar>
        
        <div class="permission-summary">
          <el-divider />
          <div style="display: flex; justify-content: space-between; align-items: center;">
            <span style="color: #909399; font-size: 13px;">
              已选择 <strong style="color: #409EFF;">{{ checkedCount }}</strong> 项权限
            </span>
            <el-button type="primary" link @click="handleViewChecked">
              查看已选权限
            </el-button>
          </div>
        </div>
      </div>
      <template #footer>
        <el-button @click="permissionDialogVisible = false">取消</el-button>
        <el-button type="primary" @click="handleConfirmPermission">确定</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, reactive, computed, onMounted, watch } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import { formatDate } from '@/utils'
import PageHeader from '@/components/PageHeader.vue'
import { 
  Document, 
  List, 
  User, 
  Setting, 
  DataAnalysis, 
  Tools,
  View,
  Edit,
  Delete,
  Plus,
  Check,
  Search
} from '@element-plus/icons-vue'

const loading = ref(false)
const roleList = ref([])

const dialogVisible = ref(false)
const dialogTitle = computed(() => form.id ? '编辑角色' : '新增角色')
const formRef = ref(null)

const form = reactive({
  id: null,
  name: '',
  code: '',
  description: ''
})

const formRules = {
  name: [{ required: true, message: '请输入角色名称', trigger: 'blur' }],
  code: [{ required: true, message: '请输入角色编码', trigger: 'blur' }]
}

const permissionDialogVisible = ref(false)
const permissionTreeRef = ref(null)
const currentRole = ref(null)
const checkedPermissions = ref([])
const permissionSearchText = ref('')

// 树形配置属性
const treeProps = {
  children: 'children',
  label: 'name'
}

// 模拟角色数据
const mockRoles = [
  {
    id: 1,
    name: '管理员',
    code: 'admin',
    description: '系统管理员,拥有所有权限',
    userCount: 1,
    permissions: [111, 112, 113, 121, 122, 123, 131, 132, 133, 141, 142, 143, 211, 212, 213, 221, 222, 223, 231, 232, 233, 311, 312, 313, 321, 322, 323, 411, 412, 413, 421, 422, 423, 511, 512, 513, 521, 522, 523, 531, 532, 533, 541, 542, 543, 611, 612, 613, 621, 622, 623, 631, 632, 633],
    createTime: '2023-01-01 00:00:00'
  },
  {
    id: 2,
    name: '运营',
    code: 'operator',
    description: '运营人员,负责日常运营管理',
    userCount: 5,
    permissions: [111, 112, 121, 122, 131, 132, 211, 212, 221, 222, 311, 312, 321, 322, 511, 512, 521, 522],
    createTime: '2023-01-01 00:00:00'
  },
  {
    id: 3,
    name: '财务',
    code: 'finance',
    description: '财务人员,负责财务相关工作',
    userCount: 2,
    permissions: [111, 112, 521, 522, 523],
    createTime: '2023-01-01 00:00:00'
  }
]

// 完整的权限树结构 - 三级树形配置
const permissionTree = ref([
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
      },
      {
        id: 12,
        name: '订单详情',
        type: '页面',
        icon: 'Document',
        description: '订单详细信息',
        children: [
          { id: 121, name: '查看详情', type: '操作', icon: 'View', description: '查看订单详细信息' },
          { id: 122, name: '编辑订单', type: '操作', icon: 'Edit', description: '编辑订单信息' },
          { id: 123, name: '取消订单', type: '操作', icon: 'Delete', description: '取消订单' }
        ]
      },
      {
        id: 13,
        name: '订单分配',
        type: '页面',
        icon: 'User',
        description: '分配工程师',
        children: [
          { id: 131, name: '分配工程师', type: '操作', icon: 'User', description: '为订单分配工程师' },
          { id: 132, name: '更换工程师', type: '操作', icon: 'User', description: '更换订单工程师' },
          { id: 133, name: '查看分配记录', type: '操作', icon: 'List', description: '查看历史分配记录' }
        ]
      },
      {
        id: 14,
        name: '订单状态',
        type: '页面',
        icon: 'Setting',
        description: '订单状态管理',
        children: [
          { id: 141, name: '更新状态', type: '操作', icon: 'Edit', description: '更新订单状态' },
          { id: 142, name: '查看状态历史', type: '操作', icon: 'List', description: '查看状态变更历史' },
          { id: 143, name: '状态回退', type: '操作', icon: 'Setting', description: '回退订单状态' }
        ]
      }
    ]
  },
  {
    id: 2,
    name: '工程师管理',
    type: '模块',
    icon: 'User',
    description: '工程师相关功能',
    children: [
      {
        id: 21,
        name: '工程师列表',
        type: '页面',
        icon: 'List',
        description: '工程师列表管理',
        children: [
          { id: 211, name: '查看列表', type: '操作', icon: 'View', description: '查看工程师列表' },
          { id: 212, name: '添加工程师', type: '操作', icon: 'Plus', description: '添加新工程师' },
          { id: 213, name: '删除工程师', type: '操作', icon: 'Delete', description: '删除工程师' }
        ]
      },
      {
        id: 22,
        name: '资质审核',
        type: '页面',
        icon: 'Check',
        description: '审核工程师资质',
        children: [
          { id: 221, name: '审核资质', type: '操作', icon: 'Check', description: '审核工程师资质' },
          { id: 222, name: '查看资质', type: '操作', icon: 'View', description: '查看资质信息' },
          { id: 223, name: '驳回申请', type: '操作', icon: 'Delete', description: '驳回资质申请' }
        ]
      },
      {
        id: 23,
        name: '绩效统计',
        type: '页面',
        icon: 'DataAnalysis',
        description: '工程师绩效',
        children: [
          { id: 231, name: '查看绩效', type: '操作', icon: 'View', description: '查看绩效数据' },
          { id: 232, name: '导出报表', type: '操作', icon: 'Document', description: '导出绩效报表' },
          { id: 233, name: '绩效评分', type: '操作', icon: 'Edit', description: '评定绩效分数' }
        ]
      }
    ]
  },
  {
    id: 3,
    name: '客户管理',
    type: '模块',
    icon: 'User',
    description: '客户相关功能',
    children: [
      {
        id: 31,
        name: '客户列表',
        type: '页面',
        icon: 'List',
        description: '客户列表管理',
        children: [
          { id: 311, name: '查看客户', type: '操作', icon: 'View', description: '查看客户信息' },
          { id: 312, name: '编辑客户', type: '操作', icon: 'Edit', description: '编辑客户信息' },
          { id: 313, name: '删除客户', type: '操作', icon: 'Delete', description: '删除客户' }
        ]
      },
      {
        id: 32,
        name: '投诉反馈',
        type: '页面',
        icon: 'Document',
        description: '处理客户投诉',
        children: [
          { id: 321, name: '查看投诉', type: '操作', icon: 'View', description: '查看投诉内容' },
          { id: 322, name: '处理投诉', type: '操作', icon: 'Edit', description: '处理投诉' },
          { id: 323, name: '关闭投诉', type: '操作', icon: 'Check', description: '关闭投诉' }
        ]
      }
    ]
  },
  {
    id: 4,
    name: '服务管理',
    type: '模块',
    icon: 'Tools',
    description: '服务相关功能',
    children: [
      {
        id: 41,
        name: '维修品类',
        type: '页面',
        icon: 'List',
        description: '维修品类管理',
        children: [
          { id: 411, name: '查看品类', type: '操作', icon: 'View', description: '查看维修品类' },
          { id: 412, name: '添加品类', type: '操作', icon: 'Plus', description: '添加新品类' },
          { id: 413, name: '删除品类', type: '操作', icon: 'Delete', description: '删除品类' }
        ]
      },
      {
        id: 42,
        name: '服务流程',
        type: '页面',
        icon: 'Setting',
        description: '服务流程配置',
        children: [
          { id: 421, name: '查看流程', type: '操作', icon: 'View', description: '查看服务流程' },
          { id: 422, name: '编辑流程', type: '操作', icon: 'Edit', description: '编辑服务流程' },
          { id: 423, name: '删除流程', type: '操作', icon: 'Delete', description: '删除流程' }
        ]
      }
    ]
  },
  {
    id: 5,
    name: '数据统计',
    type: '模块',
    icon: 'DataAnalysis',
    description: '数据统计分析',
    children: [
      {
        id: 51,
        name: '订单统计',
        type: '页面',
        icon: 'DataAnalysis',
        description: '订单数据统计',
        children: [
          { id: 511, name: '查看统计', type: '操作', icon: 'View', description: '查看订单统计' },
          { id: 512, name: '导出数据', type: '操作', icon: 'Document', description: '导出统计数据' },
          { id: 513, name: '自定义报表', type: '操作', icon: 'Edit', description: '自定义统计报表' }
        ]
      },
      {
        id: 52,
        name: '营收统计',
        type: '页面',
        icon: 'DataAnalysis',
        description: '营收数据统计',
        children: [
          { id: 521, name: '查看营收', type: '操作', icon: 'View', description: '查看营收数据' },
          { id: 522, name: '导出报表', type: '操作', icon: 'Document', description: '导出营收报表' },
          { id: 523, name: '财务分析', type: '操作', icon: 'DataAnalysis', description: '财务数据分析' }
        ]
      },
      {
        id: 53,
        name: '客户来源',
        type: '页面',
        icon: 'DataAnalysis',
        description: '客户来源分析',
        children: [
          { id: 531, name: '查看来源', type: '操作', icon: 'View', description: '查看客户来源' },
          { id: 532, name: '来源分析', type: '操作', icon: 'DataAnalysis', description: '分析客户来源' },
          { id: 533, name: '导出数据', type: '操作', icon: 'Document', description: '导出来源数据' }
        ]
      },
      {
        id: 54,
        name: '服务满意度',
        type: '页面',
        icon: 'DataAnalysis',
        description: '满意度统计',
        children: [
          { id: 541, name: '查看满意度', type: '操作', icon: 'View', description: '查看满意度数据' },
          { id: 542, name: '满意度分析', type: '操作', icon: 'DataAnalysis', description: '分析满意度' },
          { id: 543, name: '导出报告', type: '操作', icon: 'Document', description: '导出满意度报告' }
        ]
      }
    ]
  },
  {
    id: 6,
    name: '系统设置',
    type: '模块',
    icon: 'Setting',
    description: '系统配置管理',
    children: [
      {
        id: 61,
        name: '用户管理',
        type: '页面',
        icon: 'User',
        description: '系统用户管理',
        children: [
          { id: 611, name: '查看用户', type: '操作', icon: 'View', description: '查看用户列表' },
          { id: 612, name: '添加用户', type: '操作', icon: 'Plus', description: '添加新用户' },
          { id: 613, name: '删除用户', type: '操作', icon: 'Delete', description: '删除用户' }
        ]
      },
      {
        id: 62,
        name: '角色权限',
        type: '页面',
        icon: 'Setting',
        description: '角色权限配置',
        children: [
          { id: 621, name: '查看角色', type: '操作', icon: 'View', description: '查看角色列表' },
          { id: 622, name: '配置权限', type: '操作', icon: 'Setting', description: '配置角色权限' },
          { id: 623, name: '删除角色', type: '操作', icon: 'Delete', description: '删除角色' }
        ]
      },
      {
        id: 63,
        name: '通知模板',
        type: '页面',
        icon: 'Document',
        description: '通知模板管理',
        children: [
          { id: 631, name: '查看模板', type: '操作', icon: 'View', description: '查看通知模板' },
          { id: 632, name: '编辑模板', type: '操作', icon: 'Edit', description: '编辑通知模板' },
          { id: 633, name: '删除模板', type: '操作', icon: 'Delete', description: '删除模板' }
        ]
      }
    ]
  }
])

// 过滤后的权限树
const filteredPermissionTree = computed(() => {
  if (!permissionSearchText.value) {
    return permissionTree.value
  }
  return filterTree(permissionTree.value, permissionSearchText.value)
})

// 已选权限数量
const checkedCount = computed(() => {
  if (!permissionTreeRef.value) return 0
  const checkedKeys = permissionTreeRef.value.getCheckedKeys()
  return checkedKeys.length
})

// 过滤树节点
const filterTree = (tree, searchText) => {
  const result = []
  tree.forEach(node => {
    const newNode = { ...node }
    if (node.name.toLowerCase().includes(searchText.toLowerCase())) {
      result.push(newNode)
    } else if (node.children) {
      const filteredChildren = filterTree(node.children, searchText)
      if (filteredChildren.length > 0) {
        newNode.children = filteredChildren
        result.push(newNode)
      }
    }
  })
  return result
}

// 过滤节点方法
const filterNode = (value, data) => {
  if (!value) return true
  return data.name.toLowerCase().includes(value.toLowerCase())
}

// 获取权限类型标签颜色
const getPermissionType = (type) => {
  const typeMap = {
    '模块': 'primary',
    '页面': 'success',
    '操作': 'warning'
  }
  return typeMap[type] || 'info'
}

// 获取权限摘要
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

// 展开全部
const handleExpandAll = () => {
  const allKeys = []
  const collectKeys = (nodes) => {
    nodes.forEach(node => {
      allKeys.push(node.id)
      if (node.children) {
        collectKeys(node.children)
      }
    })
  }
  collectKeys(permissionTree.value)
  
  allKeys.forEach(key => {
    const node = permissionTreeRef.value.getNode(key)
    if (node) {
      node.expanded = true
    }
  })
}

// 收起全部
const handleCollapseAll = () => {
  const allKeys = []
  const collectKeys = (nodes) => {
    nodes.forEach(node => {
      allKeys.push(node.id)
      if (node.children) {
        collectKeys(node.children)
      }
    })
  }
  collectKeys(permissionTree.value)
  
  allKeys.forEach(key => {
    const node = permissionTreeRef.value.getNode(key)
    if (node) {
      node.expanded = false
    }
  })
}

// 全选
const handleCheckAll = () => {
  const allKeys = []
  const collectLeafKeys = (nodes) => {
    nodes.forEach(node => {
      if (!node.children || node.children.length === 0) {
        allKeys.push(node.id)
      } else {
        collectLeafKeys(node.children)
      }
    })
  }
  collectLeafKeys(permissionTree.value)
  permissionTreeRef.value.setCheckedKeys(allKeys)
}

// 取消全选
const handleUncheckAll = () => {
  permissionTreeRef.value.setCheckedKeys([])
}

// 查看已选权限
const handleViewChecked = () => {
  const checkedKeys = permissionTreeRef.value.getCheckedKeys()
  const checkedNodes = permissionTreeRef.value.getCheckedNodes()
  
  const message = checkedNodes.map(node => node.name).join('、')
  ElMessageBox.alert(
    message || '未选择任何权限',
    `已选择 ${checkedKeys.length} 项权限`,
    {
      confirmButtonText: '确定',
      type: 'info'
    }
  )
}

// 监听搜索文本变化
watch(permissionSearchText, (val) => {
  permissionTreeRef.value?.filter(val)
})

const fetchRoleList = async () => {
  loading.value = true
  try {
    await new Promise(resolve => setTimeout(resolve, 500))
    roleList.value = mockRoles
  } catch (error) {
    ElMessage.error('获取角色列表失败')
  } finally {
    loading.value = false
  }
}

const handleAdd = () => {
  Object.assign(form, {
    id: null,
    name: '',
    code: '',
    description: ''
  })
  dialogVisible.value = true
}

const handleEdit = (row) => {
  Object.assign(form, {
    id: row.id,
    name: row.name,
    code: row.code,
    description: row.description
  })
  dialogVisible.value = true
}

const handleSubmit = async () => {
  await formRef.value.validate()
  try {
    await new Promise(resolve => setTimeout(resolve, 500))
    ElMessage.success(form.id ? '编辑成功' : '新增成功')
    dialogVisible.value = false
    fetchRoleList()
  } catch (error) {
    ElMessage.error('操作失败')
  }
}

const handleDelete = (row) => {
  ElMessageBox.confirm('确定要删除该角色吗?', '提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  }).then(async () => {
    try {
      await new Promise(resolve => setTimeout(resolve, 500))
      ElMessage.success('删除成功')
      fetchRoleList()
    } catch (error) {
      ElMessage.error('删除失败')
    }
  }).catch(() => {})
}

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

const handleConfirmPermission = async () => {
  const checkedKeys = permissionTreeRef.value.getCheckedKeys()
  const halfCheckedKeys = permissionTreeRef.value.getHalfCheckedKeys()
  const allKeys = [...checkedKeys, ...halfCheckedKeys]
  
  try {
    // 更新角色权限
    const role = roleList.value.find(r => r.id === currentRole.value.id)
    if (role) {
      role.permissions = checkedKeys
    }
    
    await new Promise(resolve => setTimeout(resolve, 500))
    ElMessage.success('权限设置成功')
    permissionDialogVisible.value = false
  } catch (error) {
    ElMessage.error('权限设置失败')
  }
}

onMounted(() => {
  fetchRoleList()
})
</script>

<style scoped lang="scss">
.system-roles {
  .permission-config {
    .permission-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 16px;
      
      .permission-actions {
        display: flex;
        gap: 8px;
      }
    }
    
    .permission-tree {
      :deep(.el-tree-node__content) {
        height: auto;
        padding: 8px 0;
        
        &:hover {
          background-color: #f5f7fa;
        }
      }
      
      .custom-tree-node {
        flex: 1;
        display: flex;
        align-items: center;
        padding-right: 16px;
        
        .node-label {
          display: flex;
          align-items: center;
          font-size: 14px;
          font-weight: 500;
        }
        
        .node-description {
          margin-left: auto;
          font-size: 12px;
          color: #909399;
        }
      }
    }
    
    .permission-summary {
      margin-top: 16px;
    }
  }
}
</style>

