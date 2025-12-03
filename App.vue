<template>
  <view class="app-container">
    <!-- Uniapp会自动渲染对应页面，无需router-view -->
  </view>
</template>

<script>
// 全局数据
export default {
  globalData: {
    openid: null
  },
  data() {
    return {
      loginRetryCount: 0,
      maxLoginRetries: 3 // 最大重试次数
    }
  },
  onLaunch() {
    console.log('App Launch')
    // 初始化云开发
    if (wx && wx.cloud) {
      wx.cloud.init({
        env: 'cloud1-6gyysqgb12e012ea',
        traceUser: true
      })
      console.log('【调试】云开发初始化成功')
    } else {
      console.error('【错误】wx.cloud 未定义，请确保已开启云开发功能')
    }
    this.login()
  },
  methods: {
    login() {
      console.log('【调试】开始登录，重试次数:', this.loginRetryCount)
      
      // 检查云开发是否初始化
      console.log('【调试】云开发对象:', uniCloud)
      
      uniCloud.callFunction({
        name: 'login',
        success: (res) => {
          console.log('【调试】login云函数调用成功:', res)
          
          if (res.result && res.result.openid) {
            this.globalData.openid = res.result.openid
            console.log('【登录成功】openid:', this.globalData.openid)
            // 重置重试计数器
            this.loginRetryCount = 0
          } else {
            console.error('【错误】login云函数返回结果异常:', res)
          }
        },
        fail: (err) => {
          console.error('【错误】login云函数调用失败:', JSON.stringify(err))
          
          this.loginRetryCount++
          
          // 限制重试次数
          if (this.loginRetryCount <= this.maxLoginRetries) {
            // 尝试重新初始化云开发
            console.log('【调试】尝试重新初始化云开发')
            if (wx && wx.cloud) {
              wx.cloud.init({
                env: 'cloud1-6gyysqgb12e012ea',
                traceUser: true
              })
            }
            
            // 重新登录
            setTimeout(() => {
              this.login()
            }, 1000)
          } else {
            console.error('【错误】登录重试次数已达上限，停止重试')
            // 显示友好的错误提示
            uni.showToast({
              title: '登录失败，请检查网络或稍后重试',
              icon: 'none'
            })
          }
        }
      })
    }
  }
}
</script>

<style>
/* 全局样式 */
.container {
  display: flex;
  flex-direction: column;
  align-items: center;
  box-sizing: border-box;
}

button {
  background: initial;
}

button:focus {
  outline: 0;
}

button::after {
  border: none;
}

page {
  background: #f6f6f6;
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
}
</style>