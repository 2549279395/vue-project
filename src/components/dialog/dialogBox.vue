<template>
  <el-dialog
    v-model="dialogVisible"
    :title="title"
    :width="width"
    :before-close="handleClose"
    align-center
  >
    <!-- 消息内容插槽 -->
    <slot>
      <p>{{ message }}</p>
    </slot>

    <!-- 底部按钮插槽 -->
    <template #footer>
      <div class="dialog-footer">
        <el-button type="primary" @click="handleConfirm" size="default">
          {{ confirmText }}
        </el-button>
        <el-button @click="handleCancel" size="default">
          {{ cancelText }}
        </el-button>
      </div>
    </template>
  </el-dialog>
</template>

<script setup>
import { ref, watch } from "vue";

// 定义props
const props = defineProps({
  modelValue: {
    type: Boolean,
    default: false,
  },
  title: {
    type: String,
    default: "提示",
  },
  message: {
    type: String,
    default: "确定要执行此操作吗？",
  },
  width: {
    type: String,
    default: "420px",
  },
  confirmText: {
    type: String,
    default: "确认",
  },
  cancelText: {
    type: String,
    default: "取消",
  },
});

// 定义事件
const emit = defineEmits(["update:modelValue", "confirm", "cancel"]);

// 内部对话框状态
const dialogVisible = ref(props.modelValue);

// 监听外部状态变化
watch(
  () => props.modelValue,
  (newVal) => {
    dialogVisible.value = newVal;
  },
);

// 监听内部状态变化
watch(dialogVisible, (newVal) => {
  emit("update:modelValue", newVal);
});

// 关闭对话框
const handleClose = () => {
  dialogVisible.value = false;
  emit("cancel");
};

// 取消按钮点击
const handleCancel = () => {
  dialogVisible.value = false;
  emit("cancel");
};

// 确认按钮点击
const handleConfirm = () => {
  dialogVisible.value = false;
  emit("confirm");
};
</script>

<style lang="less" scoped>
.dialog-footer {
  display: flex;
  justify-content: flex-end;
  gap: 10px;
}
.dialog-footer {
  display: flex;
  justify-content: center;
  gap: 10px;
}
</style>
