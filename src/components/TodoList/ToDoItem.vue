<script setup lang="ts">
import type { ToDoItemType } from "@/type/doItem"
import { ref, toRef, watch, computed } from 'vue'
import {getName,getIcon} from "@/utils/useGetType"
import { typeList } from "@/utils/useGetType"
const props = defineProps<{ item: ToDoItemType, type: string }>()
const emits = defineEmits<{
    edit: [item: ToDoItemType],
    handleChange: [item: ToDoItemType, done: boolean],
    delete: [item: ToDoItemType]
}>()
const editshow = ref<boolean>(false)

// === 方案1: 使用 toRef 创建响应式引用 ===
// 将props.item.title转换为响应式引用
// const itemTitleRef = toRef(props.item, 'title')

// === 方案2: 使用 watch 监听props变化 ===
// 创建本地响应式状态并同步props变化
// const editTitle = ref<string>(props.item.title)

// 监听props.item.title的变化，同步到本地状态
// watch(() => props.item.title, (newTitle) => {
//   // 只有在非编辑模式时才同步props变化
//   if (!editshow.value) {
//     editTitle.value = newTitle
//   }
// })

// === 方案3: 使用 computed 计算属性 ===
// 创建一个响应式的显示标题
// const displayTitle = computed(() => {
//   return editshow.value ? editTitle.value : props.item.title
// })
// 这个解构会失去响应式
// const {item,type}=props
const handleEdit = () => {
    editshow.value = !editshow.value
}
const handleDone = () => {
    emits("handleChange", props.item, true)
}
const handleGoBack = () => {
    emits("handleChange", props.item, false)
}
const handleDelete = () => {
    emits("delete", props.item)
}
const editData = (type:number) => {
    if(type == 2){
        editshow.value = false
    }
    const updatedItem = props.item
    emits("edit", updatedItem)
    // 注意：editTitle会在watch中被props变化自动同步
}
</script>
<template>
    <div class="items-container">
        <!-- 显示模式 - 可以选择不同的响应式方法 -->
        <div class="title" >
            <div class="title-content" v-show="!editshow">
                <!-- 方法1: 直接使用props.item.title (传统方式) -->
                <h3>{{ props.item.title }}</h3>
                 <!-- 方法2: 使用toRef创建的响应式引用 -->
                <!-- <h3>{{ itemTitleRef }}</h3> -->
                <!-- 方法3: 使用computed计算属性 (推荐) -->
                <!-- <h3>{{ displayTitle }}</h3> -->
                <el-tag :type="getIcon(props.item.type)">{{ getName(props.item.type) }}</el-tag>
            </div>
            <div class="title-content" v-show="editshow">
                <el-input v-model="props.item.title" @blur="editData(1)" @keydown.enter="editData(2)"></el-input>
                <el-select v-model="props.item.type" @change="editData(3)" placeholder="请选择事项类型"  style="width: 100px;margin-right: 10px">
                <el-option v-for="item in typeList" :key="item.type" :label="item.name" :value="item.type">
                </el-option>
                </el-select>
                <!-- <el-tag :type="getIcon(props.item.type)">{{ getName(props.item.type) }}</el-tag> -->
            </div>
            <p class="time">{{ props.item.time }}</p>
        </div>
        <!-- 编辑模式 - 使用本地响应式状态 -->
        <!-- <div class="title" >
            <el-input v-model="props.item.title" @keydown.enter="editData"></el-input>
            <p class="time">{{ props.item.time }}</p>
        </div> -->
        <!-- 按钮控制区 -->
        <div class="handle" v-if="type == 'todo'">
            <el-button circle @click="handleEdit">编</el-button>
            <el-button circle @click="handleDone">归</el-button>
        </div>
        <div class="handle" v-else-if="type == 'done'">
            <el-button circle @click="handleGoBack">回</el-button>
            <el-button circle @click="handleDelete">删</el-button>
        </div>
    </div>
</template>
<style lang="scss" scoped>
.items-container {
    height: 100%;
    display: flex;
    height: 60px;
    box-sizing: border-box;
    justify-content: space-between;
    align-items: center;
    padding: 5px 10px;

    .title {
        height: 100%;

        .title-content,
        .time {
            text-align: left;
            margin: 0;
        }
        .title-content{
            // height: 100%;
            display: flex;
            align-items: center;
            h3{
                margin-right:5px;
            }
        }
    }

    &:hover {
        background-color: rgb(220, 223, 253);
    }
    // .handle {
    //     .el-button {
    //         --el-button-border-color: #c0c4cc;
            
    //         &:focus {
    //             border-color: var(--el-button-border-color);
    //             outline: none;
    //         }
            
    //         &:focus-visible {
    //             outline: none;
    //         }
            
    //         &:hover,
    //         &:focus {
    //             border-color: var(--el-button-border-color);
    //             color: #606266;
    //         }
    //     }
    // }
}
</style>