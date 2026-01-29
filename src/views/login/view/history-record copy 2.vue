<template>
  <div class="container">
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
        <el-button type="primary" @click="loadData" color="#4D7CFE"
          >查询</el-button
        >
      </el-form-item>
    </el-form>
    <el-table :data="tableData" height="400px">
      <el-table-column prop="name" label="作业名称" />
      <el-table-column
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
          <el-button size="small" @click="handleEdit(scope.row)" type="text">
            编辑
          </el-button>
          <el-button
            size="small"
            @click="handleDelete(scope.row.id)"
            type="text"
          >
            删除
          </el-button>
        </template>
      </el-table-column>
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
      />
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from "vue";
import { historyRecord } from "../../../api/history-record/index";

const formInline = ref({});
const tableData = ref([]);
const dateRange = ref([]);
const pagination = ref({
  current: 1,
  size: 10,
  total: 0,
});
// const defaultTime: "['00:00:00', '23:59:59']"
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

function loadData() {
  const params = {
    ...formInline.value,
    current: pagination.value.current,
    size: pagination.value.size,
  };
  if (dateRange.value && dateRange.value[0]) {
    params.startCreateTime = dateRange.value[0];
  }
  if (dateRange.value && dateRange.value[1]) {
    params.endCreateTime = dateRange.value[1];
  }

  historyRecord.queryPage(params).then((res) => {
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
  });
}

function handleEdit() {}
function handleDelete() {}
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
.footer {
  display: flex;
  justify-content: end;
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
