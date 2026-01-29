/**
 * @file src/enum/rules.js
 * @description 表单验证规则集合，集中管理项目中使用的表单验证规则
 * @author 项目开发者
 * @date 2023-05-20
 */

/**
 * 表单验证规则对象，包含常用的表单验证规则
 * @type {Object}
 */
export const rules = {
  /**
   * 必填项验证规则
   * @property {boolean} required - 标记为必填项
   * @property {string} trigger - 触发验证的事件类型（blur表示失去焦点时触发）
   * @property {function} validator - 自定义验证函数
   * @param {Object} rule - 验证规则对象
   * @param {*} value - 要验证的值
   * @param {function} callback - 验证结果回调函数
   */
  required: {
    required: true,
    trigger: "blur",
    validator: (rule, value, callback) => {
      // 验证值是否为null
      if (value == null) {
        callback(new Error("该项必填"));
      }
      // 验证字符串是否为空或只包含空格
      if (typeof value === "string" && value?.trim() === "") {
        callback(new Error("该项必填"));
      }
      // 验证通过
      callback();
    },
  },

  /**
   * 数字验证规则
   * @property {RegExp} pattern - 验证数字的正则表达式（只允许输入正整数）
   * @property {string} message - 验证失败时的提示信息
   */
  number: {
    pattern: /^\d+$/g,
    message: "只能输入数字",
  },
};
