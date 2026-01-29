import request from "../../config/request.js";

export const historyRecord = {
  /**
   * 历史作业分页
   * @param {} data
   * @returns Promise
   */
  queryPage(data) {
    return request({
      url: "/api/workJob/page",
      method: "post",
      data: data,
    });
  },
  /**删除 */
  remove(id) {
    return request({
      url: `/api/workJob/${id}`,
      method: "delete",
    });
  },

  save(data) {
    return request({
      url: `/api/workJob/save`,
      method: "post",
      data,
    });
  },

  exportScript(data) {
    return request({
      url: `/api/workJob/export`,
      method: "post",
      data,
      responseType: "blob",
    });
  },
};
