<template>
  <view @click.stop="previewVideo">
    <slot v-bind:src="src" v-bind:poster="poster"></slot>
  </view>
</template>
<script>
import UploadImage from '@/common/utils/upload-image.js'
import { syncUniApi } from '@/common/utils/utils.js'
export default {
  name: 'benben-video-upload',
  props: {
    poster: {
      type: String,
      default: '',
    },
    src: {
      type: String,
      default: '',
    },
    videoId: {
      type: String,
      default: '',
    },
    imgFrom: {
      type: String,
      default: 'all',
    },
  },
  data: () => ({
    uploading: false,
  }),
  computed: {},
  watch: {},
  methods: {
    delVideo() {
      this.$emit('update:video-id', '')
      this.$emit('update:src', '')
      this.$emit('update:poster', '')
      this.videoUrl = ''
    },
    previewVideo() {
      if (!this.src) return this.chooseVideo()
      let that = this
      uni.showActionSheet({
        itemList: [that.$t('重新上传'), that.$t('查看视频')],
        success: (res) => {
          if (res.tapIndex == 0) {
            return that.chooseVideo()
          } else if (res.tapIndex == 1) {
            that.mixinToPlayVideo(that.src)
          }
        },
        fail: function (res) {
          console.log(res.errMsg)
        },
      })
    },
    async chooseVideo() {
      let self = this
      let sArr = ['album', 'camera']
      if (this.imgFrom == 'all') sArr = ['album', 'camera']
      if (this.imgFrom == 'camera') sArr = ['camera']
      if (this.imgFrom == 'album') sArr = ['album']

      let res = await syncUniApi('chooseVideo', {
        count: 1, // 默认1
        maxDuration: 60,
        compressed: false,
        sourceType: sArr, // album 从相册选视频，camera 使用相机拍摄，默认为：['album', 'camera']
      })
      let fileInfo = [{ name: res.name, size: res.size, path: res.tempFilePath }]
      self.uploading = true
      // 开始上传
      new UploadImage(fileInfo, {
        complete: function (res) {
          self.uploading = false
          self.$emit('update:video-id', res[0].id)
          self.$emit('update:src', res[0].path)
          self.$emit('update:poster', res[0].thumb)
        },
      })
    },
  },
  created() {},
  watch: {},
  // 组件周期函数--监听组件挂载完毕
  mounted() {},
  // 组件周期函数--监听组件数据更新之前
  beforeUpdate() {},
  // 组件周期函数--监听组件数据更新之后
  updated() {},
  // 组件周期函数--监听组件激活(显示)
  activated() {},
  // 组件周期函数--监听组件停用(隐藏)
  deactivated() {},
  // 组件周期函数--监听组件销毁之前
  beforeDestroy() {},
}
</script>

<style></style>
