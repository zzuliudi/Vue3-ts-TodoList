import {defineStore} from "pinia";
import type {ToDoItemType} from '@/type/doItem'
interface State{
    doList: ToDoItemType[],
    searchdoTitle:string,
    searchdoType:boolean,
    searchdoneTitle:string,
    searchdoneType:boolean
}
export const useDoDataStore = defineStore('doData', {
  state: ():State => ({
        doList: [] ,
        searchdoTitle:'',
        searchdoType:false,
        searchdoneTitle:'',
        searchdoneType:false
  }),
  getters:{
    getDoList: (state) => {
      if(state.searchdoType){
        return state.doList.filter((i) => !i.done && i.title.includes(state.searchdoTitle))
      }
      return state.doList.filter((i) =>!i.done)
    },
    getDoneList: (state) => {
      if(state.searchdoneType){
        return state.doList.filter((i) => i.done && i.title.includes(state.searchdoneTitle))
      }
      return state.doList.filter((i) => i.done)
    },
  },
  actions: {
    edit(item:ToDoItemType) {
      this.doList = this.doList.map((i) => {
        if (i.id === item.id) {
          return item
        }
        return i
      })
    },
    add(item:ToDoItemType) {
      this.doList.push(item)
    },
    delete(item:ToDoItemType) {
      this.doList = this.doList.filter((i) => i.id !== item.id)
    },
  }, 
  persist:{
    enabled:true,
    strategies:[
      {
        key:'doData',
        storage:localStorage
      }
    ]
  }
});