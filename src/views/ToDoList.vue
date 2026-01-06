<script setup lang="ts">
import ToDoItem from "@/components/TodoList/ToDoItem.vue"
import type { ToDoItemType } from "@/type/doItem"
import { ref } from 'vue'
import { useDoDataStore } from '@/store/modules/doData'
import { typeList } from "@/utils/useGetType"
import { ElMessage } from "element-plus"
const store = useDoDataStore()
const dosearchValue = ref<string>("")
const donesearchValue = ref<string>("")
const addValue = ref<string>("")
const addType = ref<number>(0)
const handleAdd = () => {
    if (addType.value === undefined) {
        ElMessage.error("请选择事项类型")
        return
    }
    if (addValue.value === "") {
        ElMessage.error("请输入事项内容")
        return
    }
    store.add(
        {
            title: addValue.value,
            time: new Date().toLocaleDateString(),
            id: store.doList.length + 1,
            done: false,
            type: addType.value
        }
    )
    addValue.value = ""
}
const handleSearch = (type:string) => {
    if(type==='todo'){
        store.searchdoTitle=dosearchValue.value
        store.searchdoType=true
    }else if(type==='done'){
        store.searchdoneTitle=donesearchValue.value
        store.searchdoneType=true
    }
}
const handleClear=(type:string)=>{
    dosearchValue.value=''
    donesearchValue.value=''
    if(type==='todo'){
        store.searchdoTitle=''
        store.searchdoType=false
    }else if(type==='done'){
        store.searchdoneTitle=''
        store.searchdoneType=false
    }
}
const edit = (item: ToDoItemType) => {
    store.edit(item)
}

const handleChange = (item: ToDoItemType, done: boolean) => {
    store.edit(Object.assign({ ...item, done }))
}

const deleteItem = (item: ToDoItemType) => {
    store.delete(item)
}
</script>
<template>
    <div class="todolist-container">
        <h1>Hello TodoList</h1>
        <div class="add">
            <p>新增事项：</p>
            <el-select v-model="addType" placeholder="请选择事项类型" clearable style="width: 100px;margin-right: 10px">
                <el-option v-for="item in typeList" :key="item.type" :label="item.name" :value="item.type">
                </el-option>
            </el-select>
            <el-input v-model="addValue" placeholder="记录点什么吧" @keydown.enter="handleAdd"></el-input>
        </div>
        <div class="content">
            <div class="left">
                <div class="title">
                    <div class="search">
                        <p>任务🚗</p>
                        <p>搜索：</p>
                        <el-input v-model="dosearchValue" placeholder="你想搜索什么" @clear="handleClear('todo')" @keydown.enter="handleSearch('todo')" clearable style="width: 180px;margin-right: 10px"></el-input>
                    </div>
                    <div class="num">
                        Total:{{ store.getDoList.length }}
                    </div>
                </div>
                <div class="todo">
                    <ToDoItem v-for="item in store.getDoList" :key="item.id" :item="item" type="todo"
                        @edit="edit" @handleChange="handleChange" @delete="deleteItem" />
                </div>
            </div>
            <div class="right">
                <div class="title">
                    <div class="search">
                        <p>归档👏</p>
                        <p>搜索：</p>
                        <el-input v-model="donesearchValue" placeholder="你想搜索什么" @keydown.enter="handleSearch('done')" clearable style="width: 180px;margin-right: 10px"></el-input>
                    </div>
                    <div class="num">
                        Total:{{ store.getDoneList.length }}
                    </div>
                </div>
                <div class="done">
                    <ToDoItem v-for="item in store.getDoneList" :key="item.id" :item="item" type="done"
                        @edit="edit" @handleChange="handleChange" @delete="deleteItem" />
                </div>
            </div>
        </div>
    </div>
</template>
<style lang="scss" scoped>
.todolist-container {
    width: 100%;
    height: 100%;
    padding: 0 50px;
    display: flex;
    flex-direction: column;
    align-items: flex-start;

    .add {
        width: 100%;
        margin-bottom: 20px;
        display: flex;
        align-items: center;

        p {
            white-space: nowrap;
            margin-right: 10px;
        }
    }

    h1 {
        text-align: center;
        margin: 20px 0;
    }

    .content {
        width: 100%;
        display: flex;
        justify-content: space-between;
        // padding:20px 50px;
        gap: 50px;

        .left,
        .right {
            flex: 1;
            height: 400px;
            // margin-top: 40px;
            display: flex;
            flex-direction: column;

            .title {
                display: flex;
                justify-content: space-between;
                align-items: center;
                font-size: 18px;
                font-weight: bold;
                margin-bottom: 10px;

                .search {
                    display: flex;
                    align-items: center;

                    p {
                        margin: 5px 0;
                    }
                    p:first-child {
                        margin-right: 10px;
                    }
                }

            }

            .todo,
            .done {
                flex: 1;
                width: 100%;
                overflow-y: auto;
                border: 1px solid #ccc;
                border-radius: 10px;
                margin-top: 5px;
            }
        }
    }
}
</style>