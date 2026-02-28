<template>
  <page-body>
    <view class="page">
      <!-- #ifndef H5 -->
      <view class="flex benben-position-layout flex flex-wrap align-center authenticationInfo_flex_0_ijjj"
        :style="{height:(88+StatusBarRpx)+'rpx',paddingTop:StatusBarRpx+'rpx', }">
        <view class='flex flex-wrap align-center justify-between flex-sub authenticationInfo_fd0_0_ijjj'>
          <view class='flex flex-wrap align-center authenticationInfo_fd0_0_c0_ijjj' @tap.stop="handleJumpDiy"
            data-type="back" data-url="1">
            <text class='fu-iconfont2  authenticationInfo_fd0_0_c0_c0_ijjj'>&#xE794;</text>
          </view>
          <view class='flex flex-wrap align-stretch justify-center'>
            <text class='authenticationInfo_fd0_0_c1_c0_ijjj'>{{$t('认证信息')}}</text>
          </view>
          <view class='flex flex-wrap align-center justify-end authenticationInfo_fd0_0_c0_ijjj'>
          </view>
        </view>

      </view>
      <view :style="{height: (88+StatusBarRpx)+'rpx'}"></view>
      <!-- #endif -->

      <!---flex布局flex布局开始-->
      <view class="flex flex-direction flex-wrap align-stretch benben-flex-layout">
        <view class='flex flex-wrap align-center justify-center authenticationInfo_fd1_0_ijjj'
          v-if="dataInfo.audit_status==3">
          <image class='authenticationInfo_fd1_0_c0_ijjj' mode="aspectFill" :src='STATIC_URL+"391.png"'></image>
          <text>{{$t('认证失败，')}}</text>
          <text class='authenticationInfo_fd1_0_c2_ijjj' @tap.stop="popupShow1765971925540=true">{{$t('查看原因')}}</text>
        </view>
        <view class='flex flex-wrap align-center justify-center authenticationInfo_fd1_1_ijjj'
          v-if="dataInfo.audit_status==1">
          <image class='authenticationInfo_fd1_0_c0_ijjj' mode="aspectFill" :src='STATIC_URL+"392.png"'></image>
          <text>{{$t('认证中')}}</text>
        </view>
        <view class='flex flex-wrap align-center justify-center authenticationInfo_fd1_2_ijjj'
          v-if="dataInfo.audit_status==2">
          <image class='authenticationInfo_fd1_0_c0_ijjj' mode="aspectFill" :src='STATIC_URL+"393.png"'></image>
          <text>{{$t('已认证成功')}}</text>
        </view>
        <view class='flex flex-direction flex-wrap align-stretch authenticationInfo_fd1_3_ijjj'>
          <view class='flex flex-wrap align-center authenticationInfo_fd1_3_c0_ijjj'>
            <text class='authenticationInfo_fd1_3_c0_c0_ijjj'>{{$t('姓名')}}</text>
            <text class='authenticationInfo_fd1_3_c0_c1_ijjj'>{{dataInfo.name}}</text>
          </view>
          <view class='flex flex-wrap align-center authenticationInfo_fd1_3_c0_ijjj'>
            <text class='authenticationInfo_fd1_3_c0_c0_ijjj'>{{$t('身份证')}}</text>
            <text class='authenticationInfo_fd1_3_c0_c1_ijjj'>{{dataInfo.card_no}}</text>
          </view>
          <view class='flex flex-wrap align-center authenticationInfo_fd1_3_c0_ijjj'>
            <text class='authenticationInfo_fd1_3_c0_c0_ijjj'>{{$t('年龄')}}</text>
            <text class='authenticationInfo_fd1_3_c0_c1_ijjj'>{{dataInfo.age}}</text>
          </view>
          <view class='flex flex-wrap align-center authenticationInfo_fd1_3_c0_ijjj'>
            <text class='authenticationInfo_fd1_3_c0_c0_ijjj'>{{$t('性别')}}</text>
            <text class='authenticationInfo_fd1_3_c0_c1_ijjj'>{{dataInfo.gender==2?'女':'男'}}</text>
          </view>
          <view class='flex flex-wrap align-center authenticationInfo_fd1_3_c0_ijjj'>
            <text class='authenticationInfo_fd1_3_c0_c0_ijjj'>{{$t('手机号')}}</text>
            <text class='authenticationInfo_fd1_3_c0_c1_ijjj'>{{dataInfo.mobile}}</text>
          </view>
        </view>
        <view class='flex flex-direction flex-wrap align-center authenticationInfo_fd1_3_c0_ijjj'>
          <view class='flex flex-wrap align-center authenticationInfo_fd1_4_c0_ijjj'>
            <text class='authenticationInfo_fd1_4_c0_c0_ijjj'>{{$t('身份证信息')}}</text>
          </view>
          <image class='authenticationInfo_fd1_4_c1_ijjj' mode="aspectFill" :src='dataInfo.card_people'></image>
          <image class='authenticationInfo_fd1_4_c2_ijjj' mode="aspectFill" :src='dataInfo.card_font'></image>
        </view>
        <view class="" style="width: 100%;height: 300rpx;" v-if="dataInfo.audit_status==3"></view>
        <button class='authenticationInfo_fd1_5_ijjj' v-if="dataInfo.audit_status==3" @tap.stop="handleJumpDiy"
          data-type="redirectTo" :data-url="`/pages/homePage/application/application`">{{$t('重新认证')}}</button>
      </view>

      <!---flex布局flex布局结束-->
      <benben-popup v-model="popupShow1765971925540" :mask="true" :mask-close-able="true" mode='center' :z-index='999'>
        <!---flex布局2flex布局开始-->
        <view class="flex benben-flex-layout flex-wrap align-center">
          <view class='flex flex-direction flex-wrap align-stretch authenticationInfo_fd2_0_ijjj'>

            <scroll-view class='authenticationInfo_fd2_0_c0_ijjj' :scroll-x='true' :scroll-y='true'
              :show-scrollbar='true' :enhanced="true">
              <view class='flex align-start justify-center benben-scroll flex'>
                <text class='authenticationInfo_fd2_0_c0_c0_ijjj'>{{dataInfo.refuse}}</text>
              </view>
            </scroll-view>

            <view class='flex flex-wrap align-center justify-center authenticationInfo_fd2_0_c1_ijjj'>
              <text class='authenticationInfo_fd2_0_c1_c0_ijjj'
                @tap.stop="popupShow1765971925540=false">{{$t('确定')}}</text>
            </view>
          </view>
        </view>

        <!---flex布局2flex布局结束-->

      </benben-popup>


    </view>
  </page-body>
</template>
<script>
  export default {
    components: {},


    data() {
      return {
        "popupShow1765971925540": false,
        dataInfo: {},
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
      this.getInfo()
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
      // 查询达人入驻信息
      getInfo() {
        this.$api
          .post(global.apiUrls.post6852354ca9abf)
          .then(res => {
            if (res.data.code == 1) {
              this.dataInfo = res.data.data;
            }
          });
      },


    }
  };
</script>
<style lang="scss" scoped>
  .page {
    width: 100vw;
    overflow-x: hidden;
    min-height: calc(100vh - var(--benben-window-bottom, 0px));
    background: #FFFFFF;
    background-size: 100% auto;

    .authenticationInfo_fd2_0_ijjj {
      border-radius: 24rpx 24rpx 24rpx 24rpx;
      background: #FFFFFF;
      width: 540rpx;
      height: 320rpx;

      .authenticationInfo_fd2_0_c0_ijjj {
        touch-action: none;
        width: 100%;
        height: 200rpx;
        padding: 0rpx 32rpx 0rpx 32rpx;

        .authenticationInfo_fd2_0_c0_c0_ijjj {
          color: #333333;
          font-size: 32rpx;
          font-weight: 400;
          margin: 64rpx 0rpx 0rpx 0rpx;
        }
      }

      .authenticationInfo_fd2_0_c1_ijjj {
        padding: 32rpx 0rpx 32rpx 0rpx;

        .authenticationInfo_fd2_0_c1_c0_ijjj {
          color: #1B8BFA;
          font-size: 32rpx;
          font-weight: 700;
        }
      }
    }

    .authenticationInfo_fd1_0_ijjj {
      background: #FFF4F1;
      background-size: 100% auto;
      padding: 22rpx 0rpx 22rpx 0rpx;
      color: #F7633F;
      font-size: 28rpx;
      font-weight: 500;

      .authenticationInfo_fd1_0_c2_ijjj {
        text-decoration: underline;
      }
    }

    .authenticationInfo_fd1_0_c0_ijjj {
      width: 30rpx;
      height: 32rpx;
      border-radius: 0rpx;
      margin: 0rpx 16rpx 0rpx 0rpx;
    }

    .authenticationInfo_fd1_1_ijjj {
      background: #FFFBF1;
      background-size: 100% auto;
      padding: 22rpx 0rpx 22rpx 0rpx;
      color: rgba(222, 159, 16, 1);
      font-size: 28rpx;
      font-weight: 500;
    }

    .authenticationInfo_fd1_2_ijjj {
      background: #F1FBF3;
      background-size: 100% auto;
      padding: 22rpx 0rpx 22rpx 0rpx;
      color: rgba(61, 198, 82, 1);
      font-size: 28rpx;
      font-weight: 500;
    }

    .authenticationInfo_fd1_3_ijjj {
      border-bottom: 20px solid rgba(246, 247, 249, 1);
    }

    .authenticationInfo_fd1_3_c0_ijjj {
      padding: 32rpx;
    }

    .authenticationInfo_fd1_3_c0_c0_ijjj {
      color: #999999;
      font-size: 32rpx;
      font-weight: 500;
      width: 200rpx;
    }

    .authenticationInfo_fd1_3_c0_c1_ijjj {
      color: #151515;
      font-size: 32rpx;
      font-weight: 500;
    }

    .authenticationInfo_fd1_4_c0_ijjj {
      margin: 0rpx 0rpx 40rpx 0rpx;
      width: 100%;

      .authenticationInfo_fd1_4_c0_c0_ijjj {
        color: #333333;
        font-size: 32rpx;
        font-weight: 500;
      }
    }

    .authenticationInfo_fd1_4_c1_ijjj {
      width: 516rpx;
      height: 400rpx;
      border-radius: 0rpx;
      margin: 0rpx 0rpx 48rpx 0rpx;
    }

    .authenticationInfo_fd1_4_c2_ijjj {
      width: 516rpx;
      height: 400rpx;
      border-radius: 0rpx;
    }

    .authenticationInfo_fd1_5_ijjj {
      border-radius: 44rpx 44rpx 44rpx 44rpx;
      width: 640rpx;
      line-height: 88rpx;
      font-size: 32rpx;
      background: #1B8BFA;
      color: #FFFFFF;
      height: 88rpx;
      font-weight: 400;
      position: fixed;
      left: 55rpx;
      bottom: calc(100rpx + var(--benben-window-bottom, 0px));
    }

    .authenticationInfo_flex_0_ijjj {
      width: 750rpx;
      height: 88rpx;
      overflow: hidden;
      z-index: 10;
      top: 0rpx;
      background: #fff;
      background-size: 100% auto !important;

      .authenticationInfo_fd0_0_ijjj {
        padding: 0rpx 32rpx 0rpx 32rpx;

        .authenticationInfo_fd0_0_c1_c0_ijjj {
          font-size: 36rpx;
          font-weight: 700;
          color: #333333;
          line-height: 50rpx;
        }
      }
    }

    .authenticationInfo_fd0_0_c0_ijjj {
      width: 120rpx;

      .authenticationInfo_fd0_0_c0_c0_ijjj {
        font-size: 36rpx;
        color: #333;
      }
    }
  }
</style>
