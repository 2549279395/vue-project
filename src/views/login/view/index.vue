<template>
  <!-- 登录页面主容器 -->
  <div class="container" ref="containerRef">
    <!-- 登录背景图片 -->
    <el-image
      src="/imgs/login/1.jpg"
      alt="登录背景"
      class="background_image"
      fit="cover"
    />

    <!-- 登录表单容器 -->
    <div class="login_container">
      <!-- 登录标题容器 -->
      <div class="login_title">
        <p>通信装备协同运用系统</p>
      </div>

      <!-- 登录表单组件 -->
      <el-form
        :inline="false"
        ref="formRef1"
        :model="form1"
        class="login_form"
        :rules="[]"
      >
        <!-- 用户名表单项 -->
        <el-form-item>
          <el-input v-model="form1.username" placeholder=" 用户名" clearable />
        </el-form-item>

        <!-- 密码表单项 -->
        <el-form-item prop="password" :rules="[]">
          <el-input
            v-model="form1.password"
            placeholder=" 密码"
            clearable
            show-password
          />
        </el-form-item>

        <!-- 登录按钮容器 -->
        <div style="margin-top: 25px">
          <el-button
            class="login_btn"
            type="primary"
            @click="
              () => {
                loginHandle();
              }
            "
          >
            登 录</el-button
          >
        </div>

        <!-- 注册按钮容器 -->
        <div style="text-align: left; margin-left: -8px; font-size: 12px">
          <el-button type="text" @click="openRegister = true">注册</el-button>
        </div>
      </el-form>
    </div>
  </div>

  <!-- 注册对话框：使用Element Plus的Dialog组件 -->
  <el-dialog
    v-model="openRegister"
    title="注册账号"
    width="500px"
    header-class="header-class"
    :append-to="containerRef"
    style="margin-top: 25vh"
  >
    <!-- 注册表单：添加ref和rules属性 -->
    <el-form ref="formRef" :model="form" label-width="140px">
      <!-- 用户姓名字段：添加prop属性 -->
      <el-form-item
        label="用户姓名"
        prop="name"
        :rules="[{ required: true, message: '该项必填' }]"
      >
        <el-input
          v-model="form.name"
          autocomplete="off"
          placeholder="用户姓名"
        />
      </el-form-item>

      <!-- 登录账号字段：添加prop属性 -->
      <el-form-item
        label="登录账号"
        prop="username"
        :rules="[{ required: true, message: '该项必填' }]"
      >
        <el-input
          v-model="form.username"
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
          v-model="form.password"
          autocomplete="off"
          placeholder="登录密码"
          show-password
        />
      </el-form-item>

      <!-- 确认密码字段：添加prop属性和show-password属性 -->
      <el-form-item
        label="确认密码"
        prop="confirmPassword"
        :rules="[{ required: true, message: '该项必填' }]"
      >
        <el-input
          v-model="form.confirmPassword"
          autocomplete="off"
          placeholder="确认密码"
          show-password
        />
      </el-form-item>
    </el-form>

    <!-- 对话框底部：自定义对话框底部内容 -->
    <template #footer>
      <div class="dialog-footer">
        <!-- 保存按钮：调用表单验证方法 -->
        <el-button
          type="primary"
          @click="
            (_) => {
              registerHandle();
            }
          "
          >保存</el-button
        >
        <!-- 取消按钮 -->
        <el-button @click="openRegister = false">取消</el-button>
      </div>
    </template>
  </el-dialog>
</template>

<script setup>
import { ElMessage } from "element-plus";
import { login, registerAccount } from "../../../api/login";
import { ref } from "vue";
import { useRouter } from "vue-router";
import { useUserStore } from "../../../stores/user";
const containerRef = ref();
const formRef = ref();
const formRef1 = ref();
const form = ref({});
const form1 = ref({});
const openRegister = ref(false);
const userStore = useUserStore();
const router = useRouter();

function registerHandle() {
  formRef.value.validate().then((_) => {
    userStore
      .registerUser(form.value)
      .then((res) => {
        openRegister.value = false;
        ElMessage.success("注册成功");
      })
      .catch((error) => {
        ElMessage.error(error.message);
      });
  });
}

function loginHandle() {
  formRef1.value.validate().then((_) => {
    userStore
      .loginUser(form1.value)
      .then((res) => {
        router.push({
          name: "content",
        });
        ElMessage.success("登录成功");
      })
      .catch((error) => {
        ElMessage.error(error.message);
      });
  });
}
</script>

<style lang="less" scoped>
.container {
  font-size: 0;
  position: absolute;
  inset: 0;
  background-color: #f0f5f9;
  background-repeat: no-repeat;
  background-size: 100% 100%;
}

.background_image {
  height: 100%;
  width: 100%;
  object-fit: cover;
  pointer-events: none;
  user-select: none;
}

.login_container {
  display: flex;
  flex-direction: column;
  position: absolute;
  width: 80%;
  max-width: 550px;
  padding: 40px 3%;
  border-radius: 4px;
  background-color: rgba(255, 255, 255, 0.8);
  box-shadow: 0 4 100px 0px rgba(152, 152, 152, 0.25);
  top: 50%;
  left: 66%;
  transform: translateX(-50%) translateY(-50%);
}

.login_title {
  font-size: 0.35rem;
  margin-bottom: 40px;
  text-align: center;
}

.login_form {
  .el-form-item {
    margin-bottom: 35px;
  }

  :deep(.el-input__inner) {
    height: 36px;
    font-size: 14px;
  }
}

.login_btn {
  width: 100%;
  font-size: 16px;
  background-color: #4d7cfe;
  padding: 9px 15px;
  height: 35px;
}

.login_btn.el-button + .el-button {
  margin-left: 10px;
  padding: 0px 20px;
}

.el-button--text {
  color: #4d7cfe;
}

// 对话框底部样式
.dialog-footer {
  display: flex;
  justify-content: flex-end;
  gap: 10px;
}
:deep(.header-class) {
  display: flex;
}
</style>
