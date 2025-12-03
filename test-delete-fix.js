// 测试修复后的删除功能
// 请在微信开发者工具中运行此脚本

console.log('=== 开始测试修复后的删除功能 ===')

// 1. 检查uniCloud对象是否存在
console.log('1. 检查uniCloud对象...')
if (typeof uniCloud === 'undefined') {
  console.error('✗ uniCloud对象不存在')
} else {
  console.log('✓ uniCloud对象存在')
  console.log('uniCloud.callFunction类型:', typeof uniCloud.callFunction)
  
  // 2. 测试调用deleteRecord云函数
  console.log('2. 测试调用deleteRecord云函数...')
  
  // 准备测试数据
  const testRecordId = 'test-record-id' // 替换为实际的测试记录ID
  
  console.log('测试记录ID:', testRecordId)
  
  // 调用云函数
  uniCloud.callFunction({
    name: 'deleteRecord',
    data: {
      recordId: testRecordId
    },
    success: (res) => {
      console.log('✓ 云函数调用成功')
      console.log('返回结果:', res)
      console.log('=== 删除功能测试完成 ===')
    },
    fail: (err) => {
      console.error('✗ 云函数调用失败')
      console.error('错误详情:', JSON.stringify(err))
      console.error('=== 删除功能测试失败 ===')
    },
    complete: () => {
      console.log('云函数调用完成')
    }
  })
}
