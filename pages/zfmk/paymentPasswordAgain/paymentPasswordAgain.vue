<template>
  <page-body>
    <view class="page">
      <view
        class="flex flex-direction flex-wrap align-stretch justify-center benben-position-layout flex paymentPasswordAgain_flex_0_ijjj"
        :style="{height:(88+StatusBarRpx)+'rpx',paddingTop:StatusBarRpx+'rpx', }">
        <view class='flex flex-wrap align-stretch justify-between paymentPasswordAgain_fd0_0_ijjj'>
          <view class='flex flex-wrap align-center paymentPasswordAgain_fd0_0_c0_ijjj' @tap.stop="handleJumpDiy"
            data-type="back" data-url="1">
            <text class='fu-iconfont2  paymentPasswordAgain_fd0_0_c0_c0_ijjj'>&#xe794;</text>
          </view>
          <view class='flex flex-wrap align-center'>
            <text class='paymentPasswordAgain_fd0_0_c1_c0_ijjj'>{{$t('确认支付密码')}}</text>
          </view>
          <view class='flex align-center justify-end paymentPasswordAgain_fd0_0_c2_ijjj'>
          </view>
        </view>

      </view>
      <view :style="{height: (88+StatusBarRpx)+'rpx'}"></view>
      <!---修改支付密码第一步flex布局开始-->
      <view class="flex flex-direction flex-wrap align-center benben-flex-layout">
        <text class='paymentPasswordAgain_fd1_0_ijjj'>{{$t('请再次输入支付密码')}}</text>
        <benben-digital-password :box-num='6' mode='password'
          class-text="flex flex align-center justify-center paymentPasswordAgain_fd1_1_ijjj" v-model="oldPayPwd"
          :init-open.sync="xianshi">
          <template #default="{ content, active, index }">
            <view :key="index" v-if="active"
              class="flex align-center justify-center active-digital-password paymentPasswordAgain_flex_password_active_fd1_1_ijjj">
              {{ content }}
            </view>
            <view :key="index" v-else
              class="flex align-center justify-center paymentPasswordAgain_flex_password_active_fd1_1_ijjj">
              {{ content }}
            </view>
          </template>
        </benben-digital-password>
        <button class='paymentPasswordAgain_fd1_2_ijjj' @tap.stop="checkCodeFunc()">{{$t('保存')}}</button>
      </view>

      <!---修改支付密码第一步flex布局结束-->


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
        "oldPayPwd": "",
        "xianshi": true,
        "pwd": "111111"
      };
    },
    computed: {

    },
    watch: {},
    onLoad(options) {
      let {
        pwd
      } = options
      if (pwd !== undefined) this.pwd = pwd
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


      //校验验证码
      async checkCodeFunc() {
        if (this.$util.antiShakeThrottle()) return
        if (!validate(this.oldPayPwd, 'require')) {
          this.$message.info(this.$t('请输入支付密码'));
          return false;
        }
        if (this.oldPayPwd !== this.pwd) {
          this.$message.info(this.$t('两次密码输入不一致'));
          return false;
        }
        //请求方法
        //数据验证


        let data5f69e0271835d = await this.$api.dbPost(global.apiUrls.post5f69e0271835d, {
          set_pay_password: this.oldPayPwd
        });
        if (!data5f69e0271835d) return
        if (data5f69e0271835d.data.code != 1) {
          this.$message.info(data5f69e0271835d.data.msg);
          return
        }
        let info5f69e0271835d = data5f69e0271835d.data;


        this.$urouter.navigateBack(2);
      }
    }
  };
</script>
<style lang="scss" scoped>
  .page {
    width: 100vw;
    overflow-x: hidden;
    min-height: calc(100vh - var(--benben-window-bottom, 0px));
    background: #fff;
    background-size: 100% auto;

    .paymentPasswordAgain_fd1_0_ijjj {
      font-size: 36rpx;
      font-weight: 700;
      color: #333333;
      margin: 208rpx 0rpx 20rpx 0rpx;
      line-height: 50rpx;
    }

    .paymentPasswordAgain_flex_password_active_fd1_1_ijjj {
      width: 100rpx;
      height: 100rpx;
      border: 1px solid #eee;
    }

    .paymentPasswordAgain_fd1_2_ijjj {
      border-radius: 44rpx 44rpx 44rpx 44rpx;
      font-size: 32rpx;
      background: #1B8BFA;
      color: var(--benbenFontColor3);
      width: 610rpx;
      height: 88rpx;
      line-height: 88rpx;
      margin: 88rpx 0rpx 0rpx 0rpx;
    }

    .paymentPasswordAgain_flex_0_ijjj {
      width: 750rpx;
      height: 88rpx;
      overflow: hidden;
      z-index: 10;
      top: 0rpx;
      background: #fff;
      background-size: 100% auto !important;

      .paymentPasswordAgain_fd0_0_ijjj {
        padding: 0rpx 32rpx 0rpx 32rpx;
        line-height: 88rpx;

        .paymentPasswordAgain_fd0_0_c0_ijjj {
          width: 100rpx;

          .paymentPasswordAgain_fd0_0_c0_c0_ijjj {
            font-size: 36rpx;
            font-weight: 400;
            color: #333;
          }
        }

        .paymentPasswordAgain_fd0_0_c1_c0_ijjj {
          color: #000000;
          font-size: 36rpx;
          font-weight: 600;
          line-height: 50rpx;
        }

        .paymentPasswordAgain_fd0_0_c2_ijjj {
          padding: 0rpx 0rpx 0rpx 0rpx;
          width: 100rpx;
        }
      }
    }
  }

  ::v-deep .paymentPasswordAgain_fd1_1_ijjj {
    width: 750rpx;
    height: 160rpx;
    margin: 24rpx 0rpx 24rpx 0rpx;
  }
</style>
