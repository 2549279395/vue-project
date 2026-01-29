<template>
  <el-upload
    ref="uploadRef"
    v-model:file-list="fileList"
    class="upload"
    :auto-upload="false"
    multiple
    :on-remove="handleRemove"
    :before-remove="beforeRemove"
    :limit="3"
  >
    <el-button type="primary">点击上传</el-button>
    <template #tip>
      <div class="el-upload__tip" style="font-size: 14px">
        只能上传.jpg、.png格式的图片，大小不能超过30M
      </div>
    </template>
  </el-upload>
</template>

<script lang="ts" setup>
import { ref } from "vue";
import { ElMessage, ElMessageBox } from "element-plus";
import type { UploadProps, UploadUserFile } from "element-plus";

const uploadRef = ref();
const fileList = ref<UploadUserFile[]>([]);

const handleRemove: UploadProps["onRemove"] = (file, uploadFiles) => {
  console.log(file, uploadFiles);
};

const handlePreview: UploadProps["onPreview"] = (uploadFile) => {
  console.log(uploadFile);
};

const beforeRemove: UploadProps["beforeRemove"] = (uploadFile, uploadFiles) => {
  return ElMessageBox.confirm(`确定要移除 ${uploadFile.name} 吗？`).then(
    () => true,
    () => false,
  );
};

// 暴露方法给父组件
defineExpose({
  getFileList: () => fileList.value,
  clearFileList: () => {
    fileList.value = [];
  },
});
</script>

<style scoped>
.upload {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 10px;
  width: 100%;
}

/* 调整上传文件列表的样式 */
:deep(.el-upload-list) {
  width: 100%;
  margin-top: 10px;
}

:deep(.el-button--small) {
  padding: 15px 15px;
}
</style>
