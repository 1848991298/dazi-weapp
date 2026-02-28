<template>
  <page-body>
    <view class="page">
      <!-- #ifndef H5 -->
      <view class="flex align-stretch benben-position-layout flex withdrawalDetail_flex_0_ijjj"
        :style="{height:(88+StatusBarRpx)+'rpx',paddingTop:StatusBarRpx+'rpx', }">
        <view class='flex align-center justify-between flex-sub withdrawalDetail_fd0_0_ijjj'>
          <view class='flex align-center withdrawalDetail_fd0_0_c0_ijjj' @tap.stop="handleJumpDiy" data-type="back"
            data-url="1">
            <text class='fu-iconfont2  withdrawalDetail_fd0_0_c0_c0_ijjj'>&#xE794;</text>
          </view>
          <view class='flex align-center'>
            <text class='withdrawalDetail_fd0_0_c1_c0_ijjj'>{{$t('提现记录')}}</text>
          </view>
          <view class='flex align-center justify-end withdrawalDetail_fd0_0_c0_ijjj'>
          </view>
        </view>

      </view>
      <view :style="{height: (88+StatusBarRpx)+'rpx'}"></view>
      <!-- #endif -->

      <!---明细列表flex布局开始-->
      <view class="flex flex-direction align-stretch benben-flex-layout withdrawalDetail_flex_1_ijjj">
        <view class='flex flex-wrap align-center justify-end withdrawalDetail_fd1_0_ijjj'>
          <view class='flex flex-wrap align-center withdrawalDetail_fd1_0_c0_ijjj'
            @tap.stop="pickerDiy1750322059113=true">
            <image class='withdrawalDetail_fd1_0_c0_c0_ijjj' mode="aspectFit" :src='STATIC_URL+"303.png"'></image>
            <text class='withdrawalDetail_fd1_0_c0_c1_ijjj' v-if=" time==''">{{$t('全部')}}</text><text
              class='withdrawalDetail_fd1_0_c0_c1_1_ijjj' v-if=" time!=''">{{time}}</text>
          </view>
        </view>
        <template v-for='(item,key0) in dataMessage'>
          <view class='flex flex-wrap align-center justify-between withdrawalDetail_fd1_1_ijjj' :key='key0'>
            <view class='flex flex-direction align-stretch flex-sub withdrawalDetail_fd1_1_c0_ijjj'>
              <text class='withdrawalDetail_fd1_1_c0_c0_ijjj'>{{item.remark}}</text>
              <text class='withdrawalDetail_fd1_1_c0_c1_ijjj'>{{item.create_time}}</text>
            </view>
            <view class='flex flex-direction align-center'>
              <view class='flex flex-wrap align-center withdrawalDetail_fd1_1_c1_c0_ijjj'>
                <text class='withdrawalDetail_fd1_1_c1_c0_c0_ijjj'
                  v-if=" item.check_status=='3' || item.check_status=='2'">
                  <text
                    class=' withdrawalDetail_price1_fd1_1_c1_c0_c0_ijjj'>{{ item.change_money | frontPrice }}</text><text
                    class=' withdrawalDetail_price1_fd1_1_c1_c0_c0_ijjj'>{{ item.change_money | laterPrice }}</text>
                </text><text class='withdrawalDetail_fd1_1_c1_c0_c0_1_ijjj' v-if=" item.check_status=='1'">
                  <text
                    class=' withdrawalDetail_price1_fd1_1_c1_c0_c0_ijjj'>{{ item.change_money | frontPrice }}</text><text
                    class=' withdrawalDetail_price1_fd1_1_c1_c0_c0_ijjj'>{{ item.change_money | laterPrice }}</text>
                </text>
              </view>
              <view class='flex align-center withdrawalDetail_fd1_1_c1_c1_ijjj'>
                <text class='withdrawalDetail_fd1_1_c1_c1_c0_ijjj'
                  v-if="item.check_status=='1'">{{$t('审核中')}}</text><text class='withdrawalDetail_fd1_1_c1_c1_c0_1_ijjj'
                  v-if="item.check_status=='2'">{{$t('已到账')}}</text><text class='withdrawalDetail_fd1_1_c1_c1_c0_2_ijjj'
                  v-if="item.check_status=='3'">{{$t('审核驳回')}}</text>
              </view>
              <view class='flex align-center withdrawalDetail_fd1_1_c1_c1_ijjj'>
                <text class='withdrawalDetail_fd1_1_c1_c2_c0_ijjj'
                  v-if="item.check_status=='1'">{{$t('已到账')}}</text><text class='withdrawalDetail_fd1_1_c1_c1_c0_1_ijjj'
                  v-if="item.check_status=='2'">{{$t('已到账')}}</text><text class='withdrawalDetail_fd1_1_c1_c1_c0_2_ijjj'
                  v-if="item.check_status=='3'">{{$t('审核驳回')}}</text>
              </view>
              <view class='flex align-center withdrawalDetail_fd1_1_c1_c1_ijjj'>
                <text class='withdrawalDetail_fd1_1_c1_c3_c0_ijjj'
                  v-if="item.check_status=='1'">{{$t('审核驳回')}}</text><text
                  class='withdrawalDetail_fd1_1_c1_c1_c0_1_ijjj' v-if="item.check_status=='2'">{{$t('已到账')}}</text><text
                  class='withdrawalDetail_fd1_1_c1_c1_c0_2_ijjj' v-if="item.check_status=='3'">{{$t('审核驳回')}}</text>
              </view>
            </view>
            <view class='flex flex-wrap align-center withdrawalDetail_fd1_1_c2_ijjj'>
              <text>{{$t('驳回原因：')}}</text>
              <text>{{$t('系统即将升级，请3天后重新发起')}}</text>
            </view>
          </view>
        </template>
        <fu-empty :pagingListLoadedAll="pagingListLoadedAll" :pagingListNoListData="pagingListNoListData"
          :listDataLength="listDataLength" :isLoadInit="isLoadInit"></fu-empty>
      </view>

      <!---明细列表flex布局结束-->
      <benben-popup v-model="popupShow1691659136577" :mask="true" :mask-close-able="true" mode='center'>
        <!---flex布局flex布局开始-->
        <view class="flex benben-flex-layout flex-wrap align-center">
          <benben-calendar-diy mode='range' year-arrow-color='#666666' month-arrow-color='#666666' start-text=' '
            end-text=' ' active-bg-color='rgba(41,121,255,1)' range-bg-color='rgba(41,121,255,0.13)' :future='false'
            :change-title='true' :change-year='true' :change-month='true' class='withdrawalDetail_fd2_0_ijjj'
            @change="getListFunc()" :start-time.sync="start_time" :end-time.sync="end_time"></benben-calendar-diy>
        </view>

        <!---flex布局flex布局结束-->

      </benben-popup>
      <!--选择器开始 -->
      <benben-picker class="" ref="benbenWritePickerCodepicker3" :visible.sync="pickerDiy1750322059113"
        :value.sync='time' @change="getListFunc()" mode='date' :picker-height='88' :current='true' :mask-show='true'
        fields='month' :timeout='true' start-year='1990-01-01' end-year='2050-12-31'>
        <template #picker-header>
          <view class='flex flex-wrap align-center justify-between withdrawalDetail_picker3_0_ijjj'>
            <text class='withdrawalDetail_picker3_0_c0_ijjj'
              @tap="$refs.benbenWritePickerCodepicker3.cancel()">{{$t('取消')}}</text>
            <text></text>
            <text class='withdrawalDetail_picker3_0_c2_ijjj'
              @tap="$refs.benbenWritePickerCodepicker3.pickerConfirm()">{{$t('确定')}}</text>
          </view>
        </template>
      </benben-picker>
      <!--选择器结束 -->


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
        "pickerDiy1750322059113": false,
        "popupShow1691659136577": false,
        "minixPagingListsApi": "",
        "pageingListApiMethod": "",
        "allowOnloadGetList": false,
        "start_time": "",
        "end_time": "",
        "dataMessage": [],
        "time": ""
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


      //钱包-提现明细
      getListFunc() {
        this.minixPagingListsApi = global.apiUrls.post636f481b67084;
        this.pageingListApiMethod = 'get';
        this.allowOnloadGetList = false;
        this.pagingListPostDataContent = {
          start_time: this.time
        }
        this.listData = [];
        this.dataMessage = this.listData;
        this.pagingListToggle();

        this.popupShow1691659136577 = false;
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
    background: #F7F7F9;
    background-size: 100% auto;

    .withdrawalDetail_picker3_0_ijjj {
      padding: 0rpx 32rpx 0rpx 32rpx;
      line-height: 88rpx;
      border-radius: 25rpx 25rpx 0rpx 0rpx;
      border-bottom: 1px solid #eee;
      background: #fff;
      background-size: 100% auto !important;

      .withdrawalDetail_picker3_0_c0_ijjj {
        color: #212121;
        font-size: 28rpx;
        font-weight: 400;
      }

      .withdrawalDetail_picker3_0_c2_ijjj {
        color: rgba(27, 139, 250, 1);
        font-size: 28rpx;
        font-weight: 500;
      }
    }

    .withdrawalDetail_fd2_0_ijjj {
      width: 622rpx;
      background: #ffffff;
      border-radius: 24rpx;
      padding: 12rpx 012rpx 012rpx 012rpx;
    }

    .withdrawalDetail_flex_1_ijjj {
      padding: 24rpx 30rpx 0rpx 30rpx;

      .withdrawalDetail_fd1_0_ijjj {
        margin: 0rpx 0rpx 24rpx 0rpx;

        .withdrawalDetail_fd1_0_c0_ijjj {
          background: #F5F5F5;
          background-size: 100% auto;
          border-radius: 12rpx;
          padding: 9rpx 15rpx 9rpx 15rpx;

          .withdrawalDetail_fd1_0_c0_c0_ijjj {
            width: 24rpx;
            height: 24rpx;
            border-radius: 0rpx;
            margin: 0rpx 12rpx 0rpx 0rpx;
          }

          .withdrawalDetail_fd1_0_c0_c1_ijjj {
            color: #666666;
            font-size: 22rpx;
            font-weight: 500;
          }

          .withdrawalDetail_fd1_0_c0_c1_1_ijjj {
            color: #212121;
            font-size: 24rpx;
            font-weight: 700;
          }
        }
      }

      .withdrawalDetail_fd1_1_ijjj {
        padding: 26rpx 24rpx 26rpx 24rpx;
        border-radius: 16rpx;
        background: var(--benbenbgColor1);
        background-size: 100% auto;

        .withdrawalDetail_fd1_1_c0_ijjj {
          margin: 0rpx 32rpx 0rpx 0rpx;

          .withdrawalDetail_fd1_1_c0_c0_ijjj {
            -webkit-line-clamp: 1;
            overflow: hidden;
            text-overflow: ellipsis;
            display: -webkit-box;
            -webkit-box-orient: vertical;
            line-height: 40rpx;
            font-size: 28rpx;
            font-weight: 400;
            color: #333333;
          }

          .withdrawalDetail_fd1_1_c0_c1_ijjj {
            margin: 24rpx 0rpx 0rpx 0rpx;
            line-height: 32rpx;
            font-size: 24rpx;
            font-weight: 400;
            color: rgba(191, 191, 191, 1);
          }
        }

        .withdrawalDetail_fd1_1_c1_c0_ijjj {
          line-height: 39rpx;
          font-size: 32rpx;
          font-weight: 700;
          color: var(--benbenFontColor0);

          .withdrawalDetail_fd1_1_c1_c0_c0_ijjj {
            color: #ff5536;
            font-weight: 600;
          }

          .withdrawalDetail_fd1_1_c1_c0_c0_1_ijjj {
            color: rgba(246, 130, 41, 1);
            font-weight: 600;
          }
        }

        .withdrawalDetail_fd1_1_c2_ijjj {
          width: 100%;
          background: #FFEAE7;
          background-size: 100% auto;
          border-radius: 16rpx;
          padding: 15rpx 24rpx 15rpx 24rpx;
          color: #FD513D;
          font-size: 24rpx;
          font-weight: 700;
          margin: 24rpx 0rpx 0rpx 0rpx;
        }
      }
    }

    .withdrawalDetail_price1_fd1_1_c1_c0_c0_ijjj {
      font-size: 28rpx;
      color: rgba(161, 161, 161, 1);
      font-weight: 700;
    }

    .withdrawalDetail_fd1_1_c1_c1_ijjj {
      margin: 27rpx 0rpx 0rpx 0rpx;
      line-height: 33rpx;
      font-size: 24rpx;
      font-weight: 400;
      color: #333;

      .withdrawalDetail_fd1_1_c1_c1_c0_ijjj {
        color: #1B8BFA;
        font-size: 24rpx;
        font-weight: 500;
        line-height: 33rpx;
      }
    }

    .withdrawalDetail_fd1_1_c1_c1_c0_1_ijjj {
      color: var(--benbenFontColor0);
      font-size: 24rpx;
      font-weight: 500;
      line-height: 33rpx;
    }

    .withdrawalDetail_fd1_1_c1_c1_c0_2_ijjj {
      color: rgba(255, 42, 62, 1);
      font-size: 24rpx;
      font-weight: 500;
      line-height: 33rpx;
    }

    .withdrawalDetail_fd1_1_c1_c2_c0_ijjj {
      color: #999999;
      font-size: 24rpx;
      font-weight: 500;
      line-height: 33rpx;
    }

    .withdrawalDetail_fd1_1_c1_c3_c0_ijjj {
      color: #FD513D;
      font-size: 24rpx;
      font-weight: 500;
      line-height: 33rpx;
    }

    .withdrawalDetail_flex_0_ijjj {
      width: 750rpx;
      height: 88rpx;
      overflow: hidden;
      z-index: 10;
      top: 0rpx;
      background: #fff;
      background-size: 100% auto !important;

      .withdrawalDetail_fd0_0_ijjj {
        padding: 0rpx 32rpx 0rpx 32rpx;
        line-height: 88rpx;

        .withdrawalDetail_fd0_0_c1_c0_ijjj {
          font-size: 36rpx;
          font-weight: 500;
          color: #333;
        }
      }
    }

    .withdrawalDetail_fd0_0_c0_ijjj {
      width: 180rpx;

      .withdrawalDetail_fd0_0_c0_c0_ijjj {
        font-size: 32rpx;
        font-weight: 500;
        color: #333;
      }
    }
  }
</style>
