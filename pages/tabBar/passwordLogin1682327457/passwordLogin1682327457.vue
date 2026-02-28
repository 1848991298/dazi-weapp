<template>
  <page-body>
    <view class="page">
      <view
        class="flex flex-wrap align-center justify-center benben-position-layout flex passwordLogin1682327457_flex_0_ijjj"
        :style="{height:(88+StatusBarRpx)+'rpx',paddingTop:StatusBarRpx+'rpx', }">
        <text class='passwordLogin1682327457_fd0_0_ijjj'></text>

      </view>
      <view :style="{height: (88+StatusBarRpx)+'rpx'}"></view>
      <!---logoflex布局开始-->
      <view
        class="flex flex-direction flex-wrap align-center justify-center benben-flex-layout passwordLogin1682327457_flex_1_ijjj">
        <image class='passwordLogin1682327457_fd1_0_ijjj' mode="aspectFit" :src='STATIC_URL+"325.png"'></image>
        <text class='passwordLogin1682327457_fd1_1_ijjj'>{{$t('GF陪玩')}}</text>
      </view>

      <!---logoflex布局结束-->
      <!---flex布局flex布局开始-->
      <view class="flex flex-direction flex-wrap align-stretch benben-flex-layout passwordLogin1682327457_flex_2_ijjj">
        <!--     <view   class='flex flex-wrap align-center justify-center passwordLogin1682327457_fd2_0_ijjj'   @tap.stop="handleJumpDiy" data-type="navigateTo" :data-url="`/pages/dlzc/verificationCodeLogin/verificationCodeLogin`"   >
        <text class='passwordLogin1682327457_fd2_0_c0_ijjj'  >{{$t('手机号登录')}}</text>
</view>
 -->
        <view class='flex flex-wrap align-center justify-center passwordLogin1682327457_fd2_1_ijjj'
          @tap.stop="LoginFunc()">
          <text class='passwordLogin1682327457_fd2_0_c0_ijjj'>{{$t('微信一键登录')}}</text>
        </view>
      </view>

      <!---flex布局flex布局结束-->
      <view
        class="flex flex-wrap align-center justify-center benben-position-layout flex passwordLogin1682327457_flex_3_ijjj">
        <benben-flex-switch-new class-text='flex flex passwordLogin1682327457_fd3_0_ijjj' v-model="is_tick"
          :disabled='false'>
          <template v-slot:checked>

            <view class='flex flex position-relative align-center'>
              <image class='passwordLogin1682327457_checkfd3_0_c0_c0_ijjj' mode="aspectFit" :src='STATIC_URL+"326.png"'>
              </image>
            </view>

          </template>
          <template v-slot:unchecked>

            <view class='flex flex position-relative justify-end align-center'>
              <image class='passwordLogin1682327457_noCheckfd3_0_c1_c0_ijjj' mode="aspectFit"
                :src='STATIC_URL+"66.png"'></image>
            </view>

          </template>
        </benben-flex-switch-new>
        <text class='passwordLogin1682327457_fd3_1_ijjj'>{{$t('已阅读并同意')}}</text>
        <text class='passwordLogin1682327457_fd3_2_ijjj' @tap.stop="handleJumpDiy" data-type="navigateTo"
          :data-url="`/pages/dlzc/agreements/agreements?type=1`">{{$t('《用户注册协议》')}}</text>
        <text class='passwordLogin1682327457_fd3_1_ijjj'>{{$t('与')}}</text>
        <text class='passwordLogin1682327457_fd3_2_ijjj' @tap.stop="handleJumpDiy" data-type="navigateTo"
          :data-url="`/pages/dlzc/agreements/agreements?type=2`">{{$t('《隐私协议》')}}</text>

      </view>
      <view :style="{height: '88rpx'}"></view>


    </view>
  </page-body>
</template>
<script>
  import {
    validate
  } from '@/common/utils/validate.js'

  export default {
    components: {},


    data() {
      return {
        "is_tick": false
      };
    },
    computed: {

    },
    watch: {},
    onLoad(options) {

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


      //登录
      LoginFunc() {
        if (this.is_tick === false) {
          this.$message.info(this.$t('请勾选同意用户与协议'));
          return false;
        }
      }
    }
  };
</script>
<style lang="scss" scoped>
  .page {
    width: 100vw;
    overflow-x: hidden;
    min-height: calc(100vh - var(--benben-window-bottom, 0px));
    background: url(image-path('165.png')) no-repeat;
    background-size: 100% auto;

    .passwordLogin1682327457_flex_3_ijjj {
      width: 750rpx;
      height: 88rpx;
      overflow: hidden;
      z-index: 10;
      bottom: calc(120rpx + var(--benben-window-bottom, 0px));
      background: #fff;
      background-size: 100% auto !important;

      .passwordLogin1682327457_checkfd3_0_c0_c0_ijjj {
        width: 32rpx;
        height: 32rpx;
        border-radius: 12rpx 12rpx 12rpx 12rpx;
        margin: 6rpx 0rpx 0rpx 0rpx;
      }

      .passwordLogin1682327457_noCheckfd3_0_c1_c0_ijjj {
        border-radius: 12rpx 12rpx 12rpx 12rpx;
        width: 32rpx;
        height: 32rpx;
        margin: 6rpx 0rpx 0rpx 0rpx;
      }
    }

    .passwordLogin1682327457_fd3_1_ijjj {
      font-size: 24rpx;
      font-weight: 400;
      color: rgba(153, 153, 153, 1);
    }

    .passwordLogin1682327457_fd3_2_ijjj {
      font-size: 24rpx;
      font-weight: 400;
      color: rgba(24, 24, 24, 1);
    }

    .passwordLogin1682327457_flex_2_ijjj {
      padding: 0rpx 40rpx 0rpx 40rpx;

      .passwordLogin1682327457_fd2_0_ijjj {
        border-radius: 44rpx 44rpx 44rpx 44rpx;
        background: #8262F6;
        width: 638rpx;
        height: 88rpx;
        margin: 0rpx 16rpx 56rpx 16rpx;
        color: #FFFFFF;
        font-size: 32rpx;
        font-weight: 500;
      }

      .passwordLogin1682327457_fd2_1_ijjj {
        border-radius: 48rpx 48rpx 48rpx 48rpx;
        background: #1B8BFA;
        width: 638rpx;
        height: 88rpx;
        margin: 0rpx 16rpx 0rpx 16rpx;
        color: #FFFFFF;
        font-size: 32rpx;
        font-weight: 500;
      }
    }

    .passwordLogin1682327457_fd2_0_c0_ijjj {
      color: #FFFFFF;
      font-size: 32rpx;
      font-weight: 500;
      line-height: 45rpx;
    }

    .passwordLogin1682327457_flex_1_ijjj {
      padding: 172rpx 0rpx 128rpx 0rpx;

      .passwordLogin1682327457_fd1_0_ijjj {
        width: 180rpx;
        height: 180rpx;
        border-radius: 48rpx 48rpx 48rpx 48rpx;
        margin: 0rpx 0rpx 32rpx 0rpx;
      }

      .passwordLogin1682327457_fd1_1_ijjj {
        color: #333333;
        font-size: 32rpx;
        font-weight: 700;
      }
    }

    .passwordLogin1682327457_flex_0_ijjj {
      width: 750rpx;
      height: 88rpx;
      overflow: hidden;
      z-index: 10;
      top: 0rpx;
      background: transparent;
      background-size: 100% auto !important;

      .passwordLogin1682327457_fd0_0_ijjj {
        font-size: 36rpx;
        font-weight: 500;
        color: #333333;
        line-height: 50rpx;
      }
    }
  }

  ::v-deep .passwordLogin1682327457_fd3_0_ijjj {
    margin: 0rpx 16rpx 0rpx 0rpx;
  }
</style>
