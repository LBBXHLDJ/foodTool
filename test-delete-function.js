// 测试云函数调用
console.log('开始测试云函数调用');

// 初始化云开发
if (typeof uni !== 'undefined' && uni.cloud) {
  console.log('检测到uni对象，使用uni.cloud');
  
  // 初始化云开发
  uni.cloud.init({
    env: 'cloud1-6gyysqgb12e012ea'
  });
  
  // 测试直接调用云函数
  console.log('测试直接调用云函数');
  
  uni.cloud.callFunction({
    name: 'deleteRecord',
    data: {
      recordId: 'test123'
    },
    success: (res) => {
      console.log('云函数调用成功:', res);
    },
    fail: (err) => {
      console.error('云函数调用失败:', err);
    }
  });
} else {
  console.log('未检测到uni对象，无法测试云函数调用');
}
