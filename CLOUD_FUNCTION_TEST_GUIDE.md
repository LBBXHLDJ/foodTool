# 云函数测试和使用指南

## 问题描述
用户在使用 `deleteMixin.js` 调用云函数 `deleteRecord` 时，遇到了以下错误：
```
【调试】云函数调用失败，详细错误: {"errCode":-1,"errMsg":"cloud.callFunction:fail Error: errCode: -501000  | errMsg: FunctionName parameter could not be found. 请前往云开发 AI 小助手查看问题： `https://tcb.cloud.tencent.com/dev#/helper/copilot?q=FUNCTION_NOT_FOUND`  (callId: 1764482609648-0.7859677522324908) (trace: 14:3:29 start->14:3:29 system error (Error: errCode: -501000  | errMsg: FunctionName parameter could not be found. 请前往云开发 AI 小助手查看问题： `https://tcb.cloud.tencent.com/dev#/helper/copilot?q=FUNCTION_NOT_FOUND),`  abort)"}
```

## 修复内容

### 1. 修改了 `deleteMixin.js` 文件
- 增加了更多的调试信息，包括云开发环境检查、`uni.cloud.callFunction` 类型检查
- 准备云函数调用参数并打印，确保 `name` 参数正确设置
- 尝试使用不同的云函数调用方式：将参数作为第一个参数，回调作为第二个参数

### 2. 创建了云函数测试页面
- 页面路径：`pages/test/test-cloud.vue`
- 可以通过微信开发者工具直接访问：`/pages/test/test-cloud`
- 功能：
  - 检查云开发环境
  - 调用 login 云函数
  - 测试 deleteRecord 云函数
  - 显示详细的调试日志

### 3. 更新了路由配置
- 在 `pages.json` 中添加了测试页面的路由配置

## 测试步骤

### 1. 打开测试页面
- 在微信开发者工具中，直接在地址栏输入：`/pages/test/test-cloud`
- 或者在 HBuilderX 中，点击「运行」→「运行到小程序模拟器」→「微信开发者工具」，然后在微信开发者工具中手动输入上述地址

### 2. 检查云开发环境
- 点击「检查云开发环境」按钮
- 查看结果和调试日志，确保：
  - 已检测到云开发环境
  - `uni.cloud.callFunction` 是一个函数

### 3. 调用 login 云函数
- 点击「调用 login 云函数」按钮
- 查看结果和调试日志，确保 login 云函数可以正常调用

### 4. 测试 deleteRecord 云函数
- 在输入框中输入一个有效的 recordId（可以从数据库中获取）
- 点击「测试 deleteRecord 云函数」按钮
- 查看结果和调试日志

## 可能的解决方案

### 方案 1：检查云函数调用方式
根据错误信息，可能是云函数调用方式不正确导致的。请检查：

```javascript
// 正确的调用方式 1：回调方式
uni.cloud.callFunction({
  name: 'deleteRecord',
  data: { recordId: record._id },
  success: (res) => {
    // 处理成功
  },
  fail: (err) => {
    // 处理失败
  }
});

// 正确的调用方式 2：Promise 方式
uni.cloud.callFunction({
  name: 'deleteRecord',
  data: { recordId: record._id }
}).then(res => {
  // 处理成功
}).catch(err => {
  // 处理失败
});
```

### 方案 2：检查云函数是否已部署
1. 在 HBuilderX 中，展开左侧「cloudfunctions」目录
2. 右键点击「deleteRecord」文件夹
3. 选择「上传并部署：云端安装依赖」
4. 等待部署完成
5. 检查云开发控制台，确认 `deleteRecord` 云函数已存在

### 方案 3：检查云开发环境是否正确
1. 打开微信开发者工具
2. 点击「设置」→「项目设置」→「云开发」
3. 确保已勾选「使用云开发」
4. 选择正确的云开发环境：`cloud1-6gyysqgb12e012ea`

### 方案 4：检查云函数名称是否正确
- 确保代码中调用的云函数名称与实际部署的云函数名称一致
- 检查 `deleteMixin.js` 中的云函数调用：`name: 'deleteRecord'`
- 检查云函数目录名称：`cloudfunctions/deleteRecord`

### 方案 5：检查微信开发者工具版本
- 确保微信开发者工具是最新版本
- 确保微信开发者工具中的小程序基础库是最新版本

### 方案 6：检查云函数代码
- 确保 `deleteRecord` 云函数的代码正确
- 检查 `cloudfunctions/deleteRecord/index.js` 文件
- 确保云函数初始化正确：

```javascript
// cloudfunctions/deleteRecord/index.js
const cloud = require('wx-server-sdk')

// 初始化 cloud
cloud.init({
  // env 参数说明：
  //   env 参数决定接下来小程序端调用云函数时使用的云环境 ID
  //   此处请填入环境 ID, 环境 ID 可打开云控制台查看
  //   如不填则使用默认环境（第一个创建的环境）
  // env: 'my-env-id',
  env: cloud.DYNAMIC_CURRENT_ENV
})

// 云函数入口函数
exports.main = async (event, context) => {
  // 函数逻辑
}
```

## 调试技巧

### 1. 查看微信开发者工具控制台
- 打开微信开发者工具
- 点击「控制台」标签
- 查看详细的调试日志，包括：
  - 云开发环境检查结果
  - 云函数调用参数
  - 云函数调用结果
  - 错误信息

### 2. 检查云开发控制台
- 登录 [云开发控制台](https://console.cloud.tencent.com/tcb)
- 选择正确的云开发环境：`cloud1-6gyysqgb12e012ea`
- 点击「云函数」标签，查看云函数列表
- 点击「deleteRecord」云函数，查看：
  - 云函数状态
  - 云函数日志
  - 云函数配置

### 3. 使用测试页面进行调试
- 在测试页面中，查看详细的调试日志
- 检查云函数调用参数，确保 `name` 参数正确设置
- 对比 login 云函数和 deleteRecord 云函数的调用结果，找出差异

## 预期结果

- 云开发环境检查：显示「已检测到云开发环境」
- login 云函数调用：返回成功，包含 openid
- deleteRecord 云函数调用：返回成功，或者明确的错误信息（如记录不存在）

## 后续步骤

1. 根据测试结果，确定问题所在
2. 如果问题仍然存在，请提供详细的测试日志
3. 可以尝试重新部署所有云函数
4. 可以尝试重启微信开发者工具和 HBuilderX

## 参考资料

- [微信小程序云开发文档](https://developers.weixin.qq.com/miniprogram/dev/wxcloud/basis/getting-started.html)
- [云函数调用错误码说明](https://developers.weixin.qq.com/miniprogram/dev/wxcloud/reference-errors.html)
- [云开发 AI 小助手](https://tcb.cloud.tencent.com/dev#/helper/copilot)
