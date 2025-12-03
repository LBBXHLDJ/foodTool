// 测试云开发连接和数据操作
const testCloudConnection = () => {
  console.log('开始测试云开发连接...')
  
  // 检查云开发是否初始化
  if (typeof wx === 'undefined' || !wx.cloud) {
    console.error('云开发未初始化或不支持')
    return
  }
  
  console.log('云开发已初始化，开始测试数据操作...')
  
  // 测试获取openid
  wx.cloud.callFunction({
    name: 'login',
    success: (res) => {
      console.log('登录成功，openid:', res.result.openid)
      
      // 测试保存数据
      const db = wx.cloud.database()
      db.collection('food_records').add({
        data: {
          name: '测试美食',
          description: '这是一个测试记录',
          rating: 5,
          location: { coordinates: [116.40717, 39.90469] },
          createdAt: db.serverDate()
        },
        success: (addRes) => {
          console.log('数据添加成功，记录ID:', addRes._id)
          
          // 测试查询数据
          db.collection('food_records')
            .where({ _openid: res.result.openid })
            .get()
            .then((queryRes) => {
              console.log('数据查询成功，共找到', queryRes.data.length, '条记录')
              console.log('查询结果:', queryRes.data)
              console.log('云开发连接测试完成')
            })
            .catch((err) => {
              console.error('数据查询失败:', err)
            })
        },
        fail: (err) => {
          console.error('数据添加失败:', err)
        }
      })
    },
    fail: (err) => {
      console.error('登录失败:', err)
    }
  })
}

// 导出测试函数
if (typeof module !== 'undefined' && module.exports) {
  module.exports = testCloudConnection
}
