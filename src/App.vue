<script setup></script>

<template>
  <el-config-provider>
    <router-view></router-view>
  </el-config-provider>
</template>

<style lang="less">
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}
html,
body {
  width: 100%;
  height: 100%;
}
body {
  font-size: 0.16rem;
}
#app {
  height: 100%;
  width: 100%;
}
</style>
