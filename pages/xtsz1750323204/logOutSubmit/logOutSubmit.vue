<template>
  <page-body>
    <view class="page">
      <!-- #ifndef H5 -->
      <view
        class="flex flex-direction flex-wrap align-stretch justify-center benben-position-layout flex logOutSubmit_flex_0_ijjj"
        :style="{height:(88+StatusBarRpx)+'rpx',paddingTop:StatusBarRpx+'rpx', }">
        <view class='flex flex-wrap align-stretch justify-between logOutSubmit_fd0_0_ijjj'>
          <view class='flex flex-wrap align-center logOutSubmit_fd0_0_c0_ijjj' @tap.stop="handleJumpDiy"
            data-type="back" data-url="1">
            <text class='fu-iconfont2  logOutSubmit_fd0_0_c0_c0_ijjj'>&#xe794;</text>
          </view>
          <view class='flex flex-wrap align-center'>
            <text class='logOutSubmit_fd0_0_c1_c0_ijjj'>{{$t('注销账号')}}</text>
          </view>
          <view class='flex align-center justify-end logOutSubmit_fd0_0_c2_ijjj'>
          </view>
        </view>

      </view>
      <view :style="{height: (88+StatusBarRpx)+'rpx'}"></view>
      <!-- #endif -->

      <!---账号提交成功flex布局开始-->
      <view class="flex flex-direction align-stretch benben-flex-layout logOutSubmit_flex_1_ijjj">
        <view class='flex flex-direction align-center' v-if=" type=='1'">
          <image class='logOutSubmit_fd1_0_c0_ijjj' mode="aspectFit" :src='STATIC_URL+"282.png"'></image>
          <text class='logOutSubmit_fd1_0_c1_ijjj'>{{$t('注销申请提交成功！')}}</text>
          <text class='logOutSubmit_fd1_0_c2_ijjj'>{{$t('我们工作人员将会对您的账号进行审核，审核通过后，账号将会被注销，请知悉')}}</text>
          <button class='logOutSubmit_fd1_0_c3_ijjj' @tap.stop="handleJumpDiy" data-type="switchTab"
            :data-url="`/pages/tabBar/dazi/dazi`">{{$t('返回')}}</button>
        </view>
        <view class='flex flex-direction flex-wrap align-center' v-if=" type!='1' && dataDetails.status=='1'">
          <image class='logOutSubmit_fd1_0_c0_ijjj' mode="aspectFit" :src='STATIC_URL+"409.png"'></image>
          <text class='logOutSubmit_fd1_1_c1_ijjj'>{{$t('处理中')}}</text>
          <view class='flex flex-wrap align-center'>
            <text class='logOutSubmit_fd1_1_c2_c0_ijjj'>{{$t('注销理由：')}}</text>
            <text class='logOutSubmit_fd1_1_c2_c0_ijjj'>{{dataDetails.cancel_type_text}}</text>
          </view>
        </view>
        <view class='flex flex-direction flex-wrap align-center' v-if=" type!='1' && dataDetails.status=='3'">
          <image class='logOutSubmit_fd1_0_c0_ijjj' mode="aspectFit" :src='STATIC_URL+"410.png"'></image>
          <text class='logOutSubmit_fd1_0_c1_ijjj'>{{$t('注销驳回')}}</text>
          <button class='logOutSubmit_fd1_2_c2_ijjj' @tap.stop="handleJumpDiy" data-type="redirectTo"
            :data-url="`/pages/xtsz1750323204/CancelAccount/CancelAccount`">{{$t('重新申请')}}</button>
        </view>
      </view>

      <!---账号提交成功flex布局结束-->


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
        /** cancel_type_text【注销原因（选择）】
         *   cancel_reason【注销原因（手动填写）】
         *   status【状态1 待审核 2 已注销 3 被驳回】
         *   create_time【创建时间】
         *   cancel_type【注销原因选择】
         *   user_mobile【手机号】
         *   user_avatar【头像】
         *   user_nickname【用户昵称】
         *   aid【ID】 **/
        "dataDetails": {
          "aid": "",
          "user_nickname": "",
          "user_avatar": "",
          "user_mobile": "",
          "cancel_type": "",
          "create_time": "",
          "status": "",
          "cancel_reason": "",
          "cancel_type_text": ""
        },
        "type": "",
        "status": "1"
      };
    },
    computed: {

    },
    watch: {},
    onLoad(options) {
      let {
        type,
        status
      } = options
      if (type !== undefined) this.type = type
      if (status !== undefined) this.status = status
      this.getDetailFunc()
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


      //获取注销详情
      async getDetailFunc() {
        //请求方法
        //数据验证


        let datadataDetails = await this.$api.get(global.apiUrls.post637c4deb97aa9, {
          sort_type: 'desc'
        });

        if (datadataDetails.data.code != 1) {
          this.$message.info(datadataDetails.data.msg);
          return
        }
        let infodataDetails = datadataDetails.data;
        this.dataDetails = infodataDetails.data

        if (this.dataDetails.status == '2') {
          this.toLoginDiy();
        }
      },
      //退出登录
      logOutFunc() {
        this.$store.commit('logout')
        this.toLoginDiy();
      }
    }
  };
</script>
<style lang="scss" scoped>
  .page {
    width: 100vw;
    overflow-x: hidden;
    min-height: calc(100vh - var(--benben-window-bottom, 0px));
    background: var(--benbenbgColor1);
    background-size: 100% auto;

    .logOutSubmit_flex_1_ijjj {
      padding: 88rpx 95rpx 0rpx 95rpx;

      .logOutSubmit_fd1_0_c2_ijjj {
        line-height: 40rpx;
        font-size: 28rpx;
        font-weight: 400;
        color: var(--benbenFontColor1);
        text-align: center;
      }

      .logOutSubmit_fd1_0_c3_ijjj {
        border-radius: 44rpx;
        font-size: 32rpx;
        background: #9269FC;
        color: var(--benbenFontColor3);
        width: 686rpx;
        height: 88rpx;
        line-height: 88rpx;
        margin: 104rpx 0rpx 0rpx 0rpx;
      }

      .logOutSubmit_fd1_1_c1_ijjj {
        line-height: 105rpx;
        font-size: 32rpx;
        font-weight: 700;
        color: var(--benbenFontColor0);
      }

      .logOutSubmit_fd1_2_c2_ijjj {
        border-radius: 36rpx 36rpx 36rpx 36rpx;
        font-size: 28rpx;
        background: #9269FC;
        color: var(--benbenFontColor3);
        width: 320rpx;
        height: 72rpx;
        line-height: 72rpx;
        margin: 104rpx 0rpx 0rpx 0rpx;
      }
    }

    .logOutSubmit_fd1_0_c0_ijjj {
      width: 250rpx;
      height: 180rpx;
      margin: 0rpx 0rpx 10rpx 0rpx;
    }

    .logOutSubmit_fd1_0_c1_ijjj {
      font-size: 32rpx;
      font-weight: 700;
      color: var(--benbenFontColor0);
      margin: 32rpx 0rpx 24rpx 0rpx;
    }

    .logOutSubmit_fd1_1_c2_c0_ijjj {
      line-height: 40rpx;
      font-size: 28rpx;
      font-weight: 400;
      color: var(--benbenFontColor1);
    }

    .logOutSubmit_flex_0_ijjj {
      width: 750rpx;
      height: 88rpx;
      overflow: hidden;
      z-index: 10;
      top: 0rpx;
      background: var(--benbenbgColor1);
      background-size: 100% auto !important;
      border-bottom: 1px solid var(--benbenbdColor0);

      .logOutSubmit_fd0_0_ijjj {
        padding: 0rpx 32rpx 0rpx 32rpx;
        line-height: 88rpx;

        .logOutSubmit_fd0_0_c0_ijjj {
          width: 100rpx;

          .logOutSubmit_fd0_0_c0_c0_ijjj {
            font-size: 36rpx;
            font-weight: 400;
            color: var(--benbenFontColor0);
          }
        }

        .logOutSubmit_fd0_0_c1_c0_ijjj {
          font-size: 36rpx;
          font-weight: 500;
          color: var(--benbenFontColor0);
          line-height: 50rpx;
        }

        .logOutSubmit_fd0_0_c2_ijjj {
          padding: 0rpx 0rpx 0rpx 0rpx;
          width: 100rpx;
        }
      }
    }
  }
</style>
