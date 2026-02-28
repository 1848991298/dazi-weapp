<template>
  <page-body>
    <view class="page">
      <view
        class="flex flex-direction align-stretch justify-between benben-position-layout flex searchResults_flex_0_ijjj"
        :style="{height:(93+StatusBarRpx)+'rpx',paddingTop:StatusBarRpx+'rpx', }">
        <view class='flex flex-wrap align-center justify-between searchResults_fd0_0_ijjj'>
          <text class='fu-iconfont2  searchResults_fd0_0_c0_ijjj' @tap.stop="handleJumpDiy" data-type="back"
            data-url="1">&#xE794;</text>
          <view class='flex flex-wrap align-center flex-sub searchResults_fd0_0_c1_ijjj'>
            <image class='searchResults_fd0_0_c1_c0_ijjj' mode="aspectFill" :src='STATIC_URL+"330.png"'></image>
            <benben-input class='flex-sub searchResults_fd0_0_c1_c1_ijjj' type="text" :placeholder="$t('用户昵称/ID账号')"
              confirm-type="done" :maxlength="-1" placeholder-style="color:#999;font-size:24rpx"
              @confirm="getsn82c450403a1eFunc()" v-model="keywords" />
          </view>
        </view>

      </view>
      <view :style="{height: (93+StatusBarRpx)+'rpx'}"></view>
      <!---flex布局flex布局开始-->
      <view class="flex flex-direction flex-wrap align-stretch benben-flex-layout searchResults_flex_1_ijjj">
        <template v-for='(item,key0) in dataList'>
          <view class='flex flex-wrap align-center searchResults_fd1_0_ijjj' :key='key0'
            :style="{background: item.sex==2?'url('+STATIC_URL+'338.png) no-repeat':'url('+STATIC_URL+'412.png) no-repeat',backgroundSize: '100% auto'}">
            <image class='searchResults_fd1_0_c0_ijjj' mode="aspectFill" :src='item.avatar'></image>
            <view class='flex flex-direction flex-wrap align-stretch flex-sub'>
              <view class='flex flex-wrap align-center justify-between searchResults_fd1_0_c1_c0_ijjj'>
                <text class='searchResults_fd1_0_c1_c0_c0_ijjj'>{{item.nickname}}</text>
                <view class='flex flex-wrap align-center' v-if=" item.is_online=='1'">
                  <image class='searchResults_fd1_0_c1_c0_c1_c0_ijjj' mode="aspectFill" :src='STATIC_URL+"333.png"'>
                  </image>
                  <text class='searchResults_fd1_0_c1_c0_c1_c1_ijjj'>{{$t('在线')}}</text>
                </view>
                <view class='flex flex-wrap align-center' v-if=" item.is_online!='1'">
                  <image class='searchResults_fd1_0_c1_c0_c1_c0_ijjj' mode="aspectFill" :src='STATIC_URL+"334.png"'>
                  </image>
                  <text class='searchResults_fd1_0_c1_c0_c1_c1_ijjj'>{{$t('忙碌')}}</text>
                </view>
              </view>
              <view class='flex flex-wrap align-center searchResults_fd1_0_c1_c1_ijjj'>
                <view class='flex flex-wrap align-center searchResults_fd1_0_c1_c1_c0_ijjj' v-if=" item.sex=='2'">
                  <image class='searchResults_fd1_0_c1_c1_c0_c0_ijjj' mode="aspectFill" :src='STATIC_URL+"339.png"'>
                  </image>
                  <text class='searchResults_fd1_0_c1_c1_c0_c1_ijjj'>{{item.age}}</text>
                </view>
                <template v-for='(child,key1) in item.freeinterestsandhobbies_tag_name'>
                  <view class='flex flex-wrap align-center searchResults_fd1_0_c1_c1_c0_ijjj' v-if=" item.sex=='2'"
                    :key='key1'>
                    <text class='searchResults_fd1_0_c1_c1_c0_c1_ijjj'>{{child}}</text>
                  </view>
                </template>

                <view class='flex flex-wrap align-center searchResults_fd1_0_c1_c1_c2_ijjj' v-if=" item.sex!='2'">
                  <image class='searchResults_fd1_0_c1_c1_c0_c0_ijjj' mode="aspectFill" :src='STATIC_URL+"340.png"'>
                  </image>
                  <text class='searchResults_fd1_0_c1_c1_c2_c1_ijjj'>{{item.age}}</text>
                </view>
                <template v-for='(child,key1) in item.freeinterestsandhobbies_tag_name'>
                  <view class='flex flex-wrap align-center searchResults_fd1_0_c1_c1_c3_ijjj' v-if=" item.sex!='2'"
                    :key='key1'>
                    <text class='searchResults_fd1_0_c1_c1_c3_c0_ijjj'>{{child}}</text>
                  </view>
                </template>

              </view>
              <view class='flex flex-wrap align-center'>
                <image class='searchResults_fd1_0_c1_c2_c0_ijjj' mode="aspectFill" :src='STATIC_URL+"335.png"'></image>
                <text class='searchResults_fd1_0_c1_c2_c1_ijjj'>{{item.good_order}}</text>
                <text class='searchResults_fd1_0_c1_c2_c2_ijjj'>｜</text>
                <text class='searchResults_fd1_0_c1_c2_c1_ijjj'>{{item.distance}}</text>
                <!-- <text class='searchResults_fd1_0_c1_c2_c1_ijjj'>km</text> -->
              </view>
            </view>
            <view class='flex flex-wrap align-center justify-center searchResults_fd1_0_c2_ijjj'
              :style="{background: item.sex==2?'url('+STATIC_URL+'341.png) no-repeat':'url('+STATIC_URL+'413.png) no-repeat',backgroundSize: '100% auto'}"
              @tap.stop="handleJumpDiy" data-type="navigateTo"
              :data-url="`/pages/homePage/userHomepage/userHomepage?aid=`+item.aid">
              <text class='searchResults_fd1_0_c2_c0_ijjj'>{{$t('找ta玩')}}</text>
            </view>
          </view>
        </template>
        <fu-empty :pagingListLoadedAll="pagingListLoadedAll" :pagingListNoListData="pagingListNoListData"
          :listDataLength="listDataLength" :isLoadInit="isLoadInit"></fu-empty>
      </view>

      <!---flex布局flex布局结束-->
      <benben-popup v-model="popupShow1765770244001" :mask="true" :mask-close-able="false" mode='center'>
        <!---删除弹窗flex布局开始-->
        <view class="flex flex-direction flex-wrap align-center searchResults_flex_2_ijjj">
          <text class='searchResults_fd2_0_ijjj'>{{$t('提示')}}</text>
          <text class='searchResults_fd2_1_ijjj'>{{$t('确认删除历史记录吗？')}}</text>
          <view class='flex flex-wrap align-center searchResults_fd2_2_ijjj'>
            <button class='searchResults_fd2_2_c0_ijjj' @tap.stop="popupShow1765770244001=false">{{$t('取消')}}</button>
            <button class='searchResults_fd2_2_c1_ijjj' @tap.stop="clearHistoryFunc()">{{$t('确认')}}</button>
          </view>
        </view>

        <!---删除弹窗flex布局结束-->

      </benben-popup>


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
        "popupShow1765770244001": false,
        "minixPagingListsApi": "",
        "pageingListApiMethod": "",
        "allowOnloadGetList": false,
        "keywords": "",
        "dataList": []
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
      let {
        keywords
      } = options
      if (keywords !== undefined) this.keywords = keywords
      this.getsn82c450403a1eFunc()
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
      //查询达人列表
      getsn82c450403a1eFunc() {
        this.minixPagingListsApi = global.apiUrls.post682c450403a1e;
        this.pageingListApiMethod = 'get';
        this.allowOnloadGetList = false;
        this.pagingListPostDataContent = {
          keywords: this.keywords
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
    background: #E7EFFC;
    background-size: 100% auto;

    .searchResults_flex_2_ijjj {
      background: #fff;
      width: 540rpx;
      border-radius: 16rpx 16rpx 16rpx 16rpx;

      .searchResults_fd2_0_ijjj {
        font-size: 36rpx;
        font-weight: 700;
        line-height: 32rpx;
        color: #333333;
        margin: 40rpx 0rpx 40rpx 0rpx;
      }

      .searchResults_fd2_1_ijjj {
        line-height: 52rpx;
        font-size: 32rpx;
        font-weight: 400;
        color: #333333;
        margin: 0rpx 32rpx 0rpx 32rpx;
        text-align: center;
      }

      .searchResults_fd2_2_ijjj {
        margin: 37rpx 0rpx 0rpx 0rpx;

        .searchResults_fd2_2_c0_ijjj {
          line-height: 110rpx;
          border-radius: 0rpx 0rpx 0rpx 16rpx;
          font-size: 32rpx;
          background: #fff;
          color: rgba(153, 153, 153, 1);
          border-top: 1px solid #eee;
          font-weight: 500;
          width: 270rpx;
        }

        .searchResults_fd2_2_c1_ijjj {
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

    .searchResults_flex_1_ijjj {
      padding: 38rpx 32rpx 0rpx 32rpx;

      .searchResults_fd1_0_ijjj {
        padding: 24rpx;
        // background: url(image-path('338.png')) no-repeat #FFF;
        // background-size: 100% auto;
        height: 204rpx;
        border-radius: 24rpx;
        position: relative;
        margin: 0rpx 0rpx 24rpx 0rpx;

        .searchResults_fd1_0_c0_ijjj {
          width: 156rpx;
          height: 156rpx;
          border-radius: 24rpx 24rpx 64rpx 24rpx;
          margin: 0rpx 24rpx 0rpx 0rpx;
        }

        .searchResults_fd1_0_c1_c0_ijjj {
          margin: 0rpx 0rpx 14rpx 0rpx;

          .searchResults_fd1_0_c1_c0_c0_ijjj {
            color: #333333;
            font-size: 32rpx;
            font-weight: 500;
          }
        }

        .searchResults_fd1_0_c1_c1_ijjj {
          margin: 0rpx 0rpx 22rpx 0rpx;

          .searchResults_fd1_0_c1_c1_c2_ijjj {
            border-radius: 8rpx 8rpx 8rpx 8rpx;
            background: rgba(28, 138, 250, 0.12);
            padding: 3rpx 9rpx 3rpx 9rpx;
            margin: 0rpx 12rpx 0rpx 0rpx;

            .searchResults_fd1_0_c1_c1_c2_c1_ijjj {
              color: #1C8AFA;
              font-size: 20rpx;
              font-weight: 400;
            }
          }

          .searchResults_fd1_0_c1_c1_c3_ijjj {
            border-radius: 8rpx 8rpx 8rpx 8rpx;
            background: #C0D5FB;
            padding: 3rpx 9rpx 3rpx 9rpx;
            margin: 0rpx 12rpx 0rpx 0rpx;

            .searchResults_fd1_0_c1_c1_c3_c0_ijjj {
              color: rgba(58, 93, 141, 1);
              font-size: 20rpx;
              font-weight: 400;
            }
          }
        }

        .searchResults_fd1_0_c1_c2_c0_ijjj {
          width: 24rpx;
          height: 24rpx;
          border-radius: 0rpx;
          margin: 0rpx 16rpx 0rpx 0rpx;
        }

        .searchResults_fd1_0_c1_c2_c2_ijjj {
          color: rgba(153, 153, 153, 1);
          font-size: 24rpx;
          font-weight: 500;
        }

        .searchResults_fd1_0_c2_ijjj {
          // background: url(image-path('341.png')) no-repeat;
          // background-size: 100% auto;
          width: 136rpx;
          height: 60rpx;
          position: absolute;
          right: 0rpx;
          bottom: 0rpx;

          .searchResults_fd1_0_c2_c0_ijjj {
            color: #FFFFFF;
            font-size: 26rpx;
            font-weight: 700;
          }
        }
      }
    }

    .searchResults_fd1_0_c1_c0_c1_c0_ijjj {
      width: 14rpx;
      height: 14rpx;
      border-radius: 0rpx;
      margin: 0rpx 16rpx 0rpx 0rpx;
    }

    .searchResults_fd1_0_c1_c0_c1_c1_ijjj {
      color: #999999;
      font-size: 22rpx;
      font-weight: 400;
    }

    .searchResults_fd1_0_c1_c1_c0_ijjj {
      border-radius: 8rpx 8rpx 8rpx 8rpx;
      background: rgba(248, 103, 157, 0.12);
      padding: 3rpx 9rpx 3rpx 9rpx;
      margin: 0rpx 12rpx 0rpx 0rpx;
    }

    .searchResults_fd1_0_c1_c1_c0_c0_ijjj {
      width: 18rpx;
      height: 18rpx;
      border-radius: 0rpx;
      margin: 0rpx 4rpx 0rpx 0rpx;
    }

    .searchResults_fd1_0_c1_c1_c0_c1_ijjj {
      color: #F8679D;
      font-size: 20rpx;
      font-weight: 400;
    }

    .searchResults_fd1_0_c1_c2_c1_ijjj {
      color: #333333;
      font-size: 24rpx;
      font-weight: 500;
    }

    .searchResults_flex_0_ijjj {
      width: 750rpx;
      height: 93rpx;
      overflow: hidden;
      z-index: 10;
      top: 0rpx;
      background: #E7EFFC;
      background-size: #eee;

      .searchResults_fd0_0_ijjj {
        padding: 0rpx 24rpx 0rpx 35rpx;
        line-height: 93rpx;

        .searchResults_fd0_0_c0_ijjj {
          font-size: 36rpx;
          font-weight: 500;
          color: #333;
          margin: 0rpx 34rpx 0rpx 0rpx;
        }

        .searchResults_fd0_0_c1_ijjj {
          height: 64rpx;
          background: #F6F7F9;
          background-size: 100% auto !important;
          border-radius: 32rpx 32rpx 32rpx 32rpx;
          padding: 0rpx 24rpx 0rpx 24rpx;
          font-size: 28rpx;
          font-weight: 400;
          color: #333;

          .searchResults_fd0_0_c1_c0_ijjj {
            width: 28rpx;
            height: 28rpx;
            border-radius: 0rpx;
            margin: 0rpx 16rpx 0rpx 0rpx;
          }

          .searchResults_fd0_0_c1_c1_ijjj {
            font-size: 24rpx;
            font-weight: 400;
            color: #333;
          }
        }
      }
    }
  }
</style>
