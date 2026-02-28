<template>
  <view>
    <view @click="handleBack" class="fu-iconfont2 back-icon">&#xe794;</view>
    <qf-image-cropper ref="qfImageCropper" :width="width" :height="height" :showAngle="showAngle" :src="src" @crop="handleCrop"></qf-image-cropper>
  </view>
</template>

<script>
import QfImageCropper from './qf-image-cropper/qf-image-cropper.vue'
export default {
  components: {
    QfImageCropper,
  },
  data() {
    return {
      src: '',
      width: 0,
      height: 0,
      showAngle: true,
    }
  },
  onLoad(options) {
    this.width = Number(options.rectWidth)
    this.height = Number(options.rectHeight)
    this.src = options.myImgUrl
    // croppingTypes裁切模式   auto（不设尺寸）、settled（固定尺寸）
    this.showAngle = options.croppingTypes == 'auto' ? true : options.croppingTypes == 'settled' ? false : true
  },
  onUnload() {
    uni.$emit('image-cropping-success', false)
  },
  methods: {
    handleBack() {
      uni.navigateBack({
        delta: 1,
      })
    },
    handleCrop(e) {
      let path = e.tempFilePath
      // 裁剪完成推送裁剪后的path并返回上一页
      uni.$emit('image-cropping-success', { name: 'cropping.png', path })
      uni.navigateBack({
        delta: 1,
      })
    },
  },
}
</script>

<style>
.back-icon {
  position: fixed;
  top: 40rpx;
  left: 40rpx;
  color: #fff;
  font-size: 32rpx;
  z-index: 9999;
}
</style>
