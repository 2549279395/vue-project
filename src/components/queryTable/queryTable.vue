<template>
  <div class="container">
    <slot name="form"></slot>
    <el-table
      :data="tableData"
      v-loading="loading"
      height="800"
      style="width: 100%"
    >
      <slot></slot>
    </el-table>
    <div class="footer">
      <el-pagination
        v-model:current-page="pagination.current"
        v-model:page-size="pagination.size"
        :page-sizes="[10, 20, 50, 100]"
        layout="total, sizes, prev, pager, next, jumper"
        :total="pagination.total"
        @size-change="handleSizeChange"
        @current-change="handleCurrentChange"
        background
        :disabled="loading"
      />
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from "vue";
import { ElMessage } from "element-plus";
const props = defineProps({
  url: Function,
  form: Object,
});
console.log(0);

const tableData = ref([]);
const pagination = ref({
  current: 1,
  size: 10,
  total: 0,
});
const loading = ref(false);

// const shortcuts = [
//   {
//     text: "今天",
//     value: () => {
//       const end = new Date();
//       const start = new Date(new Date().toDateString());
//       end.setHours(23, 59, 59);
//       return [start, end];
//     },
//   },
//   {
//     text: "昨天",
//     value: () => {
//       const end = new Date(new Date().toDateString());
//       const start = new Date(new Date().toDateString());
//       start.setDate(start.getDate() - 1);
//       end.setHours(23, 59, 59);
//       return [start, end];
//     },
//   },
//   {
//     text: "最近一周",
//     value: () => {
//       const end = new Date();
//       const start = new Date();
//       start.setTime(start.getTime() - 3600 * 1000 * 24 * 7);
//       start.setHours(0, 0, 0);
//       end.setHours(23, 59, 59);
//       return [start, end];
//     },
//   },
// ];

function loadData() {
  loading.value = true;

  const params = {
    ...props.form,
    current: pagination.value.current,
    size: pagination.value.size,
  };
  // 确保返回Promise链
  return props
    .url(params)
    .then((res) => {
      console.log(res);
      if (res.code === 0) {
        pagination.value.current = res.page.current;
        pagination.value.size = res.page.size;
        pagination.value.total = res.page.total;
        tableData.value = res.page.records;
      } else {
        ElMessage.error(res.msg || "查询失败");
        tableData.value = [];
        pagination.value.total = 0;
      }
      return res; // 返回结果，保持Promise链
    })

    .finally(() => {
      loading.value = false;
    });
}

onMounted(() => {
  loadData();
});

const handleSizeChange = (val) => {
  console.log(val);
  pagination.value.size = val;
  loadData();
};
const handleCurrentChange = (val) => {
  console.log(val);
  pagination.value.current = val;
  loadData();
};

const formatType = (row, column, cellValue) => {
  const typeMap = {
    1: "协同图绘制",
    2: "要素连接图",
  };
  return typeMap[cellValue] || "未知类型";
};
defineExpose({
  loadData: loadData,
});
</script>

<style lang="less" scoped>
* {
  box-sizing: border-box;
}
.el-form-item--small {
  font-size: 14px;
}
.container {
  padding: 20px;
  --el-color-primary: #4d7cfe;
}
.el-table {
  flex: 1; /* 让表格占据剩余空间 */
  overflow-y: auto; /* 只允许表格内部垂直滚动 */
}
.footer {
  display: flex;
  justify-content: end;
  position: fixed;
  bottom: 20px;
  left: 0;
  right: 0;
  z-index: 1000;
}
.demo-form-inline {
  height: 100px;
}
.el-button--small {
  padding: 5px;
}
:deep(.el-button--text) {
  color: #4d7cfe;
}
:deep(.el-table--small .cell) {
  padding: 5px 8px;
}
</style>
