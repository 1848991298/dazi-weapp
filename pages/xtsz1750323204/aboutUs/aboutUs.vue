<template>
  <page-body>
    <view class="page">
      <!-- #ifndef H5 -->
      <view class="flex benben-position-layout flex flex-wrap align-center aboutUs_flex_0_hhff"
        :style="{height:(88+StatusBarRpx)+'rpx',paddingTop:StatusBarRpx+'rpx', }">
        <view class='flex flex-wrap align-center justify-between flex-sub aboutUs_fd0_0_hhff'>
          <view class='flex flex-wrap align-center aboutUs_fd0_0_c0_hhff'>
            <text class='fu-iconfont2  aboutUs_fd0_0_c0_c0_hhff' @tap.stop="handleJumpDiy" data-type="back"
              :data-url="`1`">&#xE794;</text>
          </view>
          <view class='flex flex-wrap align-stretch justify-center'>
            <text class='aboutUs_fd0_0_c1_c0_hhff'>{{$t('关于我们')}}</text>
          </view>
          <view class='flex flex-wrap align-center justify-end aboutUs_fd0_0_c0_hhff'>
          </view>
        </view>

      </view>
      <view :style="{height: (88+StatusBarRpx)+'rpx'}"></view>
      <!-- #endif -->

      <!---版本flex布局开始-->
      <view class="flex flex-direction align-center">
        <image class='aboutUs_fd1_0_hhff' mode="aspectFit" src='@/static/logo.png'></image>
        <!-- <view class='flex flex-wrap align-center aboutUs_fd1_1_hhff'>
          <text class='aboutUs_fd1_1_c0_hhff'>{{$t('当前版本')}}</text>
          <text class='aboutUs_fd1_1_c0_hhff'>{{$t('当前版本1.0')}}</text>
        </view> -->
        <view class='flex flex-wrap align-center justify-between aboutUs_fd1_2_hhff' @tap.stop="handleJumpDiy"
          data-type="navigateTo" :data-url="`/pages/xtsz1750323204/agreements/agreements`">
          <text>{{$t('证照信息')}}</text>
          <image class='aboutUs_fd1_2_c1_hhff' mode="aspectFit" :src='STATIC_URL+"100.png"'></image>
        </view>
        <text class='aboutUs_fd1_3_hhff'>{{$t('copyright©2025文顺')}}</text>
      </view>

      <!---版本flex布局结束-->


    </view>
  </page-body>
</template>
<script>
  export default {
    components: {},


    data() {
      return {
        "systemsInfo": "约饭网络科技公司  沪ICP备15226020号-8 \n Copyright ©2024 约饭小程序 \n All rights reserved."
      };
    },
    computed: {
      appVersion() {
        // 获取版本号
        return this.$store.state.appVersion
      }
    },
    watch: {},
    onLoad(options) {
      this.getBaseFunc()
    },
    onUnload() {

    },
    onReady() {

    },
    onShow() {
      this.$store.dispatch('getAppVersion') // 更新版本号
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
      //获取底部文字
      getBaseFunc() {
        this.isShowLoading = true;
        this.$api.post(global.apiUrls.post64534cbb2c352, {
          code: 'web_site_copyright'
        }).then(res => {
          this.isShowLoading = false;
          if (res.data.code == 1) {
            this.systemsInfo = res.data.data;
          }
        }).catch(err => {
          this.isShowLoading = false;
        });
      }
    }
  };
</script>
<style lang="scss" scoped>
  .page {
    width: 100vw;
    overflow-x: hidden;
    min-height: calc(100vh - var(--benben-window-bottom, 0px));
    background: rgba(255, 255, 255, 1);
    background-size: 100% auto;

    .aboutUs_fd1_0_hhff {
      width: 180rpx;
      height: 180rpx;
      border-radius: 36rpx 36rpx 36rpx 36rpx;
      margin: 90rpx 0rpx 32rpx 0rpx;
    }

    .aboutUs_fd1_1_hhff {
      margin: 32rpx 0rpx 0rpx 0rpx;
    }

    .aboutUs_fd1_1_c0_hhff {
      font-weight: 400;
      color: var(--benbenFontColor0);
      font-size: 28rpx;
      margin: 0rpx 0rpx 0rpx 0rpx;
    }

    .aboutUs_fd1_2_hhff {
      width: 680rpx;
      height: 100rpx;

      .aboutUs_fd1_2_c1_hhff {
        width: 32rpx;
        height: 32rpx;
        border-radius: 0rpx 0rpx 0rpx 0rpx;
      }
    }

    .aboutUs_fd1_3_hhff {
      color: var(--benbenFontColor1);
      font-size: 28rpx;
      font-weight: 400;
      line-height: 45rpx;
      position: fixed;
      bottom: calc(150rpx + var(--benben-window-bottom, 0px));
    }

    .aboutUs_flex_0_hhff {
      width: 750rpx;
      height: 88rpx;
      overflow: hidden;
      z-index: 10;
      top: 0rpx;
      background: #fff;
      background-size: 100% auto !important;

      .aboutUs_fd0_0_hhff {
        padding: 0rpx 32rpx 0rpx 32rpx;

        .aboutUs_fd0_0_c1_c0_hhff {
          font-size: 36rpx;
          font-weight: 700;
          color: #333333;
          line-height: 50rpx;
        }
      }
    }

    .aboutUs_fd0_0_c0_hhff {
      width: 120rpx;

      .aboutUs_fd0_0_c0_c0_hhff {
        font-size: 36rpx;
        color: #333;
      }
    }
  }
</style>
