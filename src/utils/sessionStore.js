/**
 * @file src/utils/sessionStore.js
 * @description 会话存储工具类，封装了sessionStorage的常用操作方法
 * @author 项目开发者
 * @date 2023-05-20
 */

// 从vue-persistedstate导入Storage类
import { Storage } from "vue-persistedstate";

// 创建Storage实例，指定使用window.sessionStorage作为存储源
const s = new Storage({
  source: window.sessionStorage,
});

/**
 * 会话存储操作对象，封装了sessionStorage的常用方法
 * @type {Object}
 */
export const sessionStore = {
  /**
   * 设置会话存储项
   * @param {string} key - 存储键名
   * @param {*} value - 存储值
   * @param {number} [expired] - 过期时间（毫秒，可选）
   * @returns {*} 存储的值
   */
  set: (key, value, expired) => {
    return s.set(key, value, expired);
  },

  /**
   * 获取会话存储项
   * @param {string} key - 存储键名
   * @returns {*} 存储的值
   */
  get: (key) => {
    return s.get(key);
  },

  /**
   * 移除指定的会话存储项
   * @param {string} key - 存储键名
   * @returns {*} 移除的值
   */
  remove(key) {
    return s.remove(key);
  },

  /**
   * 清空所有会话存储项
   * @returns {undefined}
   */
  clearAll() {
    window.sessionStorage.clear();
  },
};
