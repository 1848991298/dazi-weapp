<template>
  <page-body>
    <view class="page">
      <!-- #ifndef H5 -->
      <view class="flex flex-wrap align-center justify-between benben-position-layout flex amountFrozen_flex_0_ijjj"
        :style="{height:(88+StatusBarRpx)+'rpx',paddingTop:StatusBarRpx+'rpx', }">
        <view class='flex flex-wrap align-center amountFrozen_fd0_0_ijjj' @tap.stop="handleJumpDiy" data-type="back"
          data-url="1">
          <image class='amountFrozen_fd0_0_c0_ijjj' mode="aspectFit" :src='STATIC_URL+"39.png"'></image>
        </view>
        <text class='amountFrozen_fd0_1_ijjj'>{{$t('冻结')}}</text>
        <view class='flex flex-wrap align-center amountFrozen_fd0_0_ijjj'>
        </view>

      </view>
      <view :style="{height: (88+StatusBarRpx)+'rpx'}"></view>
      <!-- #endif -->

      <!---flex布局flex布局开始-->
      <view class="flex flex-direction flex-wrap align-stretch benben-flex-layout amountFrozen_flex_1_ijjj">
        <template v-for='(item,key0) in dataMessage'>
          <view class='flex flex-direction flex-wrap align-stretch amountFrozen_fd1_0_ijjj' :key='key0'>
            <view class='flex flex-wrap align-center justify-between amountFrozen_fd1_0_c0_ijjj'>
              <text class='amountFrozen_fd1_0_c0_c0_ijjj'>{{item.create_time}}</text>
              <text class='amountFrozen_fd1_0_c0_c1_ijjj'>{{$t('待结算')}}</text>
            </view>
            <view class='flex flex-wrap align-center amountFrozen_fd1_0_c1_ijjj'>
              <text class='amountFrozen_fd1_0_c1_c0_ijjj'>{{item.remark}}</text>
            </view>
            <view class='flex flex-wrap align-center amountFrozen_fd1_0_c2_ijjj'>
              <text class='amountFrozen_fd1_0_c2_ijjj'>{{$t('收益金额：')}}</text>
              <text>{{item.change_money}}</text>
              <text>{{$t('鲜花')}}</text>
            </view>
          </view>
        </template>
        <fu-empty :pagingListLoadedAll="pagingListLoadedAll" :pagingListNoListData="pagingListNoListData"
          :listDataLength="listDataLength" :isLoadInit="isLoadInit"></fu-empty>
      </view>

      <!---flex布局flex布局结束-->


    </view>
  </page-body>
</template>
<script>
  import pagingList from '@/common/mixin/paging_list.js';
  import {
    validate
  } from '@/common/utils/validate.js'

  export default {
    components: {},
    mixins: [pagingList],

    data() {
      return {
        "minixPagingListsApi": "",
        "pageingListApiMethod": "",
        "allowOnloadGetList": false,
        "dataMessage": []
      };
    },
    computed: {

    },
    watch: {},
    onLoad(options) {
      this.getListFunc()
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


      //钱包-冻结金额
      getListFunc() {
        this.minixPagingListsApi = global.apiUrls.post636e3e94b5605;
        this.pageingListApiMethod = 'get';
        this.allowOnloadGetList = false;
        this.pagingListPostDataContent = {}
        this.listData = [];
        this.dataMessage = this.listData;
        this.pagingListToggle();

      },
      pagingListPostData() {
        return this.pagingListPostDataContent
      }
    }
  };
</script>
<style lang="scss" scoped>
  .page {
    width: 100vw;
    overflow-x: hidden;
    min-height: calc(100vh - var(--benben-window-bottom, 0px));
    background: #F5F5F5;
    background-size: 100% auto;

    .amountFrozen_flex_1_ijjj {
      padding: 0rpx 30rpx 0rpx 30rpx;

      .amountFrozen_fd1_0_ijjj {
        border-radius: 16rpx 16rpx 16rpx 16rpx;
        background: #FFFFFF;
        padding: 32rpx 24rpx 32rpx 24rpx;
        margin: 24rpx 0rpx 0rpx 0rpx;

        .amountFrozen_fd1_0_c0_ijjj {
          border-bottom: 1px solid #eee;

          .amountFrozen_fd1_0_c0_c0_ijjj {
            color: #666666;
            font-size: 28rpx;
            font-weight: 500;
          }

          .amountFrozen_fd1_0_c0_c1_ijjj {
            color: #1B8BFA;
            font-size: 28rpx;
            font-weight: 500;
          }
        }

        .amountFrozen_fd1_0_c1_ijjj {
          color: #999999;
          font-size: 20rpx;
          font-weight: 400;
          margin: 53rpx 0rpx 24rpx 0rpx;

          .amountFrozen_fd1_0_c1_c0_ijjj {
            color: #333333;
            font-size: 32rpx;
            font-weight: 500;
          }
        }
      }
    }

    .amountFrozen_fd1_0_c2_ijjj {
      color: #999999;
      font-size: 24rpx;
      font-weight: 500;
    }

    .amountFrozen_flex_0_ijjj {
      width: 750rpx;
      height: 88rpx;
      overflow: hidden;
      z-index: 10;
      top: 0rpx;
      background: #fff;
      background-size: 100% auto !important;

      .amountFrozen_fd0_1_ijjj {
        color: #333333;
        font-size: 36rpx;
        font-weight: 500;
        line-height: 50rpx;
      }
    }

    .amountFrozen_fd0_0_ijjj {
      width: 100rpx;
      height: 88rpx;

      .amountFrozen_fd0_0_c0_ijjj {
        width: 20rpx;
        height: 36rpx;
        border-radius: 0rpx 0rpx 0rpx 0rpx;
        margin: 0rpx 0rpx 0rpx 32rpx;
      }
    }
  }
</style>
