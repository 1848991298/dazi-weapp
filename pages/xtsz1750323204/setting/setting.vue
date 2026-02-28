<template>
  <page-body>
    <view class="page">
      <!-- #ifndef H5 -->
      <view class="flex benben-position-layout flex flex-wrap align-center setting_flex_0_ijjj"
        :style="{height:(88+StatusBarRpx)+'rpx',paddingTop:StatusBarRpx+'rpx', }">
        <view class='flex flex-wrap align-center justify-between flex-sub setting_fd0_0_ijjj'>
          <view class='flex flex-wrap align-center setting_fd0_0_c0_ijjj' @tap.stop="handleJumpDiy" data-type="back"
            data-url="1">
            <text class='fu-iconfont2  setting_fd0_0_c0_c0_ijjj'>&#xE794;</text>
          </view>
          <view class='flex flex-wrap align-stretch justify-center'>
            <text class='setting_fd0_0_c1_c0_ijjj'>{{$t('设置')}}</text>
          </view>
          <view class='flex flex-wrap align-center justify-end setting_fd0_0_c0_ijjj'>
          </view>
        </view>

      </view>
      <view :style="{height: (88+StatusBarRpx)+'rpx'}"></view>
      <!-- #endif -->

      <!---基本设置flex布局开始-->
      <view class="flex flex-direction flex-wrap align-stretch setting_flex_1_ijjj">
        <view class='flex flex-direction flex-wrap align-stretch'>
          <view class='flex flex-wrap align-center justify-between setting_fd1_0_c0_ijjj' @tap.stop="handleJumpDiy"
            data-type="navigateTo" :data-url="`/pages/dlzc/agreements/agreements?type=1`">
            <view class='flex flex-wrap align-center'>
              <image class='setting_fd1_0_c0_c0_c0_ijjj' mode="aspectFill" :src='STATIC_URL+"387.png"'></image>
              <text class='setting_fd1_0_c0_c0_c1_ijjj'>{{$t('用户协议')}}</text>
            </view>
            <text class='fu-iconfont2  setting_fd1_0_c0_c1_ijjj'>&#xE7F2;</text>
          </view>
          <view class='flex flex-wrap align-center justify-between setting_fd1_0_c0_ijjj' @tap.stop="handleJumpDiy"
            data-type="navigateTo" :data-url="`/pages/dlzc/agreements/agreements?type=2`">
            <view class='flex flex-wrap align-center'>
              <image class='setting_fd1_0_c0_c0_c0_ijjj' mode="aspectFill" :src='STATIC_URL+"388.png"'></image>
              <text class='setting_fd1_0_c0_c0_c1_ijjj'>{{$t('隐私政策')}}</text>
            </view>
            <text class='fu-iconfont2  setting_fd1_0_c0_c1_ijjj'>&#xE7F2;</text>
          </view>
        </view>
        <view class='flex flex-wrap align-center setting_fd1_1_ijjj'>
        </view>
        <button class='setting_fd1_2_ijjj' @tap.stop="popupShow1747711054326=true">{{$t('退出登陆')}}</button>
      </view>

      <!---基本设置flex布局结束-->
      <benben-popup v-model="popupShow1747711054326" :mask="true" :mask-close-able="false" mode='center'>
        <!---退出登录flex布局开始-->
        <view class="flex flex-direction flex-wrap align-center setting_flex_2_ijjj">
          <text class='setting_fd2_0_ijjj'>{{$t('提示')}}</text>
          <text class='setting_fd2_1_ijjj'>{{$t('确定退出当前账号？')}}</text>
          <view class='flex flex-wrap align-center setting_fd2_2_ijjj'>
            <button class='setting_fd2_2_c0_ijjj' @tap.stop="popupShow1747711054326=false">{{$t('取消')}}</button>
            <button class='setting_fd2_2_c1_ijjj' @tap.stop="loginOutFunc()">{{$t('确定')}}</button>
          </view>
        </view>

        <!---退出登录flex布局结束-->

      </benben-popup>
      <benben-popup v-model="popupShow1747712249514" :mask="true" :mask-close-able="true" mode='center'>
        <!---清除缓存flex布局开始-->
        <view class="flex flex-direction flex-wrap align-center setting_flex_3_ijjj"
          @tap.stop="popupShow1650940432200=true">
          <text class='setting_fd3_0_ijjj'>{{$t('提醒')}}</text>
          <text class='setting_fd3_1_ijjj'>{{$t('确定清除本地缓存？')}}</text>
          <view class='flex align-center setting_fd3_2_ijjj'>
            <button class='setting_fd3_2_c0_ijjj' @tap.stop="popupShow1747712249514=false">{{$t('取消')}}</button>
            <button class='setting_fd3_2_c1_ijjj'>{{$t('确定')}}</button>
          </view>
        </view>

        <!---清除缓存flex布局结束-->

      </benben-popup>
      <app-update ref="update"></app-update>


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
        "popupShow1747712249514": false,
        "popupShow1747711054326": false,
        /** cancel_type_text【注销原因（选择）】
         *   cancel_reason【注销原因（手动填写）】
         *   status【状态1 待审核 2 已注销 3 被驳回】
         *   create_time【创建时间】
         *   cancel_type【注销原因选择】
         *   user_mobile【手机号】
         *   user_avatar【头像】
         *   user_nickname【用户昵称】
         *   aid【ID】 **/
        "dataList": {
          "aid": "",
          "user_nickname": "",
          "user_avatar": "",
          "user_mobile": "",
          "cancel_type": "",
          "create_time": "",
          "status": "",
          "cancel_reason": "",
          "cancel_type_text": ""
        }
      };
    },
    computed: {
      appRubbishCacheSize() { // 获取缓存大小
        return this.$store.state.appRubbishCacheSize
      },
      appVersion() {
        // 获取版本号
        return this.$store.state.appVersion
      }
    },
    watch: {},
    onLoad(options) {

    },
    onUnload() {

    },
    onReady() {

    },
    onShow() {
      this.$store.dispatch('getAppCache') // 更新缓存大小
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


      //获取注销状态1提交 3驳回
      async gozhuxiaoFunc() {
        //请求方法
        //数据验证


        let datadataList = await this.$api.get(global.apiUrls.post637c4deb97aa9, {
          sort_type: 'desc'
        });

        let infodataList = datadataList.data;
        if (infodataList.code == 1) {
          this.dataList = infodataList.data
        } else {}
      },
      //清除缓存
      clearCacheFunc() {
        this.$store.dispatch('appClearCache')
      },
      //检查更新
      updateAppFunc() {
        this.$util.debounce(
          () => {
            this.$refs.update.checkAppUpdate()
          },
          1000,
          true
        )
      },
      //退出登录
      loginOutFunc() {
        this.$store.commit('logout')
        this.popupShow1747711054326 = false;
        this.$util.navigateToLogin();
      }
    }
  };
</script>
<style lang="scss" scoped>
  .page {
    width: 100vw;
    overflow-x: hidden;
    min-height: calc(100vh - var(--benben-window-bottom, 0px));
    background: #f8f8f8;
    background-size: 100% auto;

    .setting_flex_3_ijjj {
      background: var(--benbenbgColor1);
      width: 540rpx;
      border-radius: 16rpx 16rpx 16rpx 16rpx;

      .setting_fd3_0_ijjj {
        font-size: 36rpx;
        font-weight: 800;
        line-height: 44rpx;
        color: var(--benbenFontColor0);
        margin: 40rpx 0rpx 40rpx 0rpx;
      }

      .setting_fd3_1_ijjj {
        line-height: 44rpx;
        font-size: 32rpx;
        font-weight: 500;
        color: var(--benbenFontColor0);
      }

      .setting_fd3_2_ijjj {
        margin: 37rpx 0rpx 0rpx 0rpx;

        .setting_fd3_2_c0_ijjj {
          line-height: 110rpx;
          border-radius: 0rpx 0rpx 0rpx 16rpx;
          font-size: 32rpx;
          background: var(--benbenbtnColor1);
          color: var(--benbenFontColor1);
          padding: 0rpx 103rpx 0rpx 103rpx;
          border-top: 1px solid var(--benbenbdColor0);
        }

        .setting_fd3_2_c1_ijjj {
          line-height: 110rpx;
          border-radius: 0rpx 0rpx 16rpx 0rpx;
          font-size: 32rpx;
          background: var(--benbenbtnColor1);
          color: var(--benbenFontColor5);
          border-top: 1px solid var(--benbenbdColor0);
          border-left: 1px solid var(--benbenbdColor0);
          width: 268rpx;
        }
      }
    }

    .setting_flex_2_ijjj {
      background: var(--benbenbgColor1);
      width: 540rpx;
      border-radius: 24rpx;

      .setting_fd2_0_ijjj {
        font-size: 36rpx;
        font-weight: 800;
        line-height: 44rpx;
        color: var(--benbenFontColor0);
        margin: 40rpx 0rpx 40rpx 0rpx;
      }

      .setting_fd2_1_ijjj {
        line-height: 44rpx;
        font-size: 32rpx;
        font-weight: 500;
        color: var(--benbenFontColor0);
      }

      .setting_fd2_2_ijjj {
        margin: 37rpx 0rpx 0rpx 0rpx;

        .setting_fd2_2_c0_ijjj {
          line-height: 110rpx;
          border-radius: 0rpx 0rpx 0rpx 24rpx;
          font-size: 32rpx;
          background: var(--benbenbtnColor1);
          color: var(--benbenFontColor1);
          padding: 0rpx 103rpx 0rpx 103rpx;
          border-top: 1px solid var(--benbenbdColor0);
        }

        .setting_fd2_2_c1_ijjj {
          line-height: 110rpx;
          border-radius: 0rpx 0rpx 24rpx 0rpx;
          font-size: 32rpx;
          background: var(--benbenbtnColor1);
          color: rgba(27, 139, 250, 1);
          border-top: 1px solid var(--benbenbdColor0);
          border-left: 1px solid var(--benbenbdColor0);
          width: 270rpx;
        }
      }
    }

    .setting_flex_1_ijjj {
      font-size: 32rpx;
      padding: 0rpx 32rpx 0rpx 32rpx;

      .setting_fd1_1_ijjj {
        height: 20rpx;
        background: var(--benbenbgColor0);
        background-size: 100% auto !important;
      }

      .setting_fd1_2_ijjj {
        border-radius: 44rpx;
        width: 686rpx;
        line-height: 88rpx;
        font-size: 32rpx;
        background: #F9F9F9;
        color: rgba(153, 153, 153, 1);
        position: fixed;
        left: 32rpx;
        bottom: calc(100rpx + var(--benben-window-bottom, 0px));
      }
    }

    .setting_fd1_0_c0_ijjj {
      padding: 32rpx 0rpx 32rpx 0rpx;
      border-bottom: 1px solid var(--benbenbdColor0);
    }

    .setting_fd1_0_c0_c0_c0_ijjj {
      width: 36rpx;
      height: 36rpx;
      border-radius: 0rpx;
      margin: 0rpx 20rpx 0rpx 0rpx;
    }

    .setting_fd1_0_c0_c0_c1_ijjj {
      font-size: 32rpx;
      color: #333333;
      font-weight: 400;
    }

    .setting_fd1_0_c0_c1_ijjj {
      font-size: 26rpx;
      color: var(--benbeniconColor2);
    }

    .setting_flex_0_ijjj {
      width: 750rpx;
      height: 88rpx;
      overflow: hidden;
      z-index: 10;
      top: 0rpx;
      background: transparent;
      background-size: 100% auto !important;

      .setting_fd0_0_ijjj {
        padding: 0rpx 32rpx 0rpx 32rpx;

        .setting_fd0_0_c1_c0_ijjj {
          font-size: 36rpx;
          font-weight: 500;
          color: var(--benbenFontColor0);
          line-height: 88rpx;
        }
      }
    }

    .setting_fd0_0_c0_ijjj {
      width: 120rpx;

      .setting_fd0_0_c0_c0_ijjj {
        font-size: 36rpx;
        color: var(--benbeniconColor1);
      }
    }
  }
</style>
