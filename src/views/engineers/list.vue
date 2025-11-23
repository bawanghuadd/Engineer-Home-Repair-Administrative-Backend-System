<template>
  <div class="engineer-list">
    <PageHeader title="工程师列表" description="管理和查看所有工程师信息">
      <template #extra>
        <el-button type="primary" @click="handleAdd">
          <el-icon><Plus /></el-icon>
          新增工程师
        </el-button>
      </template>
    </PageHeader>
    
    <!-- 搜索表单 -->
    <SearchForm :form-data="searchForm" @search="handleSearch" @reset="handleReset">
      <el-form-item label="工程师姓名">
        <el-input v-model="searchForm.name" placeholder="请输入工程师姓名" clearable />
      </el-form-item>
      <el-form-item label="联系电话">
        <el-input v-model="searchForm.phone" placeholder="请输入联系电话" clearable />
      </el-form-item>
      <el-form-item label="状态">
        <el-select v-model="searchForm.status" placeholder="请选择状态" clearable>
          <el-option label="在职" value="active" />
          <el-option label="离职" value="inactive" />
          <el-option label="停用" value="suspended" />
        </el-select>
      </el-form-item>
    </SearchForm>
    
    <!-- 工程师表格 -->
    <el-card shadow="never">
      <el-table v-loading="loading" :data="engineerList" style="width: 100%">
        <el-table-column prop="name" label="姓名" width="100" />
        <el-table-column prop="phone" label="联系电话" width="130" />
        <el-table-column prop="idCard" label="身份证号" width="180" />
        <el-table-column prop="skills" label="擅长技能" min-width="150">
          <template #default="{ row }">
            <el-tag
              v-for="skill in row.skills"
              :key="skill"
              size="small"
              style="margin-right: 5px;"
            >
              {{ skill }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="serviceAreas" label="服务区域" width="150">
          <template #default="{ row }">
            {{ row.serviceAreas.join('、') }}
          </template>
        </el-table-column>
        <el-table-column prop="currentOrders" label="当前订单" width="100" align="center" />
        <el-table-column prop="totalOrders" label="累计订单" width="100" align="center" />
        <el-table-column prop="rating" label="评分" width="120">
          <template #default="{ row }">
            <el-rate v-model="row.rating" disabled show-score text-color="#ff9900" />
          </template>
        </el-table-column>
        <el-table-column prop="status" label="状态" width="80">
          <template #default="{ row }">
            <el-tag :type="getStatusType(row.status)">
              {{ getStatusText(row.status) }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="canAccept" label="接单权限" width="100" align="center">
          <template #default="{ row }">
            <el-switch
              v-model="row.canAccept"
              @change="handlePermissionChange(row)"
            />
          </template>
        </el-table-column>
        <el-table-column label="操作" width="180" fixed="right">
          <template #default="{ row }">
            <el-button type="primary" link @click="handleEdit(row)">
              编辑
            </el-button>
            <el-button type="success" link @click="handleSetAreas(row)">
              服务区域
            </el-button>
            <el-button type="danger" link @click="handleDelete(row)">
              删除
            </el-button>
          </template>
        </el-table-column>
      </el-table>
      
      <!-- 分页 -->
      <div class="pagination-container">
        <el-pagination
          v-model:current-page="pagination.page"
          v-model:page-size="pagination.size"
          :total="pagination.total"
          :page-sizes="[10, 20, 50, 100]"
          layout="total, sizes, prev, pager, next, jumper"
          @size-change="handleSearch"
          @current-change="handleSearch"
        />
      </div>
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
        <el-form-item label="姓名" prop="name">
          <el-input v-model="form.name" placeholder="请输入姓名" />
        </el-form-item>
        <el-form-item label="联系电话" prop="phone">
          <el-input v-model="form.phone" placeholder="请输入联系电话" />
        </el-form-item>
        <el-form-item label="身份证号" prop="idCard">
          <el-input v-model="form.idCard" placeholder="请输入身份证号" />
        </el-form-item>
        <el-form-item label="擅长技能" prop="skills">
          <el-select
            v-model="form.skills"
            multiple
            placeholder="请选择擅长技能"
            style="width: 100%"
          >
            <el-option label="家电维修" value="家电维修" />
            <el-option label="水电维修" value="水电维修" />
            <el-option label="家具维修" value="家具维修" />
            <el-option label="门窗维修" value="门窗维修" />
            <el-option label="其他" value="其他" />
          </el-select>
        </el-form-item>
        <el-form-item label="状态" prop="status">
          <el-radio-group v-model="form.status">
            <el-radio label="active">在职</el-radio>
            <el-radio label="inactive">离职</el-radio>
            <el-radio label="suspended">停用</el-radio>
          </el-radio-group>
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="dialogVisible = false">取消</el-button>
        <el-button type="primary" @click="handleSubmit">确定</el-button>
      </template>
    </el-dialog>
    
    <!-- 设置服务区域对话框 -->
    <el-dialog
      v-model="areasDialogVisible"
      title="设置服务区域"
      width="500px"
    >
      <el-checkbox-group v-model="selectedAreas">
        <el-checkbox label="朝阳区" />
        <el-checkbox label="海淀区" />
        <el-checkbox label="东城区" />
        <el-checkbox label="西城区" />
        <el-checkbox label="丰台区" />
        <el-checkbox label="石景山区" />
        <el-checkbox label="通州区" />
        <el-checkbox label="大兴区" />
      </el-checkbox-group>
      <template #footer>
        <el-button @click="areasDialogVisible = false">取消</el-button>
        <el-button type="primary" @click="handleConfirmAreas">确定</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, reactive, computed, onMounted } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import PageHeader from '@/components/PageHeader.vue'
import SearchForm from '@/components/SearchForm.vue'

const loading = ref(false)
const engineerList = ref([])

const searchForm = reactive({
  name: '',
  phone: '',
  status: ''
})

const pagination = reactive({
  page: 1,
  size: 10,
  total: 0
})

const dialogVisible = ref(false)
const dialogTitle = computed(() => form.id ? '编辑工程师' : '新增工程师')
const formRef = ref(null)

const form = reactive({
  id: null,
  name: '',
  phone: '',
  idCard: '',
  skills: [],
  status: 'active'
})

const formRules = {
  name: [{ required: true, message: '请输入姓名', trigger: 'blur' }],
  phone: [
    { required: true, message: '请输入联系电话', trigger: 'blur' },
    { pattern: /^1[3-9]\d{9}$/, message: '请输入正确的手机号', trigger: 'blur' }
  ],
  idCard: [
    { required: true, message: '请输入身份证号', trigger: 'blur' },
    { pattern: /^\d{17}[\dXx]$/, message: '请输入正确的身份证号', trigger: 'blur' }
  ],
  skills: [{ required: true, message: '请选择擅长技能', trigger: 'change' }]
}

const areasDialogVisible = ref(false)
const currentEngineer = ref(null)
const selectedAreas = ref([])

// 模拟工程师数据
const mockEngineers = [
  {
    id: 1,
    name: '张工',
    phone: '13800138001',
    idCard: '110101199001011234',
    skills: ['家电维修', '水电维修'],
    serviceAreas: ['朝阳区', '海淀区'],
    currentOrders: 3,
    totalOrders: 156,
    rating: 4.8,
    status: 'active',
    canAccept: true
  },
  {
    id: 2,
    name: '李工',
    phone: '13800138002',
    idCard: '110101199002021234',
    skills: ['水电维修', '门窗维修'],
    serviceAreas: ['东城区', '西城区'],
    currentOrders: 5,
    totalOrders: 142,
    rating: 4.6,
    status: 'active',
    canAccept: true
  },
  {
    id: 3,
    name: '王工',
    phone: '13800138003',
    idCard: '110101199003031234',
    skills: ['家具维修'],
    serviceAreas: ['丰台区'],
    currentOrders: 2,
    totalOrders: 98,
    rating: 4.5,
    status: 'active',
    canAccept: true
  },
  {
    id: 4,
    name: '刘工',
    phone: '13800138004',
    idCard: '110101199004041234',
    skills: ['家电维修', '家具维修'],
    serviceAreas: ['朝阳区'],
    currentOrders: 0,
    totalOrders: 76,
    rating: 4.3,
    status: 'suspended',
    canAccept: false
  }
]

const getStatusType = (status) => {
  const typeMap = {
    active: 'success',
    inactive: 'info',
    suspended: 'warning'
  }
  return typeMap[status] || 'info'
}

const getStatusText = (status) => {
  const textMap = {
    active: '在职',
    inactive: '离职',
    suspended: '停用'
  }
  return textMap[status] || '未知'
}

const fetchEngineerList = async () => {
  loading.value = true
  try {
    await new Promise(resolve => setTimeout(resolve, 500))
    engineerList.value = mockEngineers
    pagination.total = mockEngineers.length
  } catch (error) {
    ElMessage.error('获取工程师列表失败')
  } finally {
    loading.value = false
  }
}

const handleSearch = () => {
  pagination.page = 1
  fetchEngineerList()
}

const handleReset = () => {
  Object.assign(searchForm, {
    name: '',
    phone: '',
    status: ''
  })
  handleSearch()
}

const handleAdd = () => {
  Object.assign(form, {
    id: null,
    name: '',
    phone: '',
    idCard: '',
    skills: [],
    status: 'active'
  })
  dialogVisible.value = true
}

const handleEdit = (row) => {
  Object.assign(form, {
    id: row.id,
    name: row.name,
    phone: row.phone,
    idCard: row.idCard,
    skills: [...row.skills],
    status: row.status
  })
  dialogVisible.value = true
}

const handleSubmit = async () => {
  await formRef.value.validate()
  try {
    await new Promise(resolve => setTimeout(resolve, 500))
    ElMessage.success(form.id ? '编辑成功' : '新增成功')
    dialogVisible.value = false
    fetchEngineerList()
  } catch (error) {
    ElMessage.error('操作失败')
  }
}

const handleDelete = (row) => {
  ElMessageBox.confirm('确定要删除该工程师吗?', '提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  }).then(async () => {
    try {
      await new Promise(resolve => setTimeout(resolve, 500))
      ElMessage.success('删除成功')
      fetchEngineerList()
    } catch (error) {
      ElMessage.error('删除失败')
    }
  }).catch(() => {})
}

const handlePermissionChange = async (row) => {
  try {
    await new Promise(resolve => setTimeout(resolve, 300))
    ElMessage.success(`已${row.canAccept ? '开启' : '关闭'}接单权限`)
  } catch (error) {
    ElMessage.error('操作失败')
    row.canAccept = !row.canAccept
  }
}

const handleSetAreas = (row) => {
  currentEngineer.value = row
  selectedAreas.value = [...row.serviceAreas]
  areasDialogVisible.value = true
}

const handleConfirmAreas = async () => {
  if (selectedAreas.value.length === 0) {
    ElMessage.warning('请至少选择一个服务区域')
    return
  }
  
  try {
    await new Promise(resolve => setTimeout(resolve, 500))
    currentEngineer.value.serviceAreas = [...selectedAreas.value]
    ElMessage.success('设置成功')
    areasDialogVisible.value = false
  } catch (error) {
    ElMessage.error('设置失败')
  }
}

onMounted(() => {
  fetchEngineerList()
})
</script>

<style scoped lang="scss">
.engineer-list {
  .pagination-container {
    display: flex;
    justify-content: flex-end;
    margin-top: 20px;
  }
}
</style>

