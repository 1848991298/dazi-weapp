<template>
  <page-body>
    <view class="page">
      <view class="flex align-stretch benben-position-layout flex bindAccount_flex_0_ijjj"
        :style="{height:(88+StatusBarRpx)+'rpx',paddingTop:StatusBarRpx+'rpx', }">
        <view class='flex align-center justify-between flex-sub bindAccount_fd0_0_ijjj'>
          <view class='flex align-center bindAccount_fd0_0_c0_ijjj' @tap.stop="handleJumpDiy" data-type="back"
            data-url="1">
            <text class='fu-iconfont2  bindAccount_fd0_0_c0_c0_ijjj'>&#xE794;</text>
          </view>
          <view class='flex align-center'>
            <text class='bindAccount_fd0_0_c1_c0_ijjj'>{{$t('账号绑定')}}</text>
          </view>
          <view class='flex align-center bindAccount_fd0_0_c0_ijjj'>
          </view>
        </view>

      </view>
      <view :style="{height: (88+StatusBarRpx)+'rpx'}"></view>
      <!---绑定支付宝-微信flex布局开始-->
      <view class="flex flex-direction flex-wrap align-stretch benben-flex-layout bindAccount_flex_1_ijjj">
        <template v-for='(item,key0) in dataList'>
          <view class='flex flex-wrap align-center bindAccount_fd1_0_ijjj'
            @tap.stop="gobangdingFunc(item.is_bind,item.method_code)" :key='key0'>
            <image class='bindAccount_fd1_0_c0_ijjj' mode="aspectFit" :src='item.thumb'></image>
            <text class='bindAccount_fd1_0_c1_ijjj'>{{item.method_name}}</text>
            <text class='bindAccount_fd1_0_c2_ijjj' v-if="item.is_bind=='1'">{{$t('已绑定')}}</text><text
              class='bindAccount_fd1_0_c2_ijjj' v-if="item.is_bind!='1'">{{$t('未绑定')}}</text>
            <image class='bindAccount_fd1_0_c3_ijjj' mode="aspectFit" :src='STATIC_URL+"100.png"'></image>
          </view>
        </template>

      </view>

      <!---绑定支付宝-微信flex布局结束-->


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
        "dataList": []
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
      this.searchAccountFunc()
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


      //获取绑定状态
      async searchAccountFunc() {
        //请求方法
        //数据验证


        let datadataList = await this.$api.get(global.apiUrls.post62fc4f70a9d44, {
          scene: 'money'
        });

        if (datadataList.data.code != 1) {
          this.$message.info(datadataList.data.msg);
          return
        }
        let infodataList = datadataList.data;
        this.dataList = infodataList.data

      },
      //跳转绑定
      gobangdingFunc(is_bind, method_code) {
        if (method_code == 'wx') {
          this.$urouter.navigateTo(`/pages/qbgl/bindWechat/bindWechat?type=wx`);
        } else if (method_code == 'alipay') {
          this.$urouter.navigateTo(`/pages/qbgl/bindAlipay/bindAlipay`);
        } else {
          this.$urouter.navigateTo(`/pages/qbgl/bindBankCard/bindBankCard`);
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
    background: #F8F8F8;
    background-size: 100% auto;

    .bindAccount_flex_1_ijjj {
      background: #fff;
      background-size: 100% auto !important;
      padding: 0rpx 32rpx 0rpx 32rpx;

      .bindAccount_fd1_0_ijjj {
        padding: 36rpx 0rpx 36rpx 0rpx;
        border-bottom: 1px solid #eee;

        .bindAccount_fd1_0_c0_ijjj {
          width: 52rpx;
          height: 52rpx;
          border-radius: 0rpx 0rpx 0rpx 0rpx;
          margin: 0rpx 16rpx 0rpx 0rpx;
        }

        .bindAccount_fd1_0_c1_ijjj {
          font-size: 32rpx;
          font-weight: 400;
          color: #333;
        }

        .bindAccount_fd1_0_c3_ijjj {
          width: 12rpx;
          height: 22rpx;
          border-radius: 0rpx 0rpx 0rpx 0rpx;
          margin: 0rpx 0rpx 0rpx 24rpx;
        }
      }
    }

    .bindAccount_fd1_0_c2_ijjj {
      margin: 0rpx 0rpx 0rpx auto;
      color: var(--benbenFontColor4);
      font-size: 32rpx;
      font-weight: 500;
    }

    .bindAccount_flex_0_ijjj {
      width: 750rpx;
      height: 88rpx;
      overflow: hidden;
      z-index: 10;
      top: 0rpx;
      background: #fff;
      background-size: 100% auto !important;
      border-bottom: 1px solid #eee;

      .bindAccount_fd0_0_ijjj {
        padding: 0rpx 32rpx 0rpx 32rpx;
        line-height: 88rpx;

        .bindAccount_fd0_0_c1_c0_ijjj {
          font-size: 36rpx;
          font-weight: 500;
          color: #333;
        }
      }
    }

    .bindAccount_fd0_0_c0_ijjj {
      width: 180rpx;

      .bindAccount_fd0_0_c0_c0_ijjj {
        font-size: 32rpx;
        font-weight: 500;
        color: #333;
      }
    }
  }
</style>
