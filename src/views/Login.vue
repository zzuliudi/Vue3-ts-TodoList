<template>
    <div class="login-container">
        <main>
            <button ref="snowBtn" class="snow-button" @click="toggleSnow">
                <span class="icon">❄️</span>下雪了
            </button>
            <h1>欢迎登录</h1>
            <el-form ref="formRef" :rules="rules" :model="form" label-width="80px">
                <el-form-item label="用户名" prop="username">
                    <el-input v-model="form.username" placeholder="请输入用户名"></el-input>
                </el-form-item>
                <el-form-item label="密码" prop="password">
                    <el-input v-model="form.password" placeholder="请输入密码" type="password"></el-input>
                </el-form-item>
            </el-form>
            <el-button type="primary" @click="handleLogin(formRef)">登录</el-button>
           
        </main>
        <canvas ref="snowCanvas" id="snow-canvas"></canvas>
    </div>
</template>

<script setup lang="ts">
import { ref, reactive, onMounted, onUnmounted, nextTick } from 'vue'
const CONFIG = reactive({
    particleCount: 800,
    windMultiplier: 0.05,
    fadeOutDuration: 2000
})
const snowCanvas = ref<HTMLCanvasElement>()
const snowBtn = ref<HTMLButtonElement>()
const ctx = ref<CanvasRenderingContext2D | null>(null)
const particles = ref<Snowflake[]>([])
const animationId = ref<number | null>(null);
const isEffectActive = ref(true);
const isAnimationRunning = ref(true);
const mouseX = ref(0)
class Snowflake {
    constructor(initial = false, canvas: HTMLCanvasElement, ctx: CanvasRenderingContext2D) {
        this.canvas = canvas
        this.ctx = ctx
        this.reset(initial)
    }
    canvas: HTMLCanvasElement
    ctx: CanvasRenderingContext2D
    x: number = 0
    y: number = 0
    z: number = 0
    radius: number = 0
    speed: number = 0
    alpha: number = 0
    angle: number = 0
    angleStep: number = 0
    swayStrength: number = 0

    reset(initial: boolean) {
        // 1.position
        this.x = Math.random() * this.canvas.width;
        this.y = initial ? Math.random() * this.canvas.height : -10;
        // 2.Depth Factor
        const randomBase = Math.random()
        this.z = Math.pow(randomBase, 3)
        // 3.size
        this.radius = 0.5 + (this.z * 2)
        this.speed = 0.3 + (this.z * 2)
        this.alpha = 0.3 + (this.z * 0.5)
        this.angle = Math.random() * Math.PI * 2
        this.angleStep = 0.005 + (this.z * 0.02)
        this.swayStrength = (Math.random() * 1) + 0.5
    }
    update(wind: number) {
        this.y += this.speed
        this.angle += this.angleStep
        this.x += Math.sin(this.angle) * this.swayStrength + wind;
        if (this.y > this.canvas.height + 10) this.reset(false);
        if (this.x > this.canvas.width + 10) this.x = -10;
        if (this.x < -10) this.x = this.canvas.width + 10;
    }
    draw() {
        this.ctx.beginPath()
        this.ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2)
        if (this.radius > 3) {
            this.ctx.shadowBlur = this.radius / 2;
            this.ctx.shadowColor = `rgba(255,255,255,${this.alpha * 0.5})`
        } else {
            this.ctx.shadowBlur = 0
        }
        this.ctx.fillStyle = `rgba(255,255,255,${this.alpha})`
        this.ctx.fill()
    }
}
const animate = () => {
    if (!isAnimationRunning.value || !ctx.value || !snowCanvas.value) return

    ctx.value.clearRect(0, 0, snowCanvas.value.width, snowCanvas.value.height);
    const currentWind = mouseX.value * 2 * CONFIG.windMultiplier * 10

    // 绘制所有粒子
    particles.value.forEach((particle) => {
        particle.update(currentWind)
        particle.draw()
    })

    animationId.value = requestAnimationFrame(animate)
}
const resizeCanvas = () => {
    if (snowCanvas.value) {
        snowCanvas.value.width = window.innerWidth;
        snowCanvas.value.height = window.innerHeight;
    }
}
const initParticles = () => {
    if (!snowCanvas.value || !ctx.value) {
        console.error('无法初始化粒子：Canvas或Context未就绪')
        return
    }
    particles.value = []

    // 创建所有配置的粒子
    for (let i = 0; i < CONFIG.particleCount; i++) {
        particles.value.push(new Snowflake(true, snowCanvas.value, ctx.value))
    }
}
const toggleSnow = () => {
    isEffectActive.value = !isEffectActive.value;
    if (isEffectActive.value) {
        if (snowBtn.value) {
            snowBtn.value.innerHTML = `<span class="icon">🛑</span> Stop Snow`
        }
        if (snowCanvas.value) {
            snowCanvas.value.classList.add('visible')
        }
        if (particles.value.length === 0) initParticles()
        if (!isAnimationRunning.value) {
            isAnimationRunning.value = true
            animate()
        }
    } else {
        if (snowBtn.value) {
            snowBtn.value.innerHTML = `<span class="icon">❄️</span> Start Snow`
        }
        if (snowCanvas.value) {
            snowCanvas.value.classList.remove('visible')
        }
        setTimeout(() => {
            if (!isEffectActive.value) {
                isAnimationRunning.value = false;
                if (animationId.value) {
                    cancelAnimationFrame(animationId.value)
                    animationId.value = null
                }
                if (ctx.value && snowCanvas.value) {
                    ctx.value.clearRect(0, 0, snowCanvas.value.width, snowCanvas.value.height)
                }
            }
        }, CONFIG.fadeOutDuration)
        isAnimationRunning.value = false
        if (animationId.value) {
            cancelAnimationFrame(animationId.value)
            animationId.value = null
        }
    }
}
const handleMouseMove = (e: MouseEvent) => {
    const normalizedX = (e.clientX / window.innerWidth) * 2 - 1
    mouseX.value = normalizedX
}
const handleResize = () => {
    resizeCanvas()
}


onMounted(() => {
    nextTick(() => {
        if (snowCanvas.value) {
            ctx.value = snowCanvas.value.getContext('2d')
            resizeCanvas()

            // 立即显示canvas（与HTML版本保持一致）
            snowCanvas.value.classList.add('visible')

            // 初始化粒子和动画
            initParticles()

            animate()

            // 设置按钮初始文本
            if (snowBtn.value) {
                snowBtn.value.innerHTML = `<span class="icon">🛑</span> Stop Snow`
            }
        }
        window.addEventListener('mousemove', handleMouseMove)
        window.addEventListener('resize', handleResize)
    })
})
onUnmounted(() => {
    window.removeEventListener('mousemove', handleMouseMove)
    window.removeEventListener('resize', handleResize)
    if (animationId.value) {
        cancelAnimationFrame(animationId.value)
    }
})
import type { FormInstance, FormRules } from 'element-plus'
import { setToken } from '@/utils/auth'
import type{RuleForm} from '@/type/auth'
import {useRouter} from 'vue-router'
const router=useRouter()
const form = reactive<RuleForm>({
    username: '',
    password: ''
})
const formRef=ref<FormInstance>()
const rules=reactive<FormRules<RuleForm>>({
      username:[{required:true,message:'请输入用户名',trigger:['blur','change']}],
      password:[{required:true,message:'请输入密码',trigger:['blur','change']}]
})

const handleLogin = async(formEl:FormInstance | undefined)=>{
    if(!formEl) return
    await formEl.validate((valid,fileds) => {
        if (valid) {
            setToken(form)
            router.replace('/')
            console.log('登录成功',valid,fileds)
        } else {
            console.log('登录失败')
        }
    })
}
</script>

<style scoped lang="scss">
.login-container {
    margin: 0;
    padding: 0;
    width: 100vw;
    height: 100vh;
    background-color: #131314;
    color: #e3e3e3;
    font-family: 'Inter', system-ui, -apple-system, sans-serif;
    overflow: hidden;
    display: flex;
    justify-content: center;
    align-items: center;
    position: relative;
    text-align: center;
    z-index: 1;

    main {
        width: 450px;
        height: 350px;
        border-radius: 12px;
        padding: 40px 40px 10px 40px;
        box-sizing: border-box;
        text-align: center;
        background-color: rgba(255, 255, 255, 0.08);
        position: relative;

        h1 {
            font-weight: 400;
            letter-spacing: -0.5px;
            margin: 30px 20px; 
        }

        :deep(.el-form-item__label) {
            color: #9aa0a6;
        }

        .snow-button {
            position: absolute;
            top: 20px;
            right: 10px;
            background: transparent;
            border: 1px solid #5f6368;
            color: #e8eaed;
            padding: 8px 20px;
            border-radius: 8px;
            cursor: pointer;
            font-size: 14px;
            font-weight: 500;
            font-family: inherit;
            transition: background-color 0.2s ease, border-color 0.2s ease;
            display: inline-flex;
            align-items: center;
            gap: 8px;

            .icon {
                font-size: 16px;
            }

            &:hover {
                background-color: rgba(255, 255, 255, 0.08);
                border-color: #e8eaed;
            }
        }
    }

    #snow-canvas {
        position: absolute;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        pointer-events: none;
        /* CRITICAL: Pass clicks through */
        z-index: 5;
        opacity: 1;
        /* 默认可见，便于调试 */
        transition: opacity 1000ms ease-in-out;
        background: transparent;
        /* 确保背景透明 */
    }

    /* Class toggled by JS */
    #snow-canvas.visible {
        opacity: 1;
    }
}
</style>