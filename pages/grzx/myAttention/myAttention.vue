<template>
  <page-body>
    <view class="page">
      <!-- #ifndef H5 -->
      <view class="flex benben-position-layout flex flex-wrap align-center myCollections_flex_0_ijjj"
        :style="{height:(88+StatusBarRpx)+'rpx',paddingTop:StatusBarRpx+'rpx', }">
        <view class='flex flex-wrap align-center justify-between flex-sub myCollections_fd0_0_ijjj'>
          <view class='flex flex-wrap align-center myCollections_fd0_0_c0_ijjj' @tap.stop="handleJumpDiy"
            data-type="back" data-url="1">
            <text class='fu-iconfont2  myCollections_fd0_0_c0_c0_ijjj'>&#xE794;</text>
          </view>
          <view class='flex flex-wrap align-stretch justify-center'>
            <text class='myCollections_fd0_0_c1_c0_ijjj'>{{type==1?'我的关注':'我的粉丝'}}</text>
          </view>
          <view class='flex flex-wrap align-center justify-end myCollections_fd0_0_c0_ijjj'>
          </view>
        </view>

      </view>
      <view :style="{height: (88+StatusBarRpx)+'rpx'}"></view>
      <!-- #endif -->

      <!---flex布局flex布局开始-->
      <view class="flex flex-direction flex-wrap align-stretch benben-flex-layout myCollections_flex_1_ijjj">
        <template v-for='(item,key0) in dataList'>
          <view class='flex flex-wrap align-center myCollections_fd1_0_ijjj' :key='key0'
            :style="{background: item.expert_info.sex==2?'url('+STATIC_URL+'338.png) no-repeat':'url('+STATIC_URL+'412.png) no-repeat',backgroundSize: '100% auto'}">
            <image class='myCollections_fd1_0_c0_ijjj' mode="aspectFill" :src='item.expert_info.avatar'></image>
            <view class='flex flex-direction flex-wrap align-stretch flex-sub'>
              <view class='flex flex-wrap align-center justify-between myCollections_fd1_0_c1_c0_ijjj'>
                <text class='myCollections_fd1_0_c1_c0_c0_ijjj'>{{item.expert_info.nickname}}</text>
                <view class='flex flex-wrap align-center' v-if=" item.expert_info.is_online=='1'">
                  <image class='myCollections_fd1_0_c1_c0_c1_c0_ijjj' mode="aspectFill" :src='STATIC_URL+"333.png"'>
                  </image>
                  <text class='myCollections_fd1_0_c1_c0_c1_c1_ijjj'>{{$t('在线')}}</text>
                </view>
                <view class='flex flex-wrap align-center' v-if=" item.expert_info.is_online!='1'">
                  <image class='myCollections_fd1_0_c1_c0_c1_c0_ijjj' mode="aspectFill" :src='STATIC_URL+"334.png"'>
                  </image>
                  <text class='myCollections_fd1_0_c1_c0_c1_c1_ijjj'>{{$t('忙碌')}}</text>
                </view>
              </view>
              <view class='flex flex-wrap align-center myCollections_fd1_0_c1_c1_ijjj'>
                <view class='flex flex-wrap align-center myCollections_fd1_0_c1_c1_c0_ijjj' v-if=" item.expert_info.sex=='2'">
                  <image class='myCollections_fd1_0_c1_c1_c0_c0_ijjj' mode="aspectFill" :src='STATIC_URL+"339.png"'>
                  </image>
                  <text class='myCollections_fd1_0_c1_c1_c0_c1_ijjj'>{{item.expert_info.age}}</text>
                </view>
                <template v-for='(child,key1) in item.expert_info.freeinterestsandhobbies_tag_name'>
                  <view class='flex flex-wrap align-center myCollections_fd1_0_c1_c1_c0_ijjj' v-if=" item.expert_info.sex=='2'"
                    :key='key1'>
                    <text class='myCollections_fd1_0_c1_c1_c0_c1_ijjj'>{{child}}</text>
                  </view>
                </template>

                <view class='flex flex-wrap align-center myCollections_fd1_0_c1_c1_c2_ijjj' v-if=" item.expert_info.sex!='2'">
                  <image class='myCollections_fd1_0_c1_c1_c0_c0_ijjj' mode="aspectFill" :src='STATIC_URL+"340.png"'>
                  </image>
                  <text class='myCollections_fd1_0_c1_c1_c2_c1_ijjj'>{{item.expert_info.age}}</text>
                </view>
                <template v-for='(child,key1) in item.expert_info.freeinterestsandhobbies_tag_name'>
                  <view class='flex flex-wrap align-center myCollections_fd1_0_c1_c1_c3_ijjj' v-if=" item.expert_info.sex!='2'"
                    :key='key1'>
                    <text class='myCollections_fd1_0_c1_c1_c3_c0_ijjj'>{{child}}</text>
                  </view>
                </template>

              </view>
              <view class='flex flex-wrap align-center'>
                <image class='myCollections_fd1_0_c1_c2_c0_ijjj' mode="aspectFill" :src='STATIC_URL+"335.png"'></image>
                <text class='myCollections_fd1_0_c1_c2_c1_ijjj'>{{item.expert_info.good_order}}</text>
                <text class='myCollections_fd1_0_c1_c2_c2_ijjj'>｜</text>
                <text class='myCollections_fd1_0_c1_c2_c1_ijjj'>{{item.expert_info.distance}}</text>
                <!-- <text class='myCollections_fd1_0_c1_c2_c1_ijjj'>km</text> -->
              </view>
            </view>
            <view class='flex flex-wrap align-center justify-center myCollections_fd1_0_c2_ijjj'
              :style="{background: item.gender==2?'url('+STATIC_URL+'341.png) no-repeat':'url('+STATIC_URL+'413.png) no-repeat',backgroundSize: '100% auto'}"
              @tap.stop="handleJumpDiy" data-type="navigateTo"
              :data-url="`/pages/homePage/userHomepage/userHomepage?aid=`+item.expert_info.aid">
              <text class='myCollections_fd1_0_c2_c0_ijjj'>{{$t('找ta玩')}}</text>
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
        "keywords": "",
        "dataList": [],
        lat: '',
        lng: '',
        type: 1, //1关注2粉丝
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
      },
      userInfo: {
        get() {
          return this.$store.state.userInfo
        },
        set(value) {
          this.$store.commit('updateUserInfo', value)
        },
      }
    },
    watch: {},
    onLoad(options) {
      let {
        keywords,
        type
      } = options
      if (keywords !== undefined) this.keywords = keywords
      if (type !== undefined) this.type = type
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
      //查询收藏列表
      getsn82c450403a1eFunc() {
        this.minixPagingListsApi = global.apiUrls.post6445e6e941710;
        this.pageingListApiMethod = 'post';
        this.allowOnloadGetList = false;
        this.pagingListPostDataContent = {
          lng: this.lng,
          lat: this.lat,
          type: this.type,
          user_id: this.userInfo.user_id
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

    .myCollections_flex_1_ijjj {
      padding: 38rpx 32rpx 0rpx 32rpx;

      .myCollections_fd1_0_ijjj {
        padding: 24rpx;
        // background: url(image-path('338.png')) no-repeat #FFF;
        // background-size: 100% auto;
        height: 204rpx;
        border-radius: 24rpx;
        position: relative;
        margin: 0rpx 0rpx 24rpx 0rpx;

        .myCollections_fd1_0_c0_ijjj {
          width: 156rpx;
          height: 156rpx;
          border-radius: 24rpx 24rpx 64rpx 24rpx;
          margin: 0rpx 24rpx 0rpx 0rpx;
        }

        .myCollections_fd1_0_c1_c0_ijjj {
          margin: 0rpx 0rpx 14rpx 0rpx;

          .myCollections_fd1_0_c1_c0_c0_ijjj {
            color: #333333;
            font-size: 32rpx;
            font-weight: 500;
          }
        }

        .myCollections_fd1_0_c1_c1_ijjj {
          margin: 0rpx 0rpx 22rpx 0rpx;

          .myCollections_fd1_0_c1_c1_c2_ijjj {
            border-radius: 8rpx 8rpx 8rpx 8rpx;
            background: rgba(28, 138, 250, 0.12);
            padding: 3rpx 9rpx 3rpx 9rpx;
            margin: 0rpx 12rpx 0rpx 0rpx;

            .myCollections_fd1_0_c1_c1_c2_c1_ijjj {
              color: #1C8AFA;
              font-size: 20rpx;
              font-weight: 400;
            }
          }

          .myCollections_fd1_0_c1_c1_c3_ijjj {
            border-radius: 8rpx 8rpx 8rpx 8rpx;
            background: #C0D5FB;
            padding: 3rpx 9rpx 3rpx 9rpx;
            margin: 0rpx 12rpx 0rpx 0rpx;

            .myCollections_fd1_0_c1_c1_c3_c0_ijjj {
              color: rgba(58, 93, 141, 1);
              font-size: 20rpx;
              font-weight: 400;
            }
          }
        }

        .myCollections_fd1_0_c1_c2_c0_ijjj {
          width: 24rpx;
          height: 24rpx;
          border-radius: 0rpx;
          margin: 0rpx 16rpx 0rpx 0rpx;
        }

        .myCollections_fd1_0_c1_c2_c2_ijjj {
          color: rgba(153, 153, 153, 1);
          font-size: 24rpx;
          font-weight: 500;
        }

        .myCollections_fd1_0_c2_ijjj {
          // background: url(image-path('341.png')) no-repeat;
          // background-size: 100% auto;
          width: 136rpx;
          height: 60rpx;
          position: absolute;
          right: 0rpx;
          bottom: 0rpx;

          .myCollections_fd1_0_c2_c0_ijjj {
            color: #FFFFFF;
            font-size: 26rpx;
            font-weight: 700;
          }
        }
      }
    }

    .myCollections_fd1_0_c1_c0_c1_c0_ijjj {
      width: 14rpx;
      height: 14rpx;
      border-radius: 0rpx;
      margin: 0rpx 16rpx 0rpx 0rpx;
    }

    .myCollections_fd1_0_c1_c0_c1_c1_ijjj {
      color: #999999;
      font-size: 22rpx;
      font-weight: 400;
    }

    .myCollections_fd1_0_c1_c1_c0_ijjj {
      border-radius: 8rpx 8rpx 8rpx 8rpx;
      background: rgba(248, 103, 157, 0.12);
      padding: 3rpx 9rpx 3rpx 9rpx;
      margin: 0rpx 12rpx 0rpx 0rpx;
    }

    .myCollections_fd1_0_c1_c1_c0_c0_ijjj {
      width: 18rpx;
      height: 18rpx;
      border-radius: 0rpx;
      margin: 0rpx 4rpx 0rpx 0rpx;
    }

    .myCollections_fd1_0_c1_c1_c0_c1_ijjj {
      color: #F8679D;
      font-size: 20rpx;
      font-weight: 400;
    }

    .myCollections_fd1_0_c1_c2_c1_ijjj {
      color: #333333;
      font-size: 24rpx;
      font-weight: 500;
    }

    .myCollections_flex_0_ijjj {
      width: 750rpx;
      height: 88rpx;
      overflow: hidden;
      z-index: 10;
      top: 0rpx;
      background: #E7EFFC;
      background-size: 100% auto !important;

      .myCollections_fd0_0_ijjj {
        padding: 0rpx 32rpx 0rpx 32rpx;

        .myCollections_fd0_0_c1_c0_ijjj {
          font-size: 36rpx;
          font-weight: 700;
          color: #333333;
          line-height: 50rpx;
        }
      }
    }

    .myCollections_fd0_0_c0_ijjj {
      width: 120rpx;

      .myCollections_fd0_0_c0_c0_ijjj {
        font-size: 36rpx;
        color: #333;
      }
    }
  }
</style>
