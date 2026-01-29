import request from "../../config/request";

export const accountManager = {
  queryPage(data) {
    return request({
      url: "/api/user/page",
      method: "post",
      data: data,
    });
  },
  updatePassword(data) {
    return request({
      url: "/api/user/updatePassword", // 密码更新API接口地址
      method: "post", // 请求方法：POST
      data: data, // 请求体数据：密码更新参数
    });
  },
};
