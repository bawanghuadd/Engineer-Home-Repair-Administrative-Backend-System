<template>
  <div class="engineer-skills">
    <PageHeader title="工程师技能标签" description="管理工程师的技能标签" />
    
    <el-card shadow="never">
      <el-table v-loading="loading" :data="engineerList" style="width: 100%">
        <el-table-column prop="name" label="工程师" width="120" />
        <el-table-column prop="phone" label="联系电话" width="130" />
        <el-table-column prop="skills" label="技能标签" min-width="300">
          <template #default="{ row }">
            <el-tag
              v-for="skill in row.skills"
              :key="skill"
              style="margin-right: 5px;"
              closable
              @close="handleRemoveSkill(row, skill)"
            >
              {{ skill }}
            </el-tag>
            <el-button type="primary" link @click="handleAddSkill(row)">
              <el-icon><Plus /></el-icon>
              添加
            </el-button>
          </template>
        </el-table-column>
      </el-table>
    </el-card>
    
    <el-dialog v-model="dialogVisible" title="添加技能标签" width="500px">
      <el-select v-model="selectedSkills" multiple placeholder="请选择技能标签" style="width: 100%">
        <el-option label="家电维修" value="家电维修" />
        <el-option label="水电维修" value="水电维修" />
        <el-option label="家具维修" value="家具维修" />
        <el-option label="门窗维修" value="门窗维修" />
        <el-option label="管道疏通" value="管道疏通" />
        <el-option label="电路维修" value="电路维修" />
      </el-select>
      <template #footer>
        <el-button @click="dialogVisible = false">取消</el-button>
        <el-button type="primary" @click="handleConfirm">确定</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { ElMessage } from 'element-plus'
import PageHeader from '@/components/PageHeader.vue'

const loading = ref(false)
const engineerList = ref([])
const dialogVisible = ref(false)
const currentEngineer = ref(null)
const selectedSkills = ref([])

const mockEngineers = [
  { id: 1, name: '张工', phone: '13800138001', skills: ['家电维修', '水电维修'] },
  { id: 2, name: '李工', phone: '13800138002', skills: ['家具维修'] }
]

const fetchEngineerList = async () => {
  loading.value = true
  try {
    await new Promise(resolve => setTimeout(resolve, 500))
    engineerList.value = mockEngineers
  } finally {
    loading.value = false
  }
}

const handleAddSkill = (row) => {
  currentEngineer.value = row
  selectedSkills.value = []
  dialogVisible.value = true
}

const handleRemoveSkill = (row, skill) => {
  row.skills = row.skills.filter(s => s !== skill)
  ElMessage.success('技能标签已移除')
}

const handleConfirm = () => {
  if (currentEngineer.value) {
    currentEngineer.value.skills.push(...selectedSkills.value)
    ElMessage.success('技能标签添加成功')
    dialogVisible.value = false
  }
}

onMounted(() => {
  fetchEngineerList()
})
</script>

