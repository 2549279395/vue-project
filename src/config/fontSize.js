import {debounce} from 'lodash-es'

const baseSize = 14;
// 设备宽度
const clientWidth = document.documentElement.clientWidth;
//设计宽度;
const designWidth = 1920;

// function setRem() {
//   const scale = clientWidth / designWidth;
//   document.body.style.fontSize = baseSize * Math.min(scale, 2) + "px";
// }
setRootFontSize(document,window)
/**
 * 设置HTML根元素字体大小，实现响应式布局的基础
 * 采用"750设计稿对应100px根字体"方案，方便开发时与设计稿比例换算
 * 
 * @param {Document} doc - 文档对象，默认为当前文档
 * @param {Window} win - 窗口对象，默认为当前窗口
 */
function setRootFontSize(doc, win) {
  // 获取HTML根元素（<html>标签）
  let docEl = doc.documentElement
  
  // 确定窗口大小变化事件类型：移动端为orientationchange（横竖屏切换），其他设备为resize
  let resizeEvt = 'orientationchange' in window ? 'orientationchange' : 'resize'
  
  // 计算并设置根元素字体大小的核心函数
  let recalc = function () {
    // 获取当前设备的视口宽度
    var clientWidth = docEl.clientWidth
    
    // 如果无法获取视口宽度，则直接返回
    if (!clientWidth) return
    
    // 根据视口宽度设置根元素字体大小
    if (clientWidth >= 750) {
      // 当视口宽度大于等于750px时，根字体大小固定为100px
      docEl.style.fontSize = '100px'
    } else {
      // 当视口宽度小于750px时，使用vw单位实现动态缩放
      // 13.33333333vw 相当于 (100/750)*100vw，即1vw对应7.5px，与100*(clientWidth/750)效果一致
      // 使用vw单位可以获得更平滑的缩放效果，且减少JavaScript计算频率
      docEl.style.fontSize = 13.33333333 + 'vw'
    }
  }
  
  // 页面加载时立即执行一次计算
  recalc()
  
  // 如果浏览器不支持addEventListener，则不进行事件监听
  if (!doc.addEventListener) return
  
  // 监听DOMContentLoaded事件（页面DOM加载完成时），执行一次计算
  doc.addEventListener('DOMContentLoaded', recalc, false)
  
  // 监听窗口大小变化事件，动态调整根元素字体大小
  win.addEventListener(resizeEvt, recalc, false)
}

window.addEventListener('resize',debounce(()=>{
  // setRem()
  setRootFontSize(document,window)
},200))