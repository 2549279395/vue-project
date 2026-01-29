import { ref, computed } from "vue";
import { defineStore } from "pinia";
import { login, registerAccount } from "../api/login/index.js";
import { useRouter } from "vue-router";

export const useUserStore = defineStore(
  "user",
  () => {
    const userInfo = ref(null);
    const accessToken = ref("");
    const isLoggedIn = computed(() => !!accessToken.value);

    const router = useRouter();

    console.log("=== User Store 初始化 ===");
    console.log("初始 userInfo:", userInfo.value);
    console.log("初始 accessToken:", accessToken.value);
    //登录
    async function loginUser(loginForm) {
      try {
        const res = await login(loginForm);
        console.log("登录响应：", res);

        if (res.code === 0) {
          userInfo.value = {
            username: res.data.username,
            name: res.data.name,
          };
          accessToken.value = res.data.accessToken;
          sessionStorage.setItem("accessToken", res.data.accessToken);
          // 存储用户数据
          localStorage.setItem("userInfo", JSON.stringify(userInfo.value));

          if (res.data.userInfo) {
            localStorage.setItem("userInfo", JSON.stringify(res.data.userInfo));
          }

          return res;
        }
        throw new Error(res.msg || "登录失败");
      } catch (error) {
        console.error("登录失败:", error);
        throw error;
      }
    }

    //注册
    async function registerUser(registerForm) {
      try {
        const res = await registerAccount(registerForm);
        if (res.code === 0) {
          return res;
        }
        throw new Error(res.msg || "注册失败");
      } catch (error) {
        console.error("注册失败", error);
        throw error;
      }
    }
    //退出登录
    function logout() {
      userInfo.value = null;
      accessToken.value = "";

      //清除持久化存储
      sessionStorage.removeItem("accessToken");
      localStorage.removeItem("userInfo");

      router.push({ name: "login" });
    }

    function initUserInfo() {
      const token = sessionStorage.getItem("accessToken");
      const saveUserInfo = localStorage.getItem("userInfo");

      if (token) {
        accessToken.value = token;
      }
      if (saveUserInfo) {
        try {
          userInfo.value = JSON.parse(saveUserInfo);
        } catch (error) {
          console.error("解析用户信息失败", error);
          localStorage.removeItem("userInfo");
        }
      }
    }

    function updateUserInfo(newInfo) {
      userInfo.value = { ...userInfo.value, ...newInfo };
      localStorage.setItem("userInfo", JSON.stringify(userInfo.value));
    }

    return {
      userInfo,
      accessToken,
      isLoggedIn,
      loginUser,
      logout,
      initUserInfo,
      updateUserInfo,
    };
  },
  { persist: true },
);
