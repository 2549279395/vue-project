<template>
  <div class="contact-us-container">
    <h1 class="title">联系我们</h1>
    <div class="line"></div>
    <div class="contact-info">
      <el-icon size="40" style="margin-right: 20px"><Phone /></el-icon>
      <span style="margin-right: 20px">袁宝峰:</span>
      <span>0801-760811</span>
      <span style="margin: 0 20px 0 20px">宋春辉:</span>
      <span>0801-760813</span>
    </div>
  </div>
</template>

<script>
import { Phone } from "@element-plus/icons-vue";

export default {
  components: {
    Phone, // 注册Phone组件
  },
};
</script>

<style scoped>
.contact-us-container {
  display: flex;
  flex-direction: column;
  align-items: center;
  background-color: #efefef;
  height: 100%;
  width: 100%;
  padding: 20px;
  box-sizing: border-box;
}

.title {
  font-size: 100px;
  color: #cccccc;
  margin: 40px 0;
  width: 100%;
  text-align: center;
}

.line {
  width: 100px;
  height: 3px;
  background-color: #5f49e5;
  margin-top: 38px;
  margin-bottom: 30px;
}

.contact-info {
  display: flex;
  background-color: #fff;
  padding: 30px;
  border-radius: 8px;
  max-width: 1000px;
  width: 100%;
  height: 185px;
  justify-content: center;
  align-items: center;
  box-sizing: border-box;
  margin: 65px 600px 100px;
}
span {
  font-size: 30px;
  color: #666666;
}
</style>
