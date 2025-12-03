# HBuilderX 使用说明

## 项目概述
这是一个使用 HBuilderX 开发的 UniApp 项目，包含云开发功能。由于项目依赖 HBuilderX 的特定构建环境，建议使用 HBuilderX 来运行和调试。

## 前提条件
1. 已安装 HBuilderX（建议使用最新版本）
2. 已安装微信开发者工具
3. 已开通微信小程序云开发环境

## 运行步骤

### 1. 打开项目
- 打开 HBuilderX
- 点击「文件」→「打开目录」
- 选择项目根目录 `d:\foodGoodTool\uniapp-foodtool`

### 2. 配置云开发环境
- 在 HBuilderX 中，点击「manifest.json」文件
- 切换到「微信小程序配置」选项卡
- 确保「云开发」配置正确：
  - 云函数根目录：`cloudfunctions/`
  - 云开发环境 ID：`cloud1-6gyysqgb12e012ea`（已在代码中配置）

### 3. 部署云函数
- 在 HBuilderX 中，展开左侧「cloudfunctions」目录
- 右键点击「deleteRecord」文件夹
- 选择「上传并部署：云端安装依赖」
- 同样操作「login」文件夹
- 等待部署完成

### 4. 运行项目
- 在 HBuilderX 中，点击顶部菜单栏的「运行」→「运行到小程序模拟器」→「微信开发者工具」
- HBuilderX 会自动编译项目并打开微信开发者工具
- 在微信开发者工具中，点击「编译」按钮
- 等待编译完成后，即可在模拟器中查看和使用应用

## 云函数调用问题排查

### 常见问题：云函数调用失败，提示 "FunctionName parameter could not be found"

#### 解决方案：
1. **检查云函数名称是否正确**
   - 确保代码中调用的云函数名称与实际部署的云函数名称一致
   - 检查 `deleteMixin.js` 中的云函数调用：`name: 'deleteRecord'`

2. **确保云函数已正确部署**
   - 按照上述「部署云函数」步骤重新部署云函数
   - 检查云开发控制台中的云函数列表，确认 `deleteRecord` 云函数已存在

3. **检查云开发环境是否正确**
   - 确保微信开发者工具中已选择正确的云开发环境
   - 检查 `App.vue` 中的云开发环境配置：`env: 'cloud1-6gyysqgb12e012ea'`

4. **检查微信开发者工具设置**
   - 打开微信开发者工具
   - 点击「设置」→「项目设置」→「云开发」
   - 确保已勾选「使用云开发」
   - 选择正确的云开发环境

5. **清除缓存并重新编译**
   - 在 HBuilderX 中，点击「运行」→「清理缓存」→「清理全部缓存」
   - 重新运行项目

## 项目结构说明

```
uniapp-foodtool/
├── cloudfunctions/       # 云函数目录
│   ├── deleteRecord/     # 删除记录云函数
│   └── login/            # 登录云函数
├── pages/                # 页面目录
├── mixins/               # 混入目录
│   └── deleteMixin.js    # 删除功能混入
├── static/               # 静态资源目录
├── App.vue               # 应用入口
├── main.js               # 全局配置
├── manifest.json         # 应用配置
└── pages.json            # 页面路由配置
```

## 注意事项

1. **不要直接使用 npm run dev:mp-weixin**
   - 该项目依赖 HBuilderX 的特定构建环境，直接使用 npm 命令可能会出现模块找不到的错误
   - 建议始终使用 HBuilderX 来运行和调试项目

2. **云函数修改后需要重新部署**
   - 对云函数代码进行修改后，需要在 HBuilderX 中重新部署云函数
   - 部署后，微信开发者工具需要重新编译才能使用最新的云函数

3. **微信开发者工具需要登录**
   - 运行项目前，请确保微信开发者工具已登录微信账号

## 技术支持

如果遇到问题，请参考以下资源：

- [UniApp 官方文档](https://uniapp.dcloud.io/)
- [微信小程序云开发文档](https://developers.weixin.qq.com/miniprogram/dev/wxcloud/basis/getting-started.html)
- [HBuilderX 官方文档](https://www.dcloud.io/hbuilderx-doc.html)

## 项目状态

目前项目已修复 `deleteMixin.js` 中的云函数调用问题，恢复为使用简单的回调方式调用云函数，避免了可能的语法问题。建议使用 HBuilderX 来运行和调试项目。
