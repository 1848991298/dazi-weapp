<template>
  <page-body>
    <view class="page">
      <view
        class="flex flex-direction align-stretch justify-between benben-position-layout flex searchQuery_flex_0_ijjj"
        :style="{height:(93+StatusBarRpx)+'rpx',paddingTop:StatusBarRpx+'rpx', }">
        <view class='flex flex-wrap align-center justify-between searchQuery_fd0_0_ijjj'>
          <text class='fu-iconfont2  searchQuery_fd0_0_c0_ijjj' @tap.stop="handleJumpDiy" data-type="back"
            data-url="1">&#xE794;</text>
          <view class='flex flex-wrap align-center flex-sub searchQuery_fd0_0_c1_ijjj'>
            <image class='searchQuery_fd0_0_c1_c0_ijjj' mode="aspectFill" :src='STATIC_URL+"330.png"'></image>
            <benben-input class='flex-sub searchQuery_fd0_0_c1_c1_ijjj' type="text" :placeholder="$t('用户昵称/ID账号')"
              confirm-type="done" :maxlength="-1" placeholder-style="color:#999;font-size:24rpx"
              @confirm="goSearchFunc(keyword)" v-model="keyword" />
          </view>
        </view>

      </view>
      <view :style="{height: (93+StatusBarRpx)+'rpx'}"></view>
      <!---flex布局flex布局开始-->
      <view class="flex flex-direction flex-wrap align-stretch benben-flex-layout searchQuery_flex_1_ijjj">
        <view class='flex flex-wrap align-center justify-between searchQuery_fd1_0_ijjj'>
          <view class='flex flex-wrap align-center'>
            <image class='searchQuery_fd1_0_c0_c0_ijjj' mode="aspectFill" :src='STATIC_URL+"336.png"'></image>
            <text class='searchQuery_fd1_0_c0_c1_ijjj'>{{$t('搜索历史')}}</text>
          </view>
          <image class='searchQuery_fd1_0_c1_ijjj' mode="aspectFill" :src='STATIC_URL+"337.png"'
            @tap.stop="popupShow1765770244001=true" v-if=" appSearchHistory.length>0"></image>
        </view>
        <view class='flex flex-wrap align-center'>
          <template v-for='(item,key0) in appSearchHistory'>
            <view class='flex flex-wrap align-center searchQuery_fd1_1_c0_ijjj' @tap.stop="goSearchFunc(item.name)"
              :key='key0'>
              <text class='searchQuery_fd1_1_c0_c0_ijjj'>{{item.name}}</text>
            </view>
          </template>

        </view>
      </view>

      <!---flex布局flex布局结束-->
      <benben-popup v-model="popupShow1765770244001" :mask="true" :mask-close-able="false" mode='center'>
        <!---删除弹窗flex布局开始-->
        <view class="flex flex-direction flex-wrap align-center searchQuery_flex_2_ijjj">
          <text class='searchQuery_fd2_0_ijjj'>{{$t('提示')}}</text>
          <text class='searchQuery_fd2_1_ijjj'>{{$t('确认删除历史记录吗？')}}</text>
          <view class='flex flex-wrap align-center searchQuery_fd2_2_ijjj'>
            <button class='searchQuery_fd2_2_c0_ijjj' @tap.stop="popupShow1765770244001=false">{{$t('取消')}}</button>
            <button class='searchQuery_fd2_2_c1_ijjj' @tap.stop="clearHistoryFunc()">{{$t('确认')}}</button>
          </view>
        </view>

        <!---删除弹窗flex布局结束-->

      </benben-popup>


    </view>
  </page-body>
</template>
<script>
  export default {
    components: {},


    data() {
      return {
        "popupShow1765770244001": false,
        "keyword": ""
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
      },
      appSearchHistory() { // 搜索历史
        return this.$store.state.appSearchHistory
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


      //清空搜索历史
      clearHistoryFunc() {
        this.popupShow1765770244001 = false;
        this.$store.commit('appSearchHistoryClean', '')
      },
      //去搜索
      goSearchFunc(keyword) {
        this.$store.commit('appSearchHistoryAdd', {
          "name": keyword
        })
        this.$urouter.navigateTo(`/pages/homePage/searchResults/searchResults?keywords=${keyword}`);
        this.keyword = '';
      }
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

    .searchQuery_flex_2_ijjj {
      background: #fff;
      width: 540rpx;
      border-radius: 16rpx 16rpx 16rpx 16rpx;

      .searchQuery_fd2_0_ijjj {
        font-size: 36rpx;
        font-weight: 700;
        line-height: 32rpx;
        color: #333333;
        margin: 40rpx 0rpx 40rpx 0rpx;
      }

      .searchQuery_fd2_1_ijjj {
        line-height: 52rpx;
        font-size: 32rpx;
        font-weight: 400;
        color: #333333;
        margin: 0rpx 32rpx 0rpx 32rpx;
        text-align: center;
      }

      .searchQuery_fd2_2_ijjj {
        margin: 37rpx 0rpx 0rpx 0rpx;

        .searchQuery_fd2_2_c0_ijjj {
          line-height: 110rpx;
          border-radius: 0rpx 0rpx 0rpx 16rpx;
          font-size: 32rpx;
          background: #fff;
          color: rgba(153, 153, 153, 1);
          border-top: 1px solid #eee;
          font-weight: 500;
          width: 270rpx;
        }

        .searchQuery_fd2_2_c1_ijjj {
          line-height: 110rpx;
          border-radius: 0rpx 0rpx 16rpx 0rpx;
          font-size: 32rpx;
          background: #fff;
          color: rgba(27, 139, 250, 1);
          border-top: 1px solid #eee;
          border-left: 1px solid #eee;
          font-weight: 500;
          width: 270rpx;
        }
      }
    }

    .searchQuery_flex_1_ijjj {
      padding: 38rpx 30rpx 0rpx 30rpx;

      .searchQuery_fd1_0_ijjj {
        margin: 0rpx 0rpx 24rpx 0rpx;

        .searchQuery_fd1_0_c0_c0_ijjj {
          width: 28rpx;
          height: 28rpx;
          border-radius: 0rpx;
          margin: 0rpx 10rpx 0rpx 0rpx;
        }

        .searchQuery_fd1_0_c0_c1_ijjj {
          color: #212121;
          font-size: 28rpx;
          font-weight: 700;
        }

        .searchQuery_fd1_0_c1_ijjj {
          width: 40rpx;
          height: 40rpx;
          border-radius: 0rpx;
        }
      }

      .searchQuery_fd1_1_c0_ijjj {
        border-radius: 32rpx 32rpx 32rpx 32rpx;
        background: #F6F7F9;
        padding: 15rpx 30rpx 15rpx 30rpx;
        margin: 0rpx 24rpx 16rpx 0rpx;

        .searchQuery_fd1_1_c0_c0_ijjj {
          color: #212121;
          font-size: 24rpx;
          font-weight: 500;
        }
      }
    }

    .searchQuery_flex_0_ijjj {
      width: 750rpx;
      height: 93rpx;
      overflow: hidden;
      z-index: 10;
      top: 0rpx;
      background: #fff;
      background-size: #eee;

      .searchQuery_fd0_0_ijjj {
        padding: 0rpx 24rpx 0rpx 35rpx;
        line-height: 93rpx;

        .searchQuery_fd0_0_c0_ijjj {
          font-size: 36rpx;
          font-weight: 500;
          color: #333;
          margin: 0rpx 34rpx 0rpx 0rpx;
        }

        .searchQuery_fd0_0_c1_ijjj {
          height: 64rpx;
          background: #F6F7F9;
          background-size: 100% auto !important;
          border-radius: 32rpx 32rpx 32rpx 32rpx;
          padding: 0rpx 24rpx 0rpx 24rpx;
          font-size: 28rpx;
          font-weight: 400;
          color: #333;

          .searchQuery_fd0_0_c1_c0_ijjj {
            width: 28rpx;
            height: 28rpx;
            border-radius: 0rpx;
            margin: 0rpx 16rpx 0rpx 0rpx;
          }

          .searchQuery_fd0_0_c1_c1_ijjj {
            font-size: 24rpx;
            font-weight: 400;
            color: #333;
          }
        }
      }
    }
  }
</style>
