/**
 * @file src/utils/localStore.js
 * @description 本地存储工具类，封装了localStorage的常用操作方法
 * @author 项目开发者
 * @date 2023-05-20
 */

// 从vue-persistedstate导入Storage类
import { Storage } from "vue-persistedstate";

// 创建Storage实例，指定使用window.localStorage作为存储源
const l = new Storage({
  source: window.localStorage,
});

/**
 * 本地存储操作对象，封装了localStorage的常用方法
 * @type {Object}
 */
export const localStore = {
  /**
   * 设置本地存储项
   * @param {string} key - 存储键名
   * @param {*} value - 存储值
   * @param {number} [expired] - 过期时间（毫秒，可选）
   * @returns {*} 存储的值
   */
  set: (key, value, expired) => {
    return l.set(key, value, expired);
  },

  /**
   * 获取本地存储项
   * @param {string} key - 存储键名
   * @returns {*} 存储的值
   */
  get: (key) => {
    return l.get(key);
  },

  /**
   * 移除本地存储项
   * @param {string} key - 存储键名
   * @returns {*} 移除的值
   */
  remove(key) {
    return l.remove(key);
  },

  /**
   * 清空所有本地存储项
   * @returns {undefined}
   */
  clearAll() {
    window.localStorage.clear();
  },
};
