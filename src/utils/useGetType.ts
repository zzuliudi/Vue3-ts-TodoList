export const typeList=[
        {name:"前端",icon:'danger',type:0},
        {name:"生活",icon:'primary',type:1},
        {name:"爱好",icon:'success',type:2},
        {name:"其他",icon:'info',type:3},
        {name:"语言",icon:'warning',type:4},
    ]
export const getIcon=(type:number)=>{
    const typeItem=typeList.find(item=>item.type===type)
    return typeItem?.icon||'info'
}
export const getName=(type:number)=>{
    const typeItem=typeList.find(item=>item.type===type)
    return typeItem?.name||'其他'
}