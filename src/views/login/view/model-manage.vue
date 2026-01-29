<template>
  <div class="container">
    <!-- 上传按钮组件 -->
    <div class="upload-btn">
      <el-button @click="uploadVisible = true">导入标号</el-button>
    </div>
    <dialog-box
      v-model="uploadVisible"
      title="导入标号文件"
      @confirm="confirmUpLoad"
      message=""
      width="800px"
      confirmText="保存"
    >
      <upLoad ref="uploadRef"></upLoad>
    </dialog-box>
    <!-- 查询表格组件 -->
    <queryTable :url="fetchData" ref="tableRef">
      <!-- 自定义表格列 -->

      <el-table-column prop="filecode" label="图片">
        <template #default="{ row }">
          <el-image
            :src="previewFileUrl + row.filecode"
            style="width: 60px; height: 60px"
            fit="cover"
            preview-teleported
            :preview-src-list="[previewFileUrl + row.filecode]"
            :z-index="9999"
          >
            <template #error>加载失败</template>
          </el-image>
        </template>
      </el-table-column>
      <el-table-column prop="filename" label="图名"></el-table-column>
      <el-table-column prop="imageSize" label="尺寸"> </el-table-column>
      <el-table-column prop="size" label="文件大小" :formatter="formatFileSize">
      </el-table-column>
      <el-table-column label="操作" fixed="right">
        <template #default="scope">
          <el-button type="text" size="small" @click="handleDelete(scope.row)">
            删除
          </el-button>
        </template>
      </el-table-column>
    </queryTable>
  </div>
</template>

<script setup>
import queryTable from "../../../components/queryTable/queryTable.vue";
import upLoad from "../../../components/upLoad/upLoad.vue";
import { ref } from "vue";
import { ElMessage } from "element-plus";
import { modelManage } from "../../../api/model-manage/index.js";
import { fileUrl } from "../../../api/file.js";

// 上传对话框的可见性状态
const uploadVisible = ref(false);
const tableRef = ref(null);
const previewFileUrl = ref("/api/file/public/preview/");
const uploadRef = ref(null);

const fetchData = (params) => {
  const apiParams = {
    ...params,
    id: undefined,
    filecode: params?.filecode,
    filename: params?.filename,
    imageSize: params?.imageSize,
    size: params?.size,
  };
  return modelManage.queryPage(apiParams);
};

// 删除操作处理函数
const handleDelete = (row) => {
  modelManage.delRow(row.id).then((res) => {
    if (res.code === 0) {
      ElMessage.success("删除成功");
      tableRef.value.loadData(); //重新加载数据
    } else {
      ElMessage.error("删除失败");
    }
  });
};

// 确认上传函数
const confirmUpLoad = () => {
  // 获取上传的文件列表
  const fileList = uploadRef.value?.getFileList();
  if (!fileList || fileList.length === 0) {
    ElMessage.warning("请选择要上传的文件");
    return;
  }

  // 验证文件类型和大小
  for (const file of fileList) {
    const isJPG =
      file.raw.type === "image/jpeg" || file.raw.type === "image/png";
    const isLt30M = file.raw.size / 1024 / 1024 < 30;
    if (!isJPG) {
      ElMessage.error("只能上传.jpg、.png格式的图片");
      return;
    }
    if (!isLt30M) {
      ElMessage.error("上传图片大小不能超过30M");
      return;
    }
  }

  // 准备上传的文件
  const files = fileList.map((file) => file.raw);

  // 上传文件
  fileUrl
    .uploadHandle(files)
    .then((res) => {
      console.log("上传文件响应:", res);
      if (res.code === 0) {
        // 提取上传结果中的filecodes，过滤掉null或undefined值
        const filecodes = res.data
          ? res.data
              .filter((item) => item && item.filecode)
              .map((item) => item.filecode)
          : [];

        console.log("提取的filecodes:", filecodes);

        if (filecodes.length === 0) {
          ElMessage.error("未获取到有效的文件编码");
          return;
        }

        // 调用modelManage.save保存数据
        modelManage
          .save({ filecodes })
          .then((saveRes) => {
            if (saveRes.code === 0) {
              ElMessage.success("导入成功");
              uploadVisible.value = false;
              tableRef.value.loadData(); // 重新加载数据

              // 清空上传文件列表
              uploadRef.value.clearFileList();
            } else {
              ElMessage.error("导入失败：" + (saveRes.msg || "未知错误"));
            }
          })
          .catch((error) => {
            console.error("保存数据失败:", error);
            ElMessage.error("导入失败：服务器错误");
          });
      } else {
        ElMessage.error("文件上传失败：" + (res.msg || "未知错误"));
      }
    })
    .catch((error) => {
      console.error("文件上传失败:", error);
      ElMessage.error("文件上传失败：网络错误");
    });

  const formatFileSize = (size) => {
    if (!size || size === 0) return "0 Bytes";
    return size / (1024 * 1024).toFixed(2) + " MB";
  };
};
const formatFileSize = (row, column, cellValue) => {
  const bytes = cellValue;
  if (!bytes || bytes === 0) return "0 Bytes";
  // 修复语法错误：.toFixed(2)应该应用于除法结果
  return (bytes / (1024 * 1024)).toFixed(2) + " MB";
};
</script>

<style scoped>
.container {
  padding: 20px;
  height: 100%;
  width: 100%;
}
:deep(.el-dialog__title) {
  font-weight: bold;
}
:deep(.el-button--primary) {
  color: #fff;
  background-color: #4d7cfe;
  border-color: #4d7cfe;
}
:deep(.el-upload__tip) {
  margin: 0 0 0 10px;
}
:deep(.el-button--small) {
  padding: 15px 15px;
}
:deep(.el-table__header-wrapper .el-table__header-cell .cell) {
  font-weight: bold;
}
:deep(.el-table thead) {
  color: #000000 !important;
}
.upload-btn {
  margin-top: 50px;
}
</style>
