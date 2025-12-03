// 云函数调用测试脚本
// 请在HBuilderX中运行此脚本，或在微信开发者工具中运行

console.log('=== 云函数调用测试脚本开始 ===');

// 检查云开发环境
if (typeof uni === 'undefined') {
  console.error('错误：未检测到uni对象，无法运行测试');
  console.error('请在HBuilderX中运行此脚本，或在微信开发者工具中运行');
  return;
}

if (typeof uni.cloud === 'undefined') {
  console.error('错误：未检测到uni.cloud对象，无法运行测试');
  console.error('请确保已开启云开发功能');
  return;
}

console.log('✓ 已检测到uni.cloud对象');

// 初始化云开发环境
console.log('正在初始化云开发环境...');

uni.cloud.init({
  env: 'cloud1-6gyysqgb12e012ea',
  traceUser: true
});

console.log('✓ 云开发环境初始化完成');

// 测试login云函数（已在App.vue中使用，应该可以正常工作）
console.log('\n=== 测试login云函数 ===');
uni.cloud.callFunction({
  name: 'login',
  success: (res) => {
    console.log('✓ login云函数调用成功');
    console.log('返回结果:', res);
    
    // 测试deleteRecord云函数
    console.log('\n=== 测试deleteRecord云函数 ===');
    uni.cloud.callFunction({
      name: 'deleteRecord',
      data: {
        recordId: 'test123' // 使用测试ID，实际不会删除任何记录
      },
      success: (res) => {
        console.log('✓ deleteRecord云函数调用成功');
        console.log('返回结果:', res);
      },
      fail: (err) => {
        console.error('✗ deleteRecord云函数调用失败');
        console.error('错误信息:', err);
        
        // 分析错误原因
        if (err.errCode === -501000) {
          console.error('\n=== 错误分析 ===');
          console.error('错误码：-501000，FunctionName parameter could not be found');
          console.error('可能的原因：');
          console.error('1. 云函数名称错误（检查name参数）');
          console.error('2. 云函数未部署到云端');
          console.error('3. 云函数部署后未刷新缓存');
          console.error('4. 云开发环境配置错误');
          
          console.error('\n=== 解决方案 ===');
          console.error('1. 检查云函数名称是否为：deleteRecord');
          console.error('2. 在HBuilderX中右键点击cloudfunctions/deleteRecord文件夹，选择"上传并部署：云端安装依赖"');
          console.error('3. 部署完成后，在微信开发者工具中点击"刷新"按钮');
          console.error('4. 检查云开发环境ID是否为：cloud1-6gyysqgb12e012ea');
        }
      }
    });
  },
  fail: (err) => {
    console.error('✗ login云函数调用失败');
    console.error('错误信息:', err);
    
    // 分析错误原因
    if (err.errCode === -501000) {
      console.error('\n=== 错误分析 ===');
      console.error('错误码：-501000，FunctionName parameter could not be found');
      console.error('可能的原因：');
      console.error('1. 云函数名称错误（检查name参数）');
      console.error('2. 云函数未部署到云端');
      console.error('3. 云开发环境配置错误');
      
      console.error('\n=== 解决方案 ===');
      console.error('1. 检查云函数名称是否为：login');
      console.error('2. 在HBuilderX中右键点击cloudfunctions/login文件夹，选择"上传并部署：云端安装依赖"');
      console.error('3. 检查云开发环境ID是否为：cloud1-6gyysqgb12e012ea');
    }
  }
});

console.log('\n=== 测试脚本运行中，请查看控制台输出 ===');
