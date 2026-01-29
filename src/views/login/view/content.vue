<template>
  <div class="content-container">
    <div class="header">
      <div class="header-left">
        <!-- 水平菜单模式 -->
        <el-menu
          mode="horizontal"
          :ellipsis="false"
          text-color="rgba(0, 0, 0, 0.5)"
          active-text-color="#ffffff"
          active-bg-color="#7700ff"
        >
          <el-menu-item index="/collaborate">协同图绘制</el-menu-item>
          <el-menu-item index="/deviceConnect">要素连接图</el-menu-item>
          <el-menu-item index="/deviceManage">要素管理</el-menu-item>
          <el-menu-item index="/landmark">地形略图</el-menu-item>
          <el-menu-item
            index="/model-manage"
            @click="
              () => {
                router.push({
                  name: 'model-manage',
                });
              }
            "
            >标号模型管理</el-menu-item
          >
          <el-menu-item
            index="/history-record"
            @click="
              () => {
                router.push({
                  name: 'history-record',
                });
              }
            "
            >历史作业</el-menu-item
          >
          <el-menu-item
            index="/account-manager"
            @click="
              () => {
                router.push({
                  name: 'account-manager',
                });
              }
            "
            >账号管理</el-menu-item
          >
          <el-menu-item
            index="/contact-us"
            @click="
              () => {
                router.push({
                  name: 'contact-us',
                });
              }
            "
            >联系我们</el-menu-item
          >
        </el-menu>
      </div>

      <!-- 右侧用户区域 -->
      <div class="header-right">
        <el-dropdown>
          <span class="user-info">
            <el-avatar size="default"></el-avatar>
            <span class="user-name">{{
              UserStore.userInfo?.username || "未知用户"
            }}</span>
            <el-icon class="el-icon--right">
              <arrow-down />
            </el-icon>
          </span>

          <template #dropdown>
            <el-dropdown-menu>
              <el-dropdown-item @click="showChangePasswordDialog = true">
                修改密码
              </el-dropdown-item>
              <el-dropdown-item @click="handleLogout">
                退出登录
              </el-dropdown-item>
            </el-dropdown-menu>
          </template>
        </el-dropdown>
      </div>
    </div>
    <dialog-box
      v-model="showChangePasswordDialog"
      title="修改密码"
      @confirm="handleChangePassword"
    >
      <el-form ref="formRef" :model="changePasswordForm" label-width="140px">
        <el-form-item
          label="登录账号"
          prop="username"
          :rules="[{ required: true, message: '该项必填' }]"
        >
          <el-input
            v-model="changePasswordForm.username"
            autocomplete="off"
            placeholder="登录账号"
          />
        </el-form-item>

        <!-- 登录密码字段：添加prop属性和show-password属性 -->
        <el-form-item
          label="登录密码"
          prop="password"
          :rules="[{ required: true, message: '该项必填' }]"
        >
          <el-input
            v-model="changePasswordForm.password"
            autocomplete="off"
            placeholder="登录密码"
            show-password
          />
        </el-form-item>
      </el-form>
      <!-- 这里可以添加密码修改的表单内容 -->
    </dialog-box>
    <div class="body">
      <router-view />
    </div>
  </div>
</template>

<script setup>
import { ref, reactive } from "vue";
import { useRouter } from "vue-router";
import dialogBox from "@/components/dialog/dialogBox.vue";
import { updatePassword } from "../../../api/login/index.js";
import { ElMessage } from "element-plus";
import { ArrowDown } from "@element-plus/icons-vue";
import { useUserStore } from "../../../stores/user.js";
const form = ref({});
const formRef = ref(null);
const router = useRouter();
const UserStore = useUserStore();
console.log("UserStore.userInfo:", UserStore.userInfo);

const showChangePasswordDialog = ref(false);
const changePasswordForm = reactive({
  username: "",
  password: "",
});
console.log("提交的数据:", changePasswordForm);

// 修改密码确认处理
const handleChangePassword = () => {
  formRef.value.validate().then((_) => {
    updatePassword(changePasswordForm).then((res) => {
      if (res.code !== 0) return ElMessage.error(res.msg);
      ElMessage.success("密码修改成功!");
      formRef.value.resetFields();
      showChangePasswordDialog.value = false;
    });
  });
};

const handleLogout = () => {
  UserStore.logout();
};
</script>

<style lang="less" scoped>
* {
  box-sizing: border-box;
}
.content-container {
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  overflow: hidden;

  .header {
    display: flex;
    height: 50px;
    width: auto;
    background-color: rgb(255, 255, 255);
    justify-content: center;
    border-bottom: 1px solid #e0e0e0;
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    z-index: 1000;
  }
  .body {
    flex: 1;
    background-color: #fffefe;
  }
  .header-right {
    display: flex;
    justify-content: end;
    align-items: center;
  }
  .header-left {
    display: flex;
    width: auto;
    flex: 1;
    justify-content: center;
    text-align: center;
  }
  :deep(.el-menu-item:hover) {
    color: #ffffff;
  }
  :deep(.el-menu-item.is-active) {
    background-color: #5f49e5 !important;
    color: #ffffff !important;
  }
  :deep(.el-menu-item) {
    padding: 0 10px;
    height: 30px;
    line-height: 30px;
    margin: 5px 5px;
    border-radius: 4px;
    transition: background-color 0.3s;
  }
  :deep(.el-menu--horizontal) {
    height: 50px;
  }
  :deep(.el-menu--horizontal > .el-menu-item) {
    height: 30px;
    line-height: 30px;
    align-items: center;
    margin: 10px 5px;
    border-radius: 4px;
    transition: background-color 0.3s;
  }
  .user-info {
    display: flex;
    align-items: center;
    cursor: pointer;
  }

  .user-info .el-avatar {
    margin-right: 8px;
  }
}
</style>
