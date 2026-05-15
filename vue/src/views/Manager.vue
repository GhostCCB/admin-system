<template>
  <div style="display: flex; flex-direction: column; flex: 1;">
    
    <div style="height: 60px; display: flex; border-bottom: 1px solid #ddd;">
      <div style="width: 220px; display: flex; align-items: center; padding-left: 20px; background-color: #fff;">
        <img style="width: 40px; border-radius: 50%;" src="@/assets/imgs/gaoya.jpg" alt="logo">
        <span style="font-size: 20px; font-weight: bold; margin-left: 10px; color: #333;">后台管理系统</span>
      </div>

      <div style="flex: 1; display: flex; align-items: center; padding-left: 20px;">
        首页 / 数据分析
      </div> 
      
      <div style="width: fit-content; padding-right: 20px; display: flex; align-items: center;">
        <el-dropdown>
          <div style="display: flex; align-items: center;">
            <img style="width: 40px; height: 40px; border-radius: 50%" src="@/assets/imgs/gaoya.jpg" alt="">
            <span style="margin-left: 5px">管理员</span>
          </div>
          <template #dropdown>
            <el-dropdown-menu>
              <el-dropdown-item>个人信息</el-dropdown-item>
              <el-dropdown-item>修改密码</el-dropdown-item>
              <el-dropdown-item>退出登录</el-dropdown-item>
            </el-dropdown-menu>
          </template>
        </el-dropdown>
      </div>
    </div>
    
    <div style="flex: 1; display: flex;">
      <div style="width: 220px; border-right: 1px solid #eee; box-shadow: 0 0 8px rgba(0, 0, 0, 0.1);">
        <el-menu  router :default-active="route.path" style="height: 100%;">
          <el-menu-item index="/manager/home">
            <el-icon><House /></el-icon>
            <span>首页</span>
          </el-menu-item>
          <el-sub-menu index="1">
            <template #title>
              <el-icon><Location /></el-icon> <!-- 这里后续要改大小写，先解决路由问题 -->
              <span>用户管理</span>
            </template>
            <!-- 错误：index="manager/about" → 正确：index="/manager/about" -->
            <el-menu-item index="/manager/admin">管理员信息</el-menu-item>
            <el-menu-item index="/manager/data-class">数据分类</el-menu-item>
          </el-sub-menu>
        </el-menu>
      </div>

      <div style="flex: 1; padding: 10px; background-color: #f5f7fa; overflow: auto;">
        <router-view></router-view>
      </div>
    </div>
  </div>
</template>


<script setup>
import { House, Location } from '@element-plus/icons-vue'
import { useRoute } from 'vue-router'

const route = useRoute()

</script>

<style>/* 整个侧边栏菜单 */
.el-menu {
  width: 100%; /* 让菜单占满父容器宽度 (父容器宽度在template中设置) */
  background-color: #34a5bb; /* 蓝色背景 */
  border: none;
}

/* 一级菜单项 (首页) 和 子菜单标题 (数据管理) 的统一设置 */
.el-menu-item,
.el-sub-menu__title {
  color: #fff !important; /* 确保字体颜色为白色 */
  background-color: #34a5bb !important; /* 确保背景色为蓝色 */
}

/* 一级菜单项和子菜单标题 鼠标悬停 */
.el-menu-item:hover,
.el-sub-menu__title:hover {
  background-color: #2b8fad !important; /* 背景色不变 */
  color: #000000 !important; /* ⭐ 新增：悬停时字体变为黑色 */
}

/* 选中的菜单项 (.is-active 是 Element Plus 选中的类) */
.el-menu-item.is-active {
  background-color: #537bee !important; /* 教程中的选中蓝 */
  color: #fff !important;
}

/* 移除 Element Plus 默认的菜单边框，防止出现丑陋的右侧白边 */
.el-menu--vertical:not(.el-menu--collapse) {
  border-right: none;
}

/* 其他样式保持不变 */
.el-tooltip__trigger {
  outline: none;
}
.el-dropdown{
  cursor: pointer;
}

/* 重置浏览器默认边距，让容器能撑满视口 */
html, body {
  margin: 0;
  padding: 0;
  width: 100%;
  height: 100%;
}

/* 确保Vue挂载的根容器（通常是#app）也占满全屏 */
#app {
  width: 100%;
  height: 100%;
}

/* 1. 重置浏览器+根容器样式，确保根容器撑满全屏且支持flex */
html, body {
  margin: 0;
  padding: 0;
  width: 100vw; /* 视口宽度，比100%更稳定 */
  height: 100vh; /* 视口高度 */
}

/* 替换为你实际的根容器ID（比如#app/#root） */
#app {
  width: 100vw;
  height: 100vh;
  display: flex; /* 让根容器成为flex容器，支撑内部布局 */
  flex-direction: column;
}

/* 2. 侧边栏菜单样式（保留原逻辑） */
.el-menu {
  width: 100%;
  background-color: #34a5bb;
  border: none;
}
.el-menu-item, .el-sub-menu__title {
  color: #fff !important;
  background-color: #34a5bb !important;
}
.el-menu-item:hover, .el-sub-menu__title:hover {
  background-color: #2b8fad !important;
}
.el-menu-item.is-active {
  background-color: #537bee !important;
  color: #fff !important;
}
.el-menu--vertical:not(.el-menu--collapse) {
  border-right: none;
}
.el-menu--inline .el-menu-item {
  padding-left: 45px !important;
}
.el-tooltip__trigger { outline: none; }
.el-dropdown{ cursor: pointer; }
</style>


