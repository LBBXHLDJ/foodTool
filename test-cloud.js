// 云开发连接测试脚本
// 请在微信开发者工具中运行此脚本

console.log('=== 开始云开发连接测试 ===')

// 1. 测试云开发初始化
console.log('1. 测试云开发初始化...')
if (uniCloud) {
  console.log('✓ uniCloud 对象存在')
  
  // 2. 测试云函数调用
  console.log('2. 测试云函数调用...')
  uniCloud.callFunction({
    name: 'login',
    success: (res) => {
      console.log('✓ 云函数调用成功:', res.result)
      if (res.result.openid) {
        console.log('✓ 获取到 openid:', res.result.openid)
        
        // 3. 测试数据库连接
        console.log('3. 测试数据库连接...')
        const db = uniCloud.database()
        db.collection('food_records').count().then((countRes) => {
          console.log('✓ 数据库连接成功，美食记录总数:', countRes.total)
          
          // 4. 测试图片上传（模拟一张空图片）
          console.log('4. 测试图片上传...')
          
          // 创建一个1x1的透明PNG图片
          const base64Image = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8/5+hHgAHggJ/PchI7wAAAABJRU5ErkJggg=='
          
          // 将base64转换为临时文件路径（模拟选择图片）
          uni.getFileSystemManager().writeFileSync(`${wx.env.USER_DATA_PATH}/test.png`, base64Image.replace(/^data:image\/\w+;base64,/, ''), 'base64')
          
          uniCloud.uploadFile({
            cloudPath: `test_images/${Date.now()}.png`,
            filePath: `${wx.env.USER_DATA_PATH}/test.png`,
            success: (uploadRes) => {
              console.log('✓ 图片上传成功:', uploadRes.fileID)
              console.log('=== 云开发连接测试全部通过 ===')
            },
            fail: (err) => {
              console.error('✗ 图片上传失败:', err)
              console.error('错误详情:', JSON.stringify(err))
            }
          })
        }).catch((err) => {
          console.error('✗ 数据库连接失败:', err)
          console.error('错误详情:', JSON.stringify(err))
        })
      }
    },
    fail: (err) => {
      console.error('✗ 云函数调用失败:', err)
      console.error('错误详情:', JSON.stringify(err))
    }
  })
} else {
  console.error('✗ uniCloud 对象不存在，请检查云开发配置')
  console.error('请确保：1. 已在manifest.json中开启云开发 2. 已配置正确的环境ID 3. 已在微信开发者工具中关联云开发环境')
}