module.exports = {
  // 解决@dcloudio/uni-cli-shared中normalizePath函数的问题
  chainWebpack: config => {
    // 忽略node_modules中的文件，避免构建时出现问题
    config.externals({
      '@dcloudio/uni-cli-shared': 'commonjs @dcloudio/uni-cli-shared'
    })
  },
  // 配置uni-app相关选项
  pluginOptions: {
    uniCli: {
      // 禁用某些可能导致问题的插件
      disableComponents: false
    }
  }
}
