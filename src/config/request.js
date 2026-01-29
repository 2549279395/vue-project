import axios from "axios";
import router from "../router";
import { ElMessage } from "element-plus";
import { sessionStore } from "../utils";
import { useUserStore } from "../stores/user";
const pendingMap = new Map();

/** 取消所有请求 */
export function clearAllPending() {
  pendingMap.forEach((contraller, k) => {
    contraller.abort();
  });
  pendingMap.clear();
}
// 错误信息处理
const errorHandle = (status, message, response) => {
  console.log("错误信息", response);
  const msg = `请求失败，错误信息：${status}`;
  switch (status) {
    case 400:
      ElMessage.error(msg);
      break;
    case 401:
      ElMessage.error(msg);
      router.replace({
        name: "login",
      });
      break;
    case 403:
      // todo
      ElMessage.error(msg);
      break;
    case 404:
      ElMessage.error(msg);
      break;
    default:
      ElMessage.error(msg);
      break;
  }
};

const whiteList = ["/api/user/login", "/api/user/register"];

// 创建axios实例
var instance = axios.create({
  timeout: 1000 * 60,
});

// Axios 请求拦截器 - 处理请求发送前的统一逻辑
instance.interceptors.request.use(
  function (config) {
    console.log("request", config);
    const { url } = config;
    const userStore = useUserStore();

    // 1. 防止重复请求：如果当前URL已存在待处理请求，则中止旧请求
    if (pendingMap.has(url)) {
      pendingMap.get(url).abort();
    }

    // 2. 请求中断控制：非循环请求添加AbortController控制器
    if (!config.isloop) {
      // 循环请求不添加控制器，避免被意外中断
      const controller = new AbortController();
      config.signal = controller.signal; // 关联信号到请求配置
      pendingMap.set(url, controller); // 存储控制器到待处理请求映射表
    }

    // 3. 认证令牌管理：非白名单请求自动添加accessToken
    if (!whiteList.includes(url)) {
      const accessToken = sessionStorage.getItem("accessToken"); // 从session获取令牌
      console.log(accessToken);

      if (userStore.accessToken) {
        config.headers["accessToken"] = userStore.accessToken; // 添加令牌到请求头
      } else {
        router.push({
          // 无令牌时跳转到登录页
          name: "login",
        });
      }
    }

    return config; // 返回处理后的请求配置
  },
  function (err) {
    // 请求拦截错误处理
    return Promise.reject(err);
  },
);

// Axios 响应拦截器 - 处理响应返回后的统一逻辑
instance.interceptors.response.use(
  function (res) {
    // console.log("response", res)
    const { config } = res;

    // 1. 清理待处理请求：从映射表中移除已完成的请求
    pendingMap.delete(config.url);

    // 2. Blob类型响应处理：保留响应头信息
    // if (typeIs.isBlob(res.data) || res.config.responseType === "blob") {
    //   res.data.headers = res.headers;
    // }

    // 3. 响应状态检查：200状态码返回数据，否则拒绝
    if (res?.status === 200) {
      return Promise.resolve(res.data); // 直接返回响应数据
    } else {
      return Promise.reject(res); // 非200状态拒绝
    }
  },
  function (err) {
    // 关闭所有全局消息提示
    ElMessage.closeAll();
    const { response } = err;

    // 1. 有响应对象的错误处理
    if (response) {
      errorHandle(
        // 调用错误处理函数
        response.status,
        response.data?.message || response.statusText, // 错误消息
        response,
      );
      return Promise.reject(response);
    }
    // 2. 无响应对象的错误处理
    else {
      if (err.code === "ERR_CANCELED") {
        // 请求被用户/系统中止
        return Promise.reject();
      } else {
        // 网络错误或其他未知错误
        return Promise.reject({
          msg: "请求失败",
          data: response,
          error: err,
        });
      }
    }
  },
);

// 自定义请求封装函数 - 提供更简洁的API调用方式
export default (config) => {
  return new Promise((resolve, reject) => {
    instance(config) // 调用Axios实例发送请求
      .then((res) => {
        resolve(res); // 请求成功时解析数据
      })
      .catch((err) => {
        if (err) {
          reject(err); // 请求失败时拒绝并传递错误
        }
      });
  });
};
