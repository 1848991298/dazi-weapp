<template>
  <page-body>
    <view class="page">
      <!-- #ifndef H5 -->
      <view class="flex benben-position-layout flex flex-wrap align-center platformCustomerService_flex_0_ijjj"
        :style="{height:(88+StatusBarRpx)+'rpx',paddingTop:StatusBarRpx+'rpx', }">
        <view class='flex flex-wrap align-center justify-between flex-sub platformCustomerService_fd0_0_ijjj'>
          <view class='flex flex-wrap align-center platformCustomerService_fd0_0_c0_ijjj' @tap.stop="handleJumpDiy"
            data-type="back" data-url="1">
            <text class='fu-iconfont2  platformCustomerService_fd0_0_c0_c0_ijjj'>&#xE794;</text>
          </view>
          <view class='flex flex-wrap align-stretch justify-center'>
            <text class='platformCustomerService_fd0_0_c1_c0_ijjj'>{{$t('平台客服')}}</text>
          </view>
          <view class='flex flex-wrap align-center justify-end platformCustomerService_fd0_0_c0_ijjj'>
          </view>
        </view>

      </view>
      <view :style="{height: (88+StatusBarRpx)+'rpx'}"></view>
      <!-- #endif -->

      <!---flex布局flex布局开始-->
      <view class="flex flex-direction flex-wrap align-stretch benben-flex-layout platformCustomerService_flex_1_ijjj">
        <view class='flex flex-direction flex-wrap align-center justify-center platformCustomerService_fd1_0_ijjj'>
          <image class='platformCustomerService_fd1_0_c0_ijjj' mode="aspectFill" :src='wechat_code'></image>
          <text class='platformCustomerService_fd1_0_c1_ijjj'>{{$t('长按下载添加客服微信')}}</text>
        </view>
        <view class='flex flex-wrap align-center justify-between platformCustomerService_fd1_1_ijjj'>
          <view class='flex flex-wrap align-start flex-sub'>
            <image class='platformCustomerService_fd1_1_c0_c0_ijjj' mode="aspectFill" :src='STATIC_URL+"386.png"'>
            </image>
            <view class='flex flex-direction flex-wrap align-stretch flex-sub'>
              <text class='platformCustomerService_fd1_1_c0_c1_c0_ijjj'>{{$t('客服电话')}}</text>
              <text class='platformCustomerService_fd1_1_c0_c1_c1_ijjj'>{{tel}}</text>
              <text class='platformCustomerService_fd1_1_c0_c1_c2_ijjj'>{{$t('工作时间9:00-18:00')}}</text>
            </view>
          </view>
          <button class='platformCustomerService_fd1_1_c1_ijjj' @tap.stop="copyText(tel)">{{$t('复制')}}</button>
        </view>
        <view class='flex flex-wrap align-center justify-between platformCustomerService_fd1_2_ijjj'>
          <view class='flex flex-wrap align-center flex-sub'>
            <image class='platformCustomerService_fd1_1_c0_c0_ijjj' mode="aspectFill" :src='STATIC_URL+"294.png"'>
            </image>
            <view class='flex flex-direction flex-wrap align-stretch flex-sub'>
              <text class='platformCustomerService_fd1_1_c0_c1_c0_ijjj'>{{$t('微信客服')}}</text>
              <text class='platformCustomerService_fd1_0_c1_ijjj'>{{wechat}}</text>
            </view>
          </view>
          <button class='platformCustomerService_fd1_1_c1_ijjj' @tap.stop="copyText(wechat)">{{$t('复制')}}</button>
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
        wechat_code: '',
        tel: '',
        wechat: '',
      };
    },
    computed: {
      /**
       * @returns
       * Android       安卓
       * IOS       苹果
       * Web       H5 或 pc
       * Wechat       微信小程序
       * Alipay       支付宝小程序
       * Baidu       百度小程序
       * ByteBounce       抖音小程序
       * 360       360小程序
       * FastApp       快应用
       */
      appSystemIdentification() {
        return this.$store.state.appSystemIdentification
      }
    },
    watch: {},
    onLoad(options) {
      this.getju4534cbb2c352Func()
      this.getTel()
      this.getService()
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
      //系统配置-获取系统配置参数
      async getju4534cbb2c352Func() {
        //请求方法
        //数据验证


        let databaoxianMoney = await this.$api.get(global.apiUrls.post64534cbb2c352, {
          code: 'wechat_code'
        });

        if (databaoxianMoney.data.code != 1) {
          this.$message.info(databaoxianMoney.data.msg);
          return
        }
        let infobaoxianMoney = databaoxianMoney.data;

        this.wechat_code = infobaoxianMoney.data
      },
      //系统配置-获取系统配置参数
      async getTel() {
        //请求方法
        //数据验证


        let databaoxianMoney = await this.$api.get(global.apiUrls.post64534cbb2c352, {
          code: 'tel'
        });

        if (databaoxianMoney.data.code != 1) {
          this.$message.info(databaoxianMoney.data.msg);
          return
        }
        let infobaoxianMoney = databaoxianMoney.data;

        this.tel = infobaoxianMoney.data
      },
      //系统配置-获取系统配置参数
      async getService() {
        //请求方法
        //数据验证


        let databaoxianMoney = await this.$api.get(global.apiUrls.post64534cbb2c352, {
          code: 'wechat'
        });

        if (databaoxianMoney.data.code != 1) {
          this.$message.info(databaoxianMoney.data.msg);
          return
        }
        let infobaoxianMoney = databaoxianMoney.data;

        this.wechat = infobaoxianMoney.data
      },


    }
  };
</script>
<style lang="scss" scoped>
  .page {
    width: 100vw;
    overflow-x: hidden;
    min-height: calc(100vh - var(--benben-window-bottom, 0px));
    background: #E7EFFC;
    background-size: 100% auto;

    .platformCustomerService_flex_1_ijjj {
      padding: 48rpx 32rpx 0rpx 32rpx;

      .platformCustomerService_fd1_0_ijjj {
        background: #FFFFFF;
        background-size: 100% auto;
        border-radius: 16rpx;
        padding: 88rpx 0rpx 88rpx 0rpx;
        margin: 0rpx 0rpx 32rpx 0rpx;

        .platformCustomerService_fd1_0_c0_ijjj {
          width: 380rpx;
          height: 380rpx;
          border-radius: 0rpx;
          margin: 0rpx 0rpx 32rpx 0rpx;
        }
      }

      .platformCustomerService_fd1_1_ijjj {
        background: url(image-path('385.png')) no-repeat;
        background-size: 100% auto;
        padding: 32rpx;
        margin: 0rpx 0rpx 32rpx 0rpx;

        .platformCustomerService_fd1_1_c0_c1_c1_ijjj {
          color: #333333;
          font-size: 32rpx;
          font-weight: 700;
          margin: 0rpx 0rpx 16rpx 0rpx;
        }

        .platformCustomerService_fd1_1_c0_c1_c2_ijjj {
          color: #1B8BFA;
          font-size: 24rpx;
          font-weight: 500;
        }
      }

      .platformCustomerService_fd1_2_ijjj {
        background: url(image-path('385.png')) no-repeat;
        background-size: 100% auto;
        padding: 32rpx;
      }
    }

    .platformCustomerService_fd1_0_c1_ijjj {
      color: #333333;
      font-size: 32rpx;
      font-weight: 700;
    }

    .platformCustomerService_fd1_1_c0_c0_ijjj {
      width: 80rpx;
      height: 80rpx;
      border-radius: 0rpx;
      margin: 0rpx 24rpx 0rpx 0rpx;
    }

    .platformCustomerService_fd1_1_c0_c1_c0_ijjj {
      color: #666666;
      font-size: 28rpx;
      font-weight: 500;
      margin: 0rpx 0rpx 16rpx 0rpx;
    }

    .platformCustomerService_fd1_1_c1_ijjj {
      border-radius: 44rpx 44rpx 44rpx 44rpx;
      width: 128rpx;
      line-height: 60rpx;
      font-size: 24rpx;
      background: #1B8BFA;
      color: #FFFFFF;
      height: 56rpx;
      font-weight: 500;
    }

    .platformCustomerService_flex_0_ijjj {
      width: 750rpx;
      height: 88rpx;
      overflow: hidden;
      z-index: 10;
      top: 0rpx;
      background: #fff;
      background-size: 100% auto !important;

      .platformCustomerService_fd0_0_ijjj {
        padding: 0rpx 32rpx 0rpx 32rpx;

        .platformCustomerService_fd0_0_c1_c0_ijjj {
          font-size: 36rpx;
          font-weight: 700;
          color: #333333;
          line-height: 50rpx;
        }
      }
    }

    .platformCustomerService_fd0_0_c0_ijjj {
      width: 120rpx;

      .platformCustomerService_fd0_0_c0_c0_ijjj {
        font-size: 36rpx;
        color: #333;
      }
    }
  }
</style>
