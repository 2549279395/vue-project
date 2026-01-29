// 导入统一请求封装模块，该模块配置了Axios实例及拦截器
import request from "../../config/request.js";

/**
 * 用户登录接口
 * @param {Object} data - 登录请求参数
 * @param {string} data.username - 用户名
 * @param {string} data.password - 密码
 * @returns {Promise} 返回Axios请求Promise对象，包含登录结果
 */
export function login(data) {
  return request({
    url: "/api/user/login", // 登录API接口地址
    method: "post", // 请求方法：POST
    data: data, // 请求体数据：登录表单信息
  });
}

/**
 * 用户注册接口
 * @param {Object} data - 注册请求参数
 * @param {string} data.username - 用户名
 * @param {string} data.password - 密码
 * @param {string} data.name - 真实姓名
 * @returns {Promise} 返回Axios请求Promise对象，包含注册结果
 */
export function registerAccount(data) {
  return request({
    url: "/api/user/register", // 注册API接口地址
    method: "post", // 请求方法：POST
    data: data, // 请求体数据：注册表单信息
  });
}

/**
 * 用户列表分页查询接口
 * @param {Object} data - 分页查询参数
 * @param {number} data.page - 当前页码
 * @param {number} data.limit - 每页记录数
 * @param {string} [data.keyword] - 搜索关键词（可选）
 * @returns {Promise} 返回Axios请求Promise对象，包含用户分页数据
 */
export function queryPage(data) {
  return request({
    url: "/api/user/page", // 用户分页查询API接口地址
    method: "post", // 请求方法：POST
    data: data, // 请求体数据：分页查询参数
  });
}

/**
 * 用户密码更新接口
 * @param {Object} data - 密码更新参数
 * @param {string} data.oldPassword - 旧密码
 * @param {string} data.newPassword - 新密码
 * @returns {Promise} 返回Axios请求Promise对象，包含密码更新结果
 */
export function updatePassword(data) {
  return request({
    url: "/api/user/updatePassword", // 密码更新API接口地址
    method: "post", // 请求方法：POST
    data: data, // 请求体数据：密码更新参数
  });
}
