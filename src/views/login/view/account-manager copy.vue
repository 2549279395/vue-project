<template>
  <div class="container">
    <!-- 使用queryTable组件 -->
    <queryTable ref="tableRef" :url="fetchData" :form="formInline">
      <template #form>
        <el-form
          :inline="true"
          :model="formInline"
          class="demo-form-inline"
          size="default"
        >
          <el-form-item label="用户姓名">
            <el-input v-model="formInline.userName" clearable />
          </el-form-item>
          <el-form-item label="用户账号">
            <el-input v-model="formInline.userAccount" clearable />
          </el-form-item>
          <el-form-item>
            <el-button type="primary" @click="handleSearch" color="#4D7CFE">
              查询
            </el-button>
          </el-form-item>
        </el-form>
      </template>

      <!-- 使用默认插槽自定义表格列 -->
      <el-table-column prop="name" label="用户姓名" />
      <el-table-column prop="username" label="用户账号" />
      <el-table-column prop="createTime" label="创建时间" />
      <el-table-column
        label="操作"
        header-align="center"
        align="center"
        width="100px"
      >
        <template #default="scope">
          <el-button
            size="small"
            @click="handleResetPassword(scope.row)"
            type="text"
          >
            重置密码
          </el-button>
        </template>
      </el-table-column>
    </queryTable>

    <el-dialog
      v-model="resetPasswordDialogVisible"
      title="提示"
      width="420px"
      :before-close="handleClose"
      align-center
    >
      <p>⚠️确定重置此账号？</p>
      <template #footer>
        <div class="dialog-footer">
          <el-button @click="resetPasswordDialogVisible = false" size="default">
            取消
          </el-button>
          <el-button type="primary" @click="confirmRest" size="default">
            确认
          </el-button>
        </div>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, onMounted } from "vue";
import { ElMessage } from "element-plus";
import { accountManager } from "../../../api/account-manager/index.js";
import dialog from "@/components/dialog/dialog.vue";
import queryTable from "../../../components/queryTable/queryTable.vue";

// 查询参数
const formInline = ref({
  userName: "",
  userAccount: "",
});

// 表格引用
const tableRef = ref();

// 重置密码相关
const resetPasswordDialogVisible = ref(false);
const currentUserId = ref(null);
const currentUserUsername = ref(null);

// 数据请求函数
const fetchData = (params) => {
  const apiParams = {
    ...params,
    name: params.userName, // 映射用户名参数
    username: params.userAccount, // 映射用户账号参数
    // 移除不需要的参数
    userName: undefined,
    userAccount: undefined,
  };

  return accountManager.queryPage(apiParams);
};

// 查询按钮点击事件
const handleSearch = () => {
  tableRef.value.loadData();
};

// 打开重置密码对话框
const handleResetPassword = (row) => {
  currentUserId.value = row.id;
  currentUserUsername.value = row.username;
  resetPasswordDialogVisible.value = true;
};

// 确认重置密码
const confirmRest = () => {
  const resetData = {
    id: currentUserId.value,
    username: currentUserUsername.value,
    password: "123456",
  };

  accountManager.updatePassword(resetData).then((res) => {
    if (res.code === 0) {
      ElMessage.success("操作成功");
      resetPasswordDialogVisible.value = false;
    } else {
      ElMessage.error("重置失败");
    }
  });
};

// 关闭对话框
const handleClose = () => {
  resetPasswordDialogVisible.value = false;
};
</script>

<style lang="less" scoped>
.container {
  padding: 20px;
  --el-color-primary: #4d7cfe;
}

.footer {
  display: flex;
  justify-content: end;
  margin-top: 20px;
}

.demo-form-inline {
  margin-bottom: 20px;
}

.dialog-footer {
  display: flex;
  justify-content: flex-end;
  gap: 10px;
}
.el-main {
  padding: 20px;
}
:deep(.el-table--small .cell) {
  padding: 5px 8px;
}
</style>
