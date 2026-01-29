// src/api/file.js
import request from "../config/request.js";
export const fileUrl = {
  /**
   * 文件预览url,/api/file/public/preview/{fileCode}
   */
  previewFileUrl: "/api/file/public/preview/",
  /** 上传url */
  uploadUrl: "/api/file/upload",
  /** 上传方法 */
  uploadHandle(files) {
    const data = new FormData();
    // 为每个文件单独添加到FormData中
    if (Array.isArray(files)) {
      files.forEach((file) => {
        data.append("files", file);
      });
    } else {
      // 如果是单个文件，直接添加
      data.append("files", files);
    }

    console.log("上传文件数量:", Array.isArray(files) ? files.length : 1);

    return request({
      url: "/api/file/upload",
      method: "post",
      data,
      // 确保request配置正确
      isloop: true,
    });
  },
  /** 加载图片 */
  loadImage(src) {
    return request({
      url: src,
      method: "get",
      responseType: "blob",
    });
  },
};
