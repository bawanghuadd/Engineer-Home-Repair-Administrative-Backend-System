<template>
  <div class="login-container">
    <div class="login-box">
      <div class="login-header">
        <h2 class="title">工程师维修管理系统</h2>
        <p class="subtitle">Engineer Home Repair Administrative System</p>
      </div>
      
      <el-form
        ref="loginFormRef"
        :model="loginForm"
        :rules="loginRules"
        class="login-form"
      >
        <el-form-item prop="username">
          <el-input
            v-model="loginForm.username"
            placeholder="请输入用户名"
            size="large"
            clearable
          >
            <template #prefix>
              <el-icon><User /></el-icon>
            </template>
          </el-input>
        </el-form-item>
        
        <el-form-item prop="password">
          <el-input
            v-model="loginForm.password"
            type="password"
            placeholder="请输入密码"
            size="large"
            show-password
            @keyup.enter="handleLogin"
          >
            <template #prefix>
              <el-icon><Lock /></el-icon>
            </template>
          </el-input>
        </el-form-item>
        
        <el-form-item>
          <el-button
            type="primary"
            size="large"
            :loading="loading"
            class="login-btn"
            @click="handleLogin"
          >
            {{ loading ? '登录中...' : '登录' }}
          </el-button>
        </el-form-item>
      </el-form>
      
      <div class="login-footer">
        <el-divider>测试账号</el-divider>
        <div class="test-accounts">
          <el-tag>管理员: admin / admin123</el-tag>
          <el-tag type="success">运营: operator / operator123</el-tag>
          <el-tag type="warning">财务: finance / finance123</el-tag>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue'
import { useRouter } from 'vue-router'
import { useUserStore } from '@/stores/user'
import { ElMessage } from 'element-plus'

const router = useRouter()
const userStore = useUserStore()

const loginFormRef = ref(null)
const loading = ref(false)

const loginForm = reactive({
  username: '',
  password: ''
})

const loginRules = {
  username: [
    { required: true, message: '请输入用户名', trigger: 'blur' }
  ],
  password: [
    { required: true, message: '请输入密码', trigger: 'blur' },
    { min: 6, message: '密码长度不能少于6位', trigger: 'blur' }
  ]
}

const handleLogin = async () => {
  await loginFormRef.value.validate()
  loading.value = true
  
  try {
    // 调用store的登录方法
    await userStore.login(loginForm)
    
    // 保存用户信息到localStorage
    localStorage.setItem('userInfo', JSON.stringify(userStore.userInfo))
    
    ElMessage.success('登录成功')
    router.push('/')
  } catch (error) {
    ElMessage.error('登录失败: ' + error.message)
  } finally {
    loading.value = false
  }
}
</script>

<style scoped lang="scss">
.login-container {
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 100vh;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  
  .login-box {
    width: 450px;
    padding: 40px;
    background: #fff;
    border-radius: 10px;
    box-shadow: 0 15px 35px rgba(0, 0, 0, 0.2);
    
    .login-header {
      text-align: center;
      margin-bottom: 40px;
      
      .title {
        font-size: 28px;
        font-weight: 600;
        color: #303133;
        margin: 0 0 10px 0;
      }
      
      .subtitle {
        font-size: 14px;
        color: #909399;
        margin: 0;
      }
    }
    
    .login-form {
      .login-btn {
        width: 100%;
        margin-top: 10px;
      }
    }
    
    .login-footer {
      margin-top: 30px;
      
      .test-accounts {
        display: flex;
        flex-direction: column;
        gap: 10px;
        align-items: center;
        
        .el-tag {
          font-size: 12px;
        }
      }
    }
  }
}
</style>

