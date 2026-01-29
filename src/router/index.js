// 导入Vue Router的核心函数
// createRouter: 创建路由实例的函数
// createWebHistory: 创建HTML5历史模式的路由

import { createRouter, createWebHistory } from "vue-router";

// 定义路由配置数组
export const routes = [
  {
    path: "/",
    redirect: "/login",
  },
  {
    // 路由路径：根路径
    path: "/login",
    name: "login",
    // 路由组件：使用动态导入方式加载登录页组件
    // 动态导入可以实现代码分割，提高首屏加载速度
    component: () => import("../views/login/view/index.vue"),
  },
  {
    // 路由路径：内容页路径
    path: "/content",
    name: "content",
    // 路由组件：使用动态导入方式加载内容页组件
    component: () => import("../views/login/view/content.vue"),
    children: [
      // {
      //   path: "collaborate",
      //   name: "collaborate",
      //   title: "协同图绘制",
      //   component: () => import("../views/login/view/collaborate.vue"),
      // },
      // {
      //   path: "deviceConnect",
      //   name: "deviceConnect",
      //   title: "要素连接图",
      //   component: () => import("../views/login/view/deviceConnect.vue"),
      // },
      // {
      //   path: "deviceManage",
      //   name: "deviceManage",
      //   title: "要素管理",
      //   component: () => import("../views/login/view/deviceManage.vue"),
      // },
      // {
      //   path: "terrainSketch",
      //   name: "terrainSketch",
      //   title: "地形略图",
      //   component: () => import("../views/login/view/terrainSketch.vue"),
      // },
      {
        path: "model-manage",
        name: "model-manage",
        title: "标号模型管理",
        component: () => import("../views/login/view/model-manage.vue"),
      },
      {
        path: "history-record",
        name: "history-record",
        title: "历史作业",
        component: () => import("../views/login/view/history-record.vue"),
      },
      {
        path: "account-manager",
        name: "account-manager",
        title: "账号管理",
        component: () => import("../views/login/view/account-manager.vue"),
      },
      {
        path: "contact-us",
        name: "contact-us",
        title: "联系我们",
        component: () => import("../views/login/view/contact-us.vue"),
      },
    ],
  },
];

// 创建路由实例
const router = createRouter({
  // 路由模式：HTML5历史模式（不带#号）
  history: createWebHistory(),
  // 路由配置：使用上面定义的routes数组
  routes,
});

// 导出路由实例，供应用程序使用
export default router;
