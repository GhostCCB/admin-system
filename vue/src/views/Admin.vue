<template>
    <div>
        <div class="card" style="margin-bottom: 5px">
            <el-input style="width:260px; margin-right:10px" :placeholder="'请输入名称查询'" :prefix-icon="Search"></el-input>
            <el-button type="primary">查询</el-button>
        </div>
        <div class="card" style="margin-bottom: 5px">
            <el-button type="danger" @click="batchDelete" :disabled="selectedRows.length === 0">批量删除</el-button>
            <el-button type="primary">新增</el-button>
            <el-button type="success">批量导入</el-button>
            <el-button type="info">批量导出</el-button>
        </div>
        <div class="card" style="margin-bottom: 5px">
            <el-table
                ref="tableRef"
                :data="data.tableData"
                style="width: 100%"
                :header-cell-style="{ color: '#333', backgroundColor: '#ddd' }"
                @selection-change="handleSelectionChange"
            >
                <el-table-column type="selection" width="50" />
                <el-table-column prop="id" label="ID" width="80" />
                <el-table-column prop="name" label="名称" width="120" />
                <el-table-column prop="phone" label="电话" width="140" />
                <el-table-column prop="email" label="邮箱" />
            </el-table>
        </div>
        <div class="card" style="margin-bottom: 5px">
            <el-pagination
            v-model:current-page="data.pageNum"
            v-model:page-size="data.pageSize"
            layout="total, sizes, prev, pager, next, jumper"
            :page-sizes="[5, 10, 20]"
            :total="data.total"
            @current-change="load"
            @size-change="handleSizeChange"
            />
        </div>
    </div>
</template>

<script setup>
import { reactive, ref, onMounted } from "vue";
import { Search } from "@element-plus/icons-vue";
import { ElMessage } from "element-plus";
import request from "@/utils/request";

const tableRef = ref(null);
const selectedRows = ref([]);

const handleSelectionChange = (rows) => {
    selectedRows.value = rows;
};

const batchDelete = () => {
    const ids = selectedRows.value.map(row => row.id);
    ElMessage.warning(`待删除ID：${ids.join("、")}（后端接口未对接）`);
};

const data = reactive({
  name: null,
  pageNum: 1,
  pageSize: 5,
  total: 0,
  tableData: [],
})

const handleSizeChange = () => {
    data.pageNum = 1;
    load();
};

const load = () => {
  request.get('/admin/selectPage', {
    params: {
      pageNum: data.pageNum,
      pageSize: data.pageSize
    }
  }).then(res => {
    if (res.code == 200) {
      data.tableData = res.data.list
      data.total = res.data.total
    } else {
      ElMessage.error(res.msg)
    }
  })
}

onMounted(() => {
    load();
})

</script>