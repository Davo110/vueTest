<template>
  <a-space style="width: 1300px" direction="vertical">
    <a-space direction="horizontal">
    <ModalPage @onClickButton="handleAdd" ></ModalPage>
    <SearchPage></SearchPage>
    </a-space>
    <a-table bordered :data-source="dataSource" :columns="columns">
      <template id="ddd" #bodyCell="{ column, text, record }">
        <template v-if="column.dataIndex === 'name'">
          <div class="editable-cell">
            <div v-if="editableData[record.key]" class="editable-cell-input-wrapper">
              <a-input v-model:value="editableData[record.key].name" @pressEnter="save(record.key)" />
              <check-outlined class="editable-cell-icon-check" @click="save(record.key)" />
            </div>
            <div v-else class="editable-cell-text-wrapper">
              {{ text || ' ' }}
              <edit-outlined class="editable-cell-icon" @click="edit(record.key)" />
            </div>
          </div>
        </template>
        <template v-else-if="column.dataIndex === 'operation'">
          <a-popconfirm
            v-if="dataSource.length"
            title="Sure to delete?"
            @confirm="onDelete(record.key)"
          >
            <a>Delete</a>
          </a-popconfirm>
        </template>
      </template>
    </a-table>
  </a-space>
</template>
<script setup lang="ts">
import { computed, reactive, ref } from 'vue';
import { cloneDeep } from 'lodash-es';
import ModalPage from "./components/ModalPage.vue";
import SearchPage from "./components/SearchPage.vue";
const open = ref<boolean>(false);
const dataSource = ref([]);

const getStorageData =  () => {
  const f = localStorage.getItem("item")
  const retrievedObject = JSON.parse(f);
  if(retrievedObject) {
    for (let i = 0; i < retrievedObject.length; i++) {
    const element = retrievedObject[i];
    const addStorageData = {
      key: element.key,
      domain: `${element.domain}`,
      date: `${element.date}`,
      user: `${element.user}`,
      comment: `${element.comment}`
    };
    dataSource.value.push(addStorageData)
    open.value = false;
  }
  
  }
}

const handleAdd = (e) => {
  const newDate = new Date
  const da = newDate.getDate().toString() + '/' + newDate.getMonth().toString() + '/' + newDate.getFullYear().toString()
  const newData = {
    key: `${count.value}`,
    domain: `${e.domain}`,
    date: `${da}`,
    user: `${e.user}`,
    comment: `${e.comment}`
  };
  
  dataSource.value.push(newData)
  const jsonData = JSON.stringify(dataSource.value)
  localStorage.setItem("item", jsonData)
};

const columns = [
  {
    title: 'Domain',
    dataIndex: 'domain',
    width: '30%',
  },
  {
    title: 'Date',
    dataIndex: 'date',
  },
  {
    title: 'User',
    dataIndex: 'user',
  },
  {
    title: 'Comment',
    dataIndex: 'comment',
  },
  {
    title: 'operation',
    dataIndex: 'operation',
  },
];

const count = computed(() => dataSource.value.length + 1);
const editableData = reactive({});
const edit = key => {
  editableData[key] = cloneDeep(dataSource.value.filter(item => key === item.key)[0]);
};
const save = key => {
  Object.assign(dataSource.value.filter(item => key === item.key)[0], editableData[key]);
  delete editableData[key];
};
const onDelete = key => {
  dataSource.value = dataSource.value.filter(item => item.key !== key);
  console.log()
};
getStorageData()

</script>
<style lang="less" scoped>
.editable-cell {
  position: relative;
  .editable-cell-input-wrapper,
  .editable-cell-text-wrapper {
    padding-right: 24px;
  }

  .editable-cell-text-wrapper {
    padding: 5px 24px 5px 5px;
  }

  .editable-cell-icon,
  .editable-cell-icon-check {
    position: absolute;
    right: 0;
    width: 20px;
    cursor: pointer;
  }

  .editable-cell-icon {
    margin-top: 4px;
    display: none;
  }

  .editable-cell-icon-check {
    line-height: 28px;
  }

  .editable-cell-icon:hover,
  .editable-cell-icon-check:hover {
    color: #108ee9;
  }

  .editable-add-btn {
    margin-bottom: 8px;
  }
}
.editable-cell:hover .editable-cell-icon {
  display: inline-block;
}
</style>