<template>
  <div class="login-page">
    <h1>登入</h1>
    <form @submit.prevent="handleLogin" class="login-form">
      <div class="form-group">
        <label for="username">帳號</label>
        <input
          v-model="username"
          type="text"
          id="username"
          placeholder="請輸入帳號（電子郵件）"
          required
        />
        <span v-if="errors.username" class="error-message">{{ errors.username }}</span>
      </div>
      <div class="form-group">
        <label for="password">密碼</label>
        <input
          v-model="password"
          type="password"
          id="password"
          placeholder="請輸入密碼（至少 8 個字符）"
          required
        />
        <span v-if="errors.password" class="error-message">{{ errors.password }}</span>
      </div>
      <button type="submit" class="primary-btn" :disabled="isLoading">
        <span v-if="isLoading">載入中...</span>
        <span v-else>登入</span>
      </button>
      <div v-if="loginSuccess" class="success-message">
        登入成功！即將前往文章後台。
      </div>
    </form>
  </div>
</template>

<script>
import { supabase } from '@/supabaseClient'

export default {
  data() {
    return {
      username: '',
      password: '',
      errors: {
        username: '',
        password: ''
      },
      isLoading: false,
      loginSuccess: false
    }
  },
  watch: {
    username(newValue) {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
      if (newValue && !emailRegex.test(newValue)) {
        this.errors.username = '請輸入有效的電子郵件格式'
      } else {
        this.errors.username = ''
      }
    },
    password(newValue) {
      if (newValue && newValue.length < 8) {
        this.errors.password = '密碼必須至少 8 個字符'
      } else {
        this.errors.password = ''
      }
    }
  },
  created() {
    const savedUsername = localStorage.getItem('username')
    if (savedUsername) {
      this.username = savedUsername
    }
  },
  methods: {
    validateForm() {
      this.errors = {
        username: '',
        password: ''
      }
      let isValid = true

      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
      if (!this.username) {
        this.errors.username = '請輸入帳號'
        isValid = false
      } else if (!emailRegex.test(this.username)) {
        this.errors.username = '請輸入有效的電子郵件格式'
        isValid = false
      }

      if (!this.password) {
        this.errors.password = '請輸入密碼'
        isValid = false
      } else if (this.password.length < 8) {
        this.errors.password = '密碼必須至少 8 個字符'
        isValid = false
      }

      return isValid
    },
    async handleLogin() {
      if (this.validateForm()) {
        this.isLoading = true
        try {
          const { data, error } = await supabase.auth.signInWithPassword({
            email: this.username.trim(),
            password: this.password
          })
          if (error) {
            this.errors.password = (error.code === 'invalid_credentials' || error.message === 'Invalid login credentials')
              ? '帳號或密碼錯誤'
              : `登入失敗：${error.message}`
            return
          }
          // 導覽列用來顯示登入狀態；實際權限由 Supabase 驗證
          localStorage.setItem('token', '1')
          localStorage.setItem('username', data.user.email)
          this.loginSuccess = true
          setTimeout(() => this.$router.push('/admin/blog'), 800)
        } catch (error) {
          console.error('登入失敗:', error)
          this.errors.username = '無法連線，請稍後再試'
        } finally {
          this.isLoading = false
        }
      }
    }
  }
}
</script>

<style scoped>
.login-page {
  max-width: 400px;
  margin: 60px auto 20px;
  padding: 20px;
  text-align: center;
}

.login-page h1 {
  color: #ff5733;
  font-size: 36px;
  margin-bottom: 20px;
}

.login-form {
  display: flex;
  flex-direction: column;
  gap: 15px;
}

.form-group {
  text-align: left;
}

.form-group label {
  display: block;
  font-size: 16px;
  color: #333;
  margin-bottom: 5px;
}

.form-group input {
  width: 100%;
  padding: 10px;
  font-size: 14px;
  border: 1px solid #ddd;
  border-radius: 5px;
  box-sizing: border-box;
}

.checkbox-group {
  display: flex;
  align-items: center;
}

.checkbox-group input {
  width: auto;
  margin-right: 10px;
}

.checkbox-group label {
  font-size: 14px;
}

.error-message {
  display: block;
  color: #ff0000;
  font-size: 12px;
  margin-top: 5px;
}

.success-message {
  background: #d4edda;
  color: #155724;
  padding: 10px;
  border-radius: 5px;
  margin-top: 15px;
  text-align: center;
}

.primary-btn {
  padding: 10px 20px;
  background: #ff5733;
  color: white;
  border: none;
  border-radius: 5px;
  cursor: pointer;
  font-size: 16px;
}

.primary-btn:hover {
  background: #e04e2d;
}

.primary-btn:disabled {
  background: #ccc;
  cursor: not-allowed;
}

.login-links {
  margin-top: 20px;
  display: flex;
  justify-content: space-between;
}

.link-btn {
  color: #ff5733;
  text-decoration: none;
  font-size: 14px;
}

.link-btn:hover {
  text-decoration: underline;
}
</style>