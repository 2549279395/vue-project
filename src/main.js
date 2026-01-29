import "./config/fontSize.js";

import { createApp } from "vue";
import { createPinia } from "pinia";

import App from "./App.vue";
import router from "./router";
import ElementPlus from "element-plus";
import "element-plus/dist/index.css";
import zhCn from "element-plus/dist/locale/zh-cn.mjs";
import piniaPluginPersistedstate from "pinia-plugin-persistedstate";
import { useUserStore } from "./stores/user";
// 正确的做法：只创建一个应用实例并完整配置
const app = createApp(App);
const pina = createPinia();
pina.use(piniaPluginPersistedstate);
// createApp("APP").use(pinia).mount("#app");
// 按顺序配置所有插件
app.use(ElementPlus, { size: "small", zIndex: 3000, locale: zhCn });
app.use(createPinia());
app.use(router);

const userStore = useUserStore();
userStore.initUserInfo();
// 最后挂载到DOM
app.mount("#app");
