<template>
  <div class="container">
    <!-- 使用queryTable组件 -->
    <queryTable ref="tableRef" :url="fetchData" :form="formInline">
      <!-- 使用#form插槽自定义查询表单 -->
      <template #form>
        <el-form
          :inline="true"
          :model="formInline"
          class="demo-form-inline"
          size="default"
        >
          <el-form-item label="作业名称">
            <el-input v-model="formInline.name" clearable />
          </el-form-item>
          <el-form-item label="作业类型">
            <el-select
              v-model="formInline.type"
              placeholder="请选择"
              style="width: 200px"
              clearable
            >
              <el-option label="协同图绘制" value="1" />
              <el-option label="要素链接图" value="2" />
            </el-select>
          </el-form-item>
          <el-form-item label="保存时间">
            <el-date-picker
              v-model="dateRange"
              type="datetimerange"
              range-separator="至 "
              start-placeholder="开始日期"
              end-placeholder="结束日期"
              :shortcuts="shortcuts"
            />
            <!-- :default-time="['00:00:00', '23:59:59']"
             value-format="yyyy-MM-dd HH:mm:ss" -->
          </el-form-item>
          <el-form-item>
            <el-button
              type="primary"
              @click="handleSearch"
              color="#4D7CFE"
              :loading="searchLoading"
            >
              查询
            </el-button>
          </el-form-item>
        </el-form>
      </template>

      <!-- 使用默认插槽自定义表格列 -->
      <el-table-column prop="name" label="作业名称" />
      <el-table-column
        prop="type"
        label="作业类型"
        width="220px"
        :formatter="formatType"
      />
      <el-table-column prop="createTime" label="保存时间" />
      <el-table-column prop="remark" label="备注" />
      <el-table-column
        label="操作"
        header-align="left"
        align="right"
        width="100px"
      >
        <template #default="scope">
          <el-button
            size="small"
            @click="handleDelete(scope.row.id)"
            type="text"
          >
            删除
          </el-button>
        </template>
      </el-table-column>
    </queryTable>
  </div>
</template>

<script setup>
import { ref, onMounted } from "vue";
import { historyRecord } from "../../../api/history-record/index";
// 导入queryTable组件
import queryTable from "../../../components/queryTable/queryTable.vue";

const searchLoading = ref(false);
const formInline = ref({});
const tableRef = ref();
const dateRange = ref([]);
const pagination = ref({
  current: 1,
  size: 10,
  total: 0,
});
const shortcuts = [
  {
    text: "今天",
    value: () => {
      const end = new Date();
      const start = new Date(new Date().toDateString());
      end.setHours(23, 59, 59);
      return [start, end];
    },
  },
  {
    text: "昨天",
    value: () => {
      const end = new Date(new Date().toDateString());
      const start = new Date(new Date().toDateString());
      start.setDate(start.getDate() - 1);
      end.setHours(23, 59, 59);
      return [start, end];
    },
  },
  {
    text: "最近一周",
    value: () => {
      const end = new Date();
      const start = new Date();
      start.setTime(start.getTime() - 3600 * 1000 * 24 * 7);
      start.setHours(0, 0, 0);
      end.setHours(23, 59, 59);
      return [start, end];
    },
  },
];

// 数据加载函数
function fetchData(params) {
  // 添加日期范围到查询参数
  if (dateRange.value && dateRange.value[0]) {
    params.startCreateTime = dateRange.value[0];
  }
  if (dateRange.value && dateRange.value[1]) {
    params.endCreateTime = dateRange.value[1];
  }

  return historyRecord.queryPage(params);
}

// 查询按钮点击事件
function handleSearch() {
  // 调用子组件的loadData方法
  searchLoading.value = true;
  tableRef.value.loadData().finally(() => {
    searchLoading.value = false;
  });
}

function handleDelete() {}

const formatType = (row, column, cellValue) => {
  const typeMap = {
    1: "协同图绘制",
    2: "要素连接图",
  };
  return typeMap[cellValue] || "未知类型";
};

onMounted(() => {
  // 初始加载数据
  tableRef.value.loadData();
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
.demo-form-inline {
  height: 100px;
}
:deep(.el-table thead) {
  color: #000000 !important;
}
.container {
  flex: 1;
  background-color: #fffefe;
  margin-top: 13px; 
}
</style>
