<template>
  <page-body>
    <view class="page">
      <!-- #ifndef H5 -->
      <view class="flex benben-position-layout flex flex-wrap align-center picture_flex_0_ijjj"
        :style="{height:(88+StatusBarRpx)+'rpx',paddingTop:StatusBarRpx+'rpx', }">
        <view class='flex flex-wrap align-center justify-between flex-sub picture_fd0_0_ijjj'>
          <view class='flex flex-wrap align-center picture_fd0_0_c0_ijjj' @tap.stop="handleJumpDiy" data-type="back"
            data-url="1">
            <text class='fu-iconfont2  picture_fd0_0_c0_c0_ijjj'>&#xE794;</text>
          </view>
          <view class='flex flex-wrap align-stretch justify-center'>
            <text class='picture_fd0_0_c1_c0_ijjj'>{{$t('他的相册')}}</text>
          </view>
          <view class='flex flex-wrap align-center justify-end picture_fd0_0_c0_ijjj'>
          </view>
        </view>

      </view>
      <view :style="{height: (88+StatusBarRpx)+'rpx'}"></view>
      <!-- #endif -->

      <!---flex布局flex布局开始-->
      <view class="flex flex-direction flex-wrap align-stretch benben-flex-layout picture_flex_1_ijjj">
        <view class='flex flex-wrap align-center'>
          <image class='picture_fd1_0_c0_ijjj' mode="aspectFill" :src='item' v-for="(item,index) in imgList"
            @tap.stop="multiImagePreview(item,imgList,'')"></image>
        </view>
      </view>

      <!---flex布局flex布局结束-->


    </view>
  </page-body>
</template>
<script>
  export default {
    components: {},


    data() {
      return {
        "imgList": ""
      };
    },
    computed: {

    },
    watch: {},
    onLoad(options) {
      let {
        imgList
      } = options
      if (imgList !== undefined) this.imgList = JSON.parse(imgList)
    },
    onUnload() {

    },
    onReady() {

    },
    onShow() {

    },
    onHide() {


    },
    onResize() {

    },
    onPullDownRefresh() {

    },
    onReachBottom(e) {

    },
    onPageScroll(e) {

    },
    methods: {



    }
  };
</script>
<style lang="scss" scoped>
  .page {
    width: 100vw;
    overflow-x: hidden;
    min-height: calc(100vh - var(--benben-window-bottom, 0px));
    background: #FAFAFA;
    background-size: 100% auto;

    .picture_flex_1_ijjj {
      padding: 24rpx 29rpx 0rpx 29rpx;

      .picture_fd1_0_c0_ijjj {
        width: 215rpx;
        height: 270rpx;
        border-radius: 12rpx;
        margin: 0rpx 23rpx 24rpx 0rpx;
      }
    }

    .picture_flex_0_ijjj {
      width: 750rpx;
      height: 88rpx;
      overflow: hidden;
      z-index: 10;
      top: 0rpx;
      background: #fff;
      background-size: 100% auto !important;

      .picture_fd0_0_ijjj {
        padding: 0rpx 32rpx 0rpx 32rpx;

        .picture_fd0_0_c1_c0_ijjj {
          font-size: 36rpx;
          font-weight: 700;
          color: #333333;
          line-height: 50rpx;
        }
      }
    }

    .picture_fd0_0_c0_ijjj {
      width: 120rpx;

      .picture_fd0_0_c0_c0_ijjj {
        font-size: 36rpx;
        color: #333;
      }
    }
  }
</style>
