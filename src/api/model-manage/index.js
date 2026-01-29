import request from "../../config/request.js";

/**
 * 模型管理
 */
export const modelManage = {
  /** 分页 */
  queryPage(data) {
    return request({
      url: "/api/indiciaModel/page",
      method: "post",
      data: data,
    });
  },
  /**
   * 删除
   * @param {*} id
   * @returns
   */
  delRow(id) {
    return request({
      url: `/api/indiciaModel/${id}`,
      method: "delete",
    });
  },
  /**
   * 保存
   * @param {{
   *  filecodes:[]
   * }} data
   * @returns
   */
  save(data) {
    return request({
      url: `/api/indiciaModel/save`,
      method: "post",
      data,
    });
  },
  /**
   * 模型列表
   * @returns
   */
  list() {
    return request({
      url: `/api/indiciaModel/list`,
      method: "post",
    });
  },
};
