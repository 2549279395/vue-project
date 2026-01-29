/**
 * Vuex状态管理配置文件
 * 负责管理应用的全局状态，包括用户认证、协同数据等
 */
import Vue from "vue";
import Vuex from "vuex";
import { createVuexPersistedState } from "vue-persistedstate"; // 状态持久化插件
import Router from "../router/index.js"; // 路由实例
Vue.use(Vuex); // 注册Vuex插件

import { login } from "../api"; // 登录API
import { copy, localStore, sessionStore } from "../utils"; // 工具函数：深拷贝、本地存储、会话存储
import { ElMessage } from "element-plus"; // Element UI消息组件
import stateObject from "./stateObject.js"; // 初始状态对象

/**
 * Vuex Store实例
 */
export default new Vuex.Store({
  /**
   * Vuex插件配置
   */
  plugins: [
    /**
     * 状态持久化配置
     * 将指定状态保存到sessionStorage，页面刷新后自动恢复
     */
    createVuexPersistedState({
      key: "storage", // 存储的键名
      storage: window.sessionStorage, // 存储方式：会话存储
    }),
  ],

  /**
   * Vuex模块配置（当前未使用模块化）
   */
  modules: {},

  /**
   * 应用初始状态
   * 通过深拷贝stateObject避免直接引用
   */
  state: copy(stateObject),

  /**
   * Vuex Mutations
   * 用于同步修改状态的方法，必须是纯函数
   */
  mutations: {
    /**
     * 设置访问令牌
     * @param {Object} state - Vuex状态对象
     * @param {string} token - 访问令牌字符串
     */
    setToken(state, token) {
      state.accessToken = token;
    },

    /**
     * 设置用户信息
     * @param {Object} state - Vuex状态对象
     * @param {Object} data - 用户信息对象
     */
    setUserInfo(state, data) {
      state.userInfo = data;
    },

    /**
     * 设置协同连接数据
     * @param {Object} state - Vuex状态对象
     * @param {Array} connections - 连接数据数组
     */
    setConnections(state, connections) {
      state.collaborate.connections = connections;
    },

    /**
     * 设置协同元素数据
     * @param {Object} state - Vuex状态对象
     * @param {Array} elements - 元素数据数组
     */
    setElements(state, elements) {
      state.collaborate.elements = elements;
    },

    /**
     * 更新状态对象（浅拷贝）
     * @param {Object} state - Vuex状态对象
     */
    updateStore(state) {
      state = {
        ...state,
      };
    },

    /**
     * 重置协同数据
     * @param {Object} state - Vuex状态对象
     * @param {Object} [collaborate] - 可选的协同数据，不提供则使用初始值
     */
    resetCollaborate(state, collaborate) {
      state.collaborate = collaborate || copy(stateObject.collaborate);
    },

    /**
     * 重置设备连接数据
     * @param {Object} state - Vuex状态对象
     * @param {Object} [deviceConnect] - 可选的设备连接数据，不提供则使用初始值
     */
    resetDeviceConnect(state, deviceConnect) {
      state.deviceConnect = deviceConnect || copy(stateObject.deviceConnect);
    },

    /**
     * 清理状态数据
     * @param {Object} state - Vuex状态对象
     */
    cleanState(state) {
      state.accessToken = ""; // 清除访问令牌
      this.commit("resetCollaborate"); // 重置协同数据
      this.commit("resetDeviceConnect"); // 重置设备连接数据
    },
  },

  /**
   * Vuex Actions
   * 用于处理异步操作，提交mutations修改状态
   */
  actions: {
    /**
     * 登录处理函数
     * @param {Object} context - Vuex上下文对象
     * @param {Function} context.commit - 提交mutation的方法
     * @param {Object} context.state - Vuex状态对象
     * @param {Function} context.dispatch - 分发action的方法
     * @param {Object} params - 登录参数
     * @param {string} params.username - 用户名
     * @param {string} params.password - 密码
     * @returns {Promise} 返回登录请求的Promise对象
     */
    loginHandleEvent({ commit, state, dispatch }, params) {
      return login(params).then((res) => {
        // 登录失败处理
        if (res.code !== 0) {
          Message.error(res.msg); // 显示错误消息
          return res;
        }

        // 登录成功处理
        const accessToken = res.data.accessToken; // 获取访问令牌
        commit("setToken", accessToken); // 保存令牌到状态
        commit("setUserInfo", res.data); // 保存用户信息到状态
        sessionStore.set("accessToken", accessToken); // 保存令牌到会话存储
        return res;
      });
    },

    /**
     * 登出处理函数
     * @param {Object} context - Vuex上下文对象
     * @param {Function} context.commit - 提交mutation的方法
     */
    logoutHandleEvent({ commit }) {
      commit("setToken", undefined); // 清除令牌状态
      sessionStore.clearAll(); // 清空会话存储
      localStore.clearAll(); // 清空本地存储
      Router.replace({
        // 跳转到登录页
        name: "login",
      });
    },
  },

  /**
   * Vuex模块配置（重复配置，可移除）
   */
  modules: {},
});
