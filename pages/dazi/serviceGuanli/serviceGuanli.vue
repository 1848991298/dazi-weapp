<template>
  <page-body>
    <view class="page">
      <!-- #ifndef H5 -->
      <view class="flex benben-position-layout flex flex-wrap align-center serviceGuanli_flex_0_ijjj"
        :style="{height:(88+StatusBarRpx)+'rpx',paddingTop:StatusBarRpx+'rpx', }">
        <view class='flex flex-wrap align-center justify-between flex-sub serviceGuanli_fd0_0_ijjj'>
          <view class='flex flex-wrap align-center serviceGuanli_fd0_0_c0_ijjj' @tap.stop="handleJumpDiy"
            data-type="back" data-url="1">
            <text class='fu-iconfont2  serviceGuanli_fd0_0_c0_c0_ijjj'>&#xE794;</text>
          </view>
          <view class='flex flex-wrap align-stretch justify-center'>
            <text class='serviceGuanli_fd0_0_c1_c0_ijjj'>{{$t('服务管理')}}</text>
          </view>
          <view class='flex flex-wrap align-center justify-end serviceGuanli_fd0_0_c0_ijjj'>
          </view>
        </view>

      </view>
      <view :style="{height: (88+StatusBarRpx)+'rpx'}"></view>
      <!-- #endif -->

      <!---flex布局flex布局开始-->
      <view class="flex flex-direction flex-wrap align-stretch benben-flex-layout serviceGuanli_flex_1_ijjj">
        <view class="flex flex-direction align-stretch" v-for="(item,index) in dataInfo" :key="index">
          <view class='flex flex-wrap align-center'>
            <text class='serviceGuanli_fd1_1_c0_ijjj'>{{item.name}}</text>
          </view>
          <view class='flex flex-wrap align-center'>

            <view class='benben-swipe-action serviceGuanli_fd1_2_c0_ijjj'
              v-for="(val,idx) in item.list" :key="idx">
              <benben-swipe-action :auto='true' slide-type='right'>
                <view class='flex flex-direction flex-wrap align-stretch serviceGuanli_fd1_2_c0_c1_ijjj'>
                  <view class='flex flex-direction flex-wrap align-stretch'>
                    <view class='flex flex-wrap align-center justify-between serviceGuanli_fd1_2_c0_c1_c0_c0_ijjj'>
                      <text class='serviceGuanli_fd1_2_c0_c1_c0_c0_c0_ijjj'>{{val.freeserviceitems_service_name}}</text>
                      <benben-switch v-model="val.accept_status" default-color='#dcdfe6' color='#1EC34B' onloading-color='#ffffff'
                        offloading-color='#eeeeee' :disabled='false' :auto='true' size='72' @change="getlg84287d7a7486Func(val.accept_status,val.aid,0)">
                      </benben-switch>
                    </view>
                    <view class='flex flex-wrap align-center'>
                      <text class='serviceGuanli_fd1_2_c0_c1_c0_c1_c0_ijjj'>{{val.price}}</text>
                      <image class='serviceGuanli_fd1_2_c0_c1_c0_c1_c1_ijjj' mode="aspectFill"
                        :src='STATIC_URL+"345.png"'></image>
                      <text class='serviceGuanli_fd1_2_c0_c1_c0_c1_c2_ijjj'>{{$t('/小时')}}</text>
                    </view>
                  </view>
                </view>

                <template #additional>
                  <view class='flex flex-direction align-center justify-center serviceGuanli_fd1_2_c0_c0_ijjj'
                    @tap.stop="getlg84287d7a7486Func(val.accept_status,val.aid,1)">
                    <image class='serviceGuanli_fd1_2_c0_c0_c0_ijjj' mode="aspectFill" :src='STATIC_URL+"398.png"'>
                    </image>
                    <text class='serviceGuanli_fd1_2_c0_c0_c1_ijjj'>{{$t('删除')}}</text>
                  </view>

                </template>
              </benben-swipe-action>
            </view>
            <view class="" v-if="item.list.length==0" style="margin-bottom: 24rpx;">暂无项目</view>

          </view>
        </view>
        <view class='flex flex-wrap align-center serviceGuanli_fd1_0_ijjj'>
          <button class='serviceGuanli_fd1_0_c0_ijjj' @tap.stop="handleJumpDiy" data-type="navigateTo"
            :data-url="`/pages/dazi/addService/addService?daren_id=${daren_id}`">{{$t('添加服务')}}</button>
        </view>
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
        "dataInfo": [],
        "isSwitch": "1",
        "daren_id": "2",
        offlineList: [],
      };
    },
    computed: {

    },
    watch: {},
    onLoad(options) {
      let {
        daren_id
      } = options
      if (daren_id !== undefined) this.daren_id = daren_id
    },
    onUnload() {

    },
    onReady() {

    },
    onShow() {
      this.getss84286d6245e9Func()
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


      //查询关联项目
      async getss84286d6245e9Func() {

        //请求方法
        //数据验证


        let data6842846de3c86 = await this.$api.post(global.apiUrls.post684286d6245e9, {
          freeexpertlist_id: this.daren_id,
        });

        if (data6842846de3c86.data.code != 1) {
          this.$message.info(data6842846de3c86.data.msg);
          return
        }
        let info6842846de3c86 = data6842846de3c86.data;
        this.dataInfo = info6842846de3c86.data

      },
      //编辑关联项目
      async getlg84287d7a7486Func(Jiedan, aid, is_del) {
        console.log('Jiedan',Jiedan);
        if(is_del==1){
          Jiedan = ''
        }
        //请求方法
        //数据验证


        let data684287d7a7486 = await this.$api.post(global.apiUrls.post684287d7a7486, {
          is_del: is_del,
          accept_status: Jiedan,
          aid: aid
        });

        if (data684287d7a7486.data.code != 1) {
          this.$message.info(data684287d7a7486.data.msg);
          return
        }
        let info684287d7a7486 = data684287d7a7486.data;
        this.getss84286d6245e9Func()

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
    background: #FAFAFA;
    background-size: 100% auto;

    .serviceGuanli_flex_1_ijjj {
      padding: 40rpx 32rpx 32rpx 32rpx;

      .serviceGuanli_fd1_0_ijjj {
        background: #FAFAFA;
        background-size: 100% auto;
        width: 100%;
        position: fixed;
        left: 0rpx;
        bottom: calc(0rpx + var(--benben-window-bottom, 0px));
        padding: 0rpx 0rpx 64rpx 32rpx;

        .serviceGuanli_fd1_0_c0_ijjj {
          border-radius: 44rpx;
          width: 686rpx;
          line-height: 88rpx;
          font-size: 32rpx;
          background: #1B8BFA;
          color: #FFFFFF;
          height: 88rpx;
          font-weight: 500;
        }
      }

      .serviceGuanli_fd1_1_c0_ijjj {
        color: #333333;
        font-size: 32rpx;
        font-weight: 700;
        margin: 0rpx 0rpx 24rpx 0rpx;
      }

      .serviceGuanli_fd1_2_c0_ijjj {
        margin: 0rpx 0rpx 24rpx 0rpx;

        .serviceGuanli_fd1_2_c0_c0_ijjj {
          background: #F6E2E1;
          background-size: 100% auto;
          height: 169rpx;
          border-radius: 16rpx 16rpx 16rpx 16rpx;
          width: 156rpx;

          .serviceGuanli_fd1_2_c0_c0_c0_ijjj {
            width: 56rpx;
            height: 56rpx;
            border-radius: 0rpx;
            margin: 0rpx 0rpx 4rpx 0rpx;
          }

          .serviceGuanli_fd1_2_c0_c0_c1_ijjj {
            text-align: center;
            color: #FD513D;
            font-size: 24rpx;
            font-weight: 400;
          }
        }

        .serviceGuanli_fd1_2_c0_c1_ijjj {
          background: rgba(255, 255, 255, 1);
          height: 200rpx;
          border-radius: 24rpx;
          padding: 32rpx 24rpx 32rpx 24rpx;

          .serviceGuanli_fd1_2_c0_c1_c0_c0_ijjj {
            margin: 0rpx 0rpx 26rpx 0rpx;

            .serviceGuanli_fd1_2_c0_c1_c0_c0_c0_ijjj {
              color: #333333;
              font-size: 32rpx;
              font-weight: 500;
            }
          }

          .serviceGuanli_fd1_2_c0_c1_c0_c1_c0_ijjj {
            color: #FE6718;
            font-size: 36rpx;
            font-weight: 700;
          }

          .serviceGuanli_fd1_2_c0_c1_c0_c1_c1_ijjj {
            width: 28rpx;
            height: 28rpx;
            border-radius: 0rpx;
            margin: 0rpx 8rpx 0rpx 8rpx;
          }

          .serviceGuanli_fd1_2_c0_c1_c0_c1_c2_ijjj {
            color: #110B22;
            font-size: 22rpx;
            font-weight: 400;
          }
        }
      }
    }

    .serviceGuanli_flex_0_ijjj {
      width: 750rpx;
      height: 88rpx;
      overflow: hidden;
      z-index: 10;
      top: 0rpx;
      background: #fff;
      background-size: 100% auto !important;

      .serviceGuanli_fd0_0_ijjj {
        padding: 0rpx 32rpx 0rpx 32rpx;

        .serviceGuanli_fd0_0_c1_c0_ijjj {
          font-size: 36rpx;
          font-weight: 700;
          color: #333333;
          line-height: 50rpx;
        }
      }
    }

    .serviceGuanli_fd0_0_c0_ijjj {
      width: 120rpx;

      .serviceGuanli_fd0_0_c0_c0_ijjj {
        font-size: 36rpx;
        color: #333;
      }
    }
  }
</style>
