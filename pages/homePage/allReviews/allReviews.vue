<template>
  <page-body>
    <view class="page">
      <!-- #ifndef H5 -->
      <view class="flex benben-position-layout flex flex-wrap align-center allReviews_flex_0_ijjj"
        :style="{height:(88+StatusBarRpx)+'rpx',paddingTop:StatusBarRpx+'rpx', }">
        <view class='flex flex-wrap align-center justify-between flex-sub allReviews_fd0_0_ijjj'>
          <view class='flex flex-wrap align-center allReviews_fd0_0_c0_ijjj' @tap.stop="handleJumpDiy" data-type="back"
            data-url="1">
            <text class='fu-iconfont2  allReviews_fd0_0_c0_c0_ijjj'>&#xE794;</text>
          </view>
          <view class='flex flex-wrap align-stretch justify-center'>
            <text class='allReviews_fd0_0_c1_c0_ijjj'>{{$t('全部评价')}}</text>
          </view>
          <view class='flex flex-wrap align-center justify-end allReviews_fd0_0_c0_ijjj'>
          </view>
        </view>

      </view>
      <view :style="{height: (88+StatusBarRpx)+'rpx'}"></view>
      <!-- #endif -->

      <!---flex布局flex布局开始-->
      <view class="flex flex-direction flex-wrap align-stretch benben-flex-layout allReviews_flex_1_ijjj">
        <view class='flex flex-wrap align-center justify-between allReviews_fd1_0_ijjj'>
          <view class='flex flex-wrap align-center'>
            <text class='allReviews_fd1_0_c0_c0_ijjj'>{{$t('用户评价')}}</text>
            <text class='allReviews_fd1_0_c0_c1_ijjj'>（{{pingfen}}）</text>
          </view>
          <view class='flex flex-wrap align-center'>
            <text class='allReviews_fd1_0_c1_c0_ijjj'>{{$t('共')}}</text>
            <text class='allReviews_fd1_0_c1_c0_ijjj'>{{dataList && dataList.length}}</text>
            <text class='allReviews_fd1_0_c1_c0_ijjj'>{{$t('条评论')}}</text>
          </view>
        </view>
        <view class='flex flex-wrap align-start allReviews_fd1_1_ijjj' v-for="(item,index) in dataList">
          <image class='allReviews_fd1_1_c0_ijjj' mode="aspectFill" :src='item.user_avatar'></image>
          <view class='flex flex-direction flex-wrap align-stretch flex-sub allReviews_fd1_1_c1_ijjj'>
            <view class='flex flex-wrap align-center justify-between'>
              <view class='flex flex-direction flex-wrap align-start'>
                <text class='allReviews_fd1_1_c1_c0_c0_c0_ijjj'>{{item.user_nickname}}</text>
                <text class='allReviews_fd1_1_c1_c0_c0_c1_ijjj'>{{item.create_time}}</text>
              </view>
              <view class='flex flex-wrap align-center'>
                <image class='allReviews_fd1_1_c1_c0_c1_c0_ijjj' mode="aspectFill" :src='STATIC_URL+"335.png"'
                v-for="(vai,idx) in item.star" :key="idx"></image>
              </view>
            </view>
            <view class='flex flex-wrap align-center'>
              <text class='allReviews_fd1_0_c0_c1_ijjj'>{{item.content}}</text>
            </view>
          </view>
        </view>
        <fu-empty :pagingListLoadedAll="pagingListLoadedAll" :pagingListNoListData="pagingListNoListData"
          :listDataLength="listDataLength" :isLoadInit="isLoadInit"></fu-empty>
      </view>

      <!---flex布局flex布局结束-->


    </view>
  </page-body>
</template>
<script>
  import pagingList from '@/common/mixin/paging_list.js';
  export default {
    components: {},
    mixins: [pagingList],


    data() {
      return {
        "minixPagingListsApi": "",
        "pageingListApiMethod": "",
        "allowOnloadGetList": false,
        "dataList": [],
        aid: '',
        pingfen: '',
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
      this.aid = options.aid
      this.pingfen = options.pingfen
      this.getPingjiaList()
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

      //查询评价列表
      getPingjiaList() {
        this.minixPagingListsApi = global.apiUrls.post683417fe07c94;
        this.pageingListApiMethod = 'get';
        this.allowOnloadGetList = false;
        this.pagingListPostDataContent = {
          freeexpertlist_id: this.aid,
        }
        this.listData = [];
        this.dataList = this.listData;
        this.pagingListToggle();

      },
      pagingListPostData() {
        return this.pagingListPostDataContent
      },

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

    .allReviews_flex_1_ijjj {
      padding: 32rpx;

      .allReviews_fd1_0_ijjj {
        margin: 0rpx 0rpx 12rpx 0rpx;

        .allReviews_fd1_0_c0_c0_ijjj {
          color: #212121;
          font-size: 32rpx;
          font-weight: 500;
          margin: 0rpx 15rpx 0rpx 0rpx;
        }
      }

      .allReviews_fd1_1_ijjj {
        margin: 0rpx 0rpx 32rpx 0rpx;
        padding: 20rpx 0rpx 0rpx 0rpx;

        .allReviews_fd1_1_c0_ijjj {
          width: 88rpx;
          height: 88rpx;
          border-radius: 44rpx;
          margin: 0rpx 24rpx 0rpx 0rpx;
        }

        .allReviews_fd1_1_c1_ijjj {
          border-bottom: 1px solid #eee;
          padding: 0rpx 0rpx 32rpx 0rpx;

          .allReviews_fd1_1_c1_c0_c0_c0_ijjj {
            color: #212121;
            font-size: 28rpx;
            font-weight: 500;
            margin: 0rpx 0rpx 12rpx 0rpx;
          }

          .allReviews_fd1_1_c1_c0_c0_c1_ijjj {
            color: #BFBFBF;
            font-size: 24rpx;
            font-weight: 400;
            margin: 0rpx 0rpx 20rpx 0rpx;
          }

          .allReviews_fd1_1_c1_c0_c1_c0_ijjj {
            width: 24rpx;
            height: 24rpx;
            border-radius: 0rpx;
            margin: 0rpx 0rpx 0rpx 12rpx;
          }
        }
      }
    }

    .allReviews_fd1_0_c0_c1_ijjj {
      color: #333333;
      font-size: 28rpx;
      font-weight: 500;
    }

    .allReviews_fd1_0_c1_c0_ijjj {
      color: #999999;
      font-size: 24rpx;
      font-weight: 500;
    }

    .allReviews_flex_0_ijjj {
      width: 750rpx;
      height: 88rpx;
      overflow: hidden;
      z-index: 10;
      top: 0rpx;
      background: #fff;
      background-size: 100% auto !important;

      .allReviews_fd0_0_ijjj {
        padding: 0rpx 32rpx 0rpx 32rpx;

        .allReviews_fd0_0_c1_c0_ijjj {
          font-size: 36rpx;
          font-weight: 700;
          color: #333333;
          line-height: 50rpx;
        }
      }
    }

    .allReviews_fd0_0_c0_ijjj {
      width: 120rpx;

      .allReviews_fd0_0_c0_c0_ijjj {
        font-size: 36rpx;
        color: #333;
      }
    }
  }
</style>
