<template>
  <page-body>
    <view class="page">
      <!-- #ifndef H5 -->
      <view class="flex benben-position-layout flex flex-wrap align-center myWallet_flex_0_ijjj"
        :style="{height:(88+StatusBarRpx)+'rpx',paddingTop:StatusBarRpx+'rpx', }">
        <view class='flex flex-wrap align-center justify-between flex-sub myWallet_fd0_0_ijjj'>
          <view class='flex flex-wrap align-center myWallet_fd0_0_c0_ijjj' @tap.stop="handleJumpDiy" data-type="back"
            data-url="1">
            <text class='fu-iconfont2  myWallet_fd0_0_c0_c0_ijjj'>&#xE794;</text>
          </view>
          <view class='flex flex-wrap align-stretch justify-center'>
            <text class='myWallet_fd0_0_c1_c0_ijjj'>{{$t('我的钱包')}}</text>
          </view>
          <view class='flex flex-wrap align-center justify-end myWallet_fd0_0_c0_ijjj'>
          </view>
        </view>

      </view>
      <view :style="{height: (88+StatusBarRpx)+'rpx'}"></view>
      <!-- #endif -->

      <!---flex布局flex布局开始-->
      <view class="flex flex-direction flex-wrap align-stretch benben-flex-layout">
        <view class='flex flex-direction flex-wrap align-stretch myWallet_fd1_0_ijjj'>
          <view class='flex flex-direction flex-wrap align-stretch myWallet_fd1_0_c0_ijjj'>
            <view class='flex flex-wrap align-center justify-between'>
              <view class='flex flex-direction flex-wrap align-start myWallet_fd1_0_c0_c0_c0_ijjj'>
                <text class='myWallet_fd1_0_c0_c0_c0_c0_ijjj'>{{$t('可用鲜花')}}</text>
                <text class='myWallet_fd1_0_c0_c0_c0_c1_ijjj'>{{dataInfo.user_money}}</text>
              </view>
            </view>
            <view class='flex flex-wrap align-center justify-end myWallet_fd1_0_c0_c1_ijjj'>
              <button class='myWallet_fd1_0_c0_c1_c0_ijjj' @tap.stop="handleJumpDiy" data-type="navigateTo"
                :data-url="`/pages/qbgl/recharge/recharge`">{{$t('充值')}}</button>
            </view>
          </view>
        </view>
      </view>

      <!---flex布局flex布局结束-->
      <!---flex布局2flex布局开始-->
      <view class="flex flex-direction flex-wrap align-stretch benben-flex-layout myWallet_flex_2_ijjj">
        <view class='flex flex-wrap align-center justify-between myWallet_fd2_0_ijjj'>
          <view>
            <benben-flex-tabs class-text='myWallet_benbenTabsfd2_0_c0_ijjj' v-model="tab" ref="benben_tabsfd2_0_c0"
              select-mark="benben_tabsfd2_0_c0" key="benben_tabsfd2_0_c0" :open-title-type='false' :open-sticky='false'
              :top='0' :is-show-content='false' :scrollspy='false' :tabs-info.sync="tabsInfofd2_0_c0"
              @change="getxl36dfee37deefFunc()">

              <scroll-view :throttle='false' @scroll="tabsInfofd2_0_c0.scrollX = $event.detail.scrollLeft"
                id="benben_tabsfd2_0_c0" class="benben-tabs" style="width:256rpx" :scroll-x="true"
                :scroll-left="tabsInfofd2_0_c0.moveX" scroll-with-animation="all .3s ease" :show-scrollbar='false'
                :enhanced="true">
                <view class="benben-tabs-content" id="benben_tabsfd2_0_c0-content">
                  <view id="benben_tabsfd2_0_c0-title" class="benben-tabs-title flex flex align-center justify-around">
                    <view :class="{ 'checkTitlefd2_0_c0_ijjj': tab == '0', 'flex flex-wrap align-center': true }"
                      @tap="tab = '0'" :id="`benben_tabsfd2_0_c0-title-item-${'0'}`">

                      <text>{{$t('全部')}}</text>

                    </view>
                    <view :class="{ 'checkTitlefd2_0_c0_ijjj': tab == '1', 'flex flex-wrap align-center': true }"
                      @tap="tab = '1'" :id="`benben_tabsfd2_0_c0-title-item-${'1'}`">

                      <text>{{$t('打赏')}}</text>

                    </view>
                    <view :class="{ 'checkTitlefd2_0_c0_ijjj': tab == '2', 'flex flex-wrap align-center': true }"
                      @tap="tab = '2'" :id="`benben_tabsfd2_0_c0-title-item-${'2'}`">

                      <text>{{$t('支出')}}</text>

                    </view>
                  </view>
                  <view :style="{ left: tabsInfofd2_0_c0.lineleft, maxWidth: tabsInfofd2_0_c0.lineWidth ,}"
                    id="benben_tabsfd2_0_c0-line"
                    class="benben-tabs-line flex benben-flex-tabs-line myWallet_linefd2_0_c0_ijjj"
                    :class="{'benben-tabs-line-active':tabsInfofd2_0_c0.isInit}"></view>
                </view>
              </scroll-view>

            </benben-flex-tabs>

          </view>
          <view class='flex flex-wrap align-center myWallet_fd2_0_c1_ijjj' @tap.stop="pickerDiy1750320270173=true">
            <image class='myWallet_fd2_0_c1_c0_ijjj' mode="aspectFit" :src='STATIC_URL+"303.png"'></image>
            <text class='myWallet_fd2_0_c1_c1_ijjj' v-if=" time==''">{{$t('全部')}}</text><text
              class='myWallet_fd2_0_c1_c1_1_ijjj' v-if=" time!=''">{{time}}</text>
          </view>
        </view>
        <template v-for='(item,key0) in dataList'>
          <view class='flex flex-wrap align-center justify-between myWallet_fd2_1_ijjj' :key='key0'>
            <view class='flex flex-direction flex-wrap align-start'>
              <text class='myWallet_fd2_1_c0_c0_ijjj'>{{item.remark}}</text>
              <text class='myWallet_fd2_1_c0_c1_ijjj'>{{item.create_time}}</text>
            </view>
            <view class='flex flex-wrap align-center myWallet_fd2_1_c1_ijjj' v-if=" item.money_type=='2'">
              <text>{{item.change_money}}</text>
            </view>
            <view class='flex flex-wrap align-center myWallet_fd2_1_c2_ijjj' v-if=" item.money_type=='1'">
              <text>+</text>
              <text>{{item.change_money}}</text>
            </view>
          </view>
        </template>
        <fu-empty :pagingListLoadedAll="pagingListLoadedAll" :pagingListNoListData="pagingListNoListData"
          :listDataLength="listDataLength" :isLoadInit="isLoadInit"></fu-empty>
      </view>

      <!---flex布局2flex布局结束-->
      <!--筛选月份开始 -->
      <benben-picker class="" ref="benbenWritePickerCodepicker3" :visible.sync="pickerDiy1750320270173"
        :value.sync='time' @change="getxl36dfee37deefFunc()" mode='date' :picker-height='88' :current='true'
        :mask-show='true' fields='month' :timeout='true' start-year='1990-01-01' end-year='2050-12-31'>
        <template #picker-header>
          <view class='flex flex-wrap align-center justify-between myWallet_picker3_0_ijjj'>
            <text class='myWallet_picker3_0_c0_ijjj'
              @tap="$refs.benbenWritePickerCodepicker3.cancel()">{{$t('取消')}}</text>
            <text></text>
            <text class='myWallet_picker3_0_c2_ijjj'
              @tap="$refs.benbenWritePickerCodepicker3.pickerConfirm()">{{$t('确认')}}</text>
          </view>
        </template>
      </benben-picker>
      <!--筛选月份结束 -->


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
        "pickerDiy1750320270173": false,
        "tabsInfofd2_0_c0": {
          lineleft: '',
          lineWidth: '',
          moveX: 0,
          scrollX: 0,
          PageScrollX: 0,
          isInit: false
        },
        "minixPagingListsApi": "",
        "pageingListApiMethod": "",
        "allowOnloadGetList": false,
        "tab": "0",
        "time": "",
        /** user_id【用户id】
         *   create_time【创建时间】
         *   discounts_money【自购省总额】
         *   share_money【分享赚总额】
         *   withdrawal_money【可提现金额】
         *   total_order_commission_money【产生佣金订单累计总金额】
         *   commission【分销佣金】
         *   count_score【累计获取积分】
         *   score【会员积分】
         *   empirical【成长值】
         *   total_revenue_virtual_money【总收入虚拟币】
         *   total_revenue_money【总收入金额】
         *   total_consumption_virtual_money【总消费虚拟币】
         *   total_consumption_money【总消费金额】
         *   freeze_money【冻结金额】
         *   user_money【会员余额】
         *   aid【ID】 **/
        "dataInfo": {
          "aid": "",
          "user_money": "",
          "freeze_money": "",
          "total_consumption_money": "",
          "total_consumption_virtual_money": "",
          "total_revenue_money": "",
          "total_revenue_virtual_money": "",
          "empirical": "",
          "score": "",
          "count_score": "",
          "commission": "",
          "total_order_commission_money": "",
          "withdrawal_money": "",
          "share_money": "",
          "discounts_money": "",
          "create_time": "",
          "user_id": ""
        },
        "dataList": []
      };
    },
    computed: {

    },
    watch: {},
    onLoad(options) {
      this.getuy36d04052bb00Func()
      this.getxl36dfee37deefFunc()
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


      //钱包-钱包主页
      async getuy36d04052bb00Func() {
        //请求方法
        //数据验证


        let datadataInfo = await this.$api.get(global.apiUrls.post636d04052bb00, {

        });

        if (datadataInfo.data.code != 1) {
          this.$message.info(datadataInfo.data.msg);
          return
        }
        let infodataInfo = datadataInfo.data;
        this.dataInfo = infodataInfo.data

      },
      //钱包-余额明细
      getxl36dfee37deefFunc() {
        this.minixPagingListsApi = global.apiUrls.post636dfee37deef;
        this.pageingListApiMethod = 'get';
        this.allowOnloadGetList = false;
        this.pagingListPostDataContent = {
          create_time: this.time,
          money_type: this.tab
        }
        this.listData = [];
        this.dataList = this.listData;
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
    background: url(image-path('378.png')) no-repeat;
    background-size: 100% auto;

    .myWallet_picker3_0_ijjj {
      padding: 0rpx 32rpx 0rpx 32rpx;
      line-height: 88rpx;
      border-radius: 25rpx 25rpx 0rpx 0rpx;
      border-bottom: 1px solid #eee;
      background: #fff;
      background-size: 100% auto !important;

      .myWallet_picker3_0_c0_ijjj {
        color: #212121;
        font-size: 28rpx;
        font-weight: 400;
      }

      .myWallet_picker3_0_c2_ijjj {
        color: rgba(28, 154, 251, 1);
        font-size: 28rpx;
        font-weight: 500;
      }
    }

    .myWallet_flex_2_ijjj {
      background: #FFFFFF;
      background-size: 100% auto;
      border-radius: 24rpx 24rpx 0rpx 0rpx;
      padding: 36rpx 24rpx 0rpx 24rpx;

      .myWallet_fd2_0_ijjj {
        margin: 0rpx 0rpx 35rpx 0rpx;

        .checkTitlefd2_0_c0_ijjj {
          font-weight: 700 !important;
          font-size: 32rpx !important;
          color: #1C9AFB !important;
        }

        .myWallet_linefd2_0_c0_ijjj {
          width: 100rpx;
          height: 8rpx;
          top: 80rpx;
          background: #d53215;
          background-size: 100% auto !important;
        }

        .myWallet_fd2_0_c1_ijjj {
          background: #F5F5F5;
          background-size: 100% auto;
          border-radius: 12rpx;
          padding: 4rpx 10rpx 4rpx 10rpx;

          .myWallet_fd2_0_c1_c0_ijjj {
            width: 24rpx;
            height: 24rpx;
            border-radius: 0rpx;
            margin: 0rpx 12rpx 0rpx 0rpx;
          }

          .myWallet_fd2_0_c1_c1_ijjj {
            color: #666666;
            font-size: 22rpx;
            font-weight: 500;
          }

          .myWallet_fd2_0_c1_c1_1_ijjj {
            color: #212121;
            font-size: 24rpx;
            font-weight: 700;
          }
        }
      }

      .myWallet_fd2_1_ijjj {
        background: #FAFAFA;
        background-size: 100% auto;
        border-radius: 16rpx;
        padding: 32rpx;
        margin: 0rpx 0rpx 24rpx 0rpx;

        .myWallet_fd2_1_c0_c0_ijjj {
          color: #212121;
          font-size: 28rpx;
          font-weight: 700;
          margin: 0rpx 0rpx 8rpx 0rpx;
        }

        .myWallet_fd2_1_c0_c1_ijjj {
          color: #9C9C9C;
          font-size: 24rpx;
          font-weight: 400;
        }

        .myWallet_fd2_1_c1_ijjj {
          color: #777777;
          font-size: 32rpx;
          font-weight: 700;
        }

        .myWallet_fd2_1_c2_ijjj {
          color: #CF8234;
          font-size: 32rpx;
          font-weight: 700;
        }
      }
    }

    .myWallet_fd1_0_ijjj {
      padding: 32rpx 30rpx 32rpx 30rpx;

      .myWallet_fd1_0_c0_ijjj {
        background: #6CCDFF;
        background-size: 100% auto;
        padding: 32rpx;
        border-radius: 24rpx;

        .myWallet_fd1_0_c0_c0_c0_ijjj {
          color: #FFFFFF;
          font-size: 28rpx;
          font-weight: 700;

          .myWallet_fd1_0_c0_c0_c0_c0_ijjj {
            margin: 0rpx 0rpx 16rpx 0rpx;
            color: #FFFFFF;
            font-size: 27rpx;
            font-weight: 500;
          }

          .myWallet_fd1_0_c0_c0_c0_c1_ijjj {
            font-size: 56rpx;
            color: #FFFFFF;
            font-weight: 700;
          }
        }

        .myWallet_fd1_0_c0_c1_ijjj {
          margin: 24rpx 0rpx 0rpx 0rpx;

          .myWallet_fd1_0_c0_c1_c0_ijjj {
            border-radius: 40rpx 40rpx 40rpx 40rpx;
            width: 170rpx;
            line-height: 64rpx;
            font-size: 24rpx;
            background: #FFFFFF;
            color: #1B8BFA;
            height: 60rpx;
            font-weight: 700;
          }
        }
      }
    }

    .myWallet_flex_0_ijjj {
      width: 750rpx;
      height: 88rpx;
      overflow: hidden;
      z-index: 10;
      top: 0rpx;
      background: url(image-path('378.png')) no-repeat;
      background-size: 100% auto !important;

      .myWallet_fd0_0_ijjj {
        padding: 0rpx 32rpx 0rpx 32rpx;

        .myWallet_fd0_0_c1_c0_ijjj {
          font-size: 36rpx;
          font-weight: 700;
          color: rgba(255, 255, 255, 1);
          line-height: 50rpx;
        }
      }
    }

    .myWallet_fd0_0_c0_ijjj {
      width: 120rpx;

      .myWallet_fd0_0_c0_c0_ijjj {
        font-size: 36rpx;
        color: rgba(255, 255, 255, 1);
      }
    }
  }

  ::v-deep .myWallet_benbenTabsfd2_0_c0_ijjj {
    color: rgba(161, 161, 161, 1);
    font-size: 28rpx;
  }
</style>
