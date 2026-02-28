<template>
  <page-body>
    <view class="page">
      <view class="flex benben-position-layout flex flex-wrap align-center masterAce_flex_0_ijjj"
        :style="{height:(88+StatusBarRpx)+'rpx',paddingTop:StatusBarRpx+'rpx', }">
        <view class='flex flex-wrap align-center justify-between flex-sub masterAce_fd0_0_ijjj'>
          <view class='flex flex-wrap align-center'>
            <text class='masterAce_fd0_0_c0_c0_ijjj'>{{$t('接单状态')}}</text>
            <benben-switch class='masterAce_fd0_0_c0_c1_ijjj' default-color='#dcdfe6' color='#007aff' v-model="dataInfo.is_online"
              onloading-color='#ffffff' offloading-color='#eeeeee' :disabled='false' :auto='true' size='58' @change="saveFunc">
            </benben-switch>
          </view>
          <view class='flex flex-wrap align-stretch justify-center'>
          </view>
          <view class='flex flex-wrap align-center justify-end masterAce_fd0_0_c2_ijjj'>
          </view>
        </view>

      </view>
      <view :style="{height: (88+StatusBarRpx)+'rpx'}"></view>
      <!---flex布局flex布局开始-->
      <view class="flex flex-direction flex-wrap align-stretch benben-flex-layout masterAce_flex_1_ijjj">
        <view class='flex align-center justify-between masterAce_fd1_0_ijjj' @tap.stop="handleJumpDiy"
          data-type="navigateTo" :data-url="`/pages/grzx/editInfo/editInfo?aid=${expert_id}`">
          <view class='flex align-center'>
            <image class='masterAce_fd1_0_c0_c0_ijjj' mode="aspectFill" :src='dataInfo.avatar'></image>
            <view class='flex flex-direction flex-wrap align-start'>
              <text class='masterAce_fd1_0_c0_c1_c0_ijjj'>{{dataInfo.nickname}}</text>
              <view class='flex flex-wrap align-center' style="width: 300rpx;">
                <text class='masterAce_fd1_0_c0_c1_c1_c0_ijjj '>ID：{{dataInfo.identification}}</text>
                <image class='masterAce_fd1_0_c0_c1_c1_c1_ijjj' mode="aspectFill" :src='STATIC_URL+"343.png"'
                  @tap.stop="copyText(dataInfo.identification)"></image>
              </view>
            </view>
          </view>
          <view class='flex flex-wrap align-center masterAce_fd1_0_c1_ijjj' @tap.stop="handleJumpDiy"
            data-type="switchTab" :data-url="`/pages/tabBar/mine/mine`">
            <text class='masterAce_fd1_0_c1_c0_ijjj'>{{$t('切换用户')}}</text>
            <image class='masterAce_fd1_0_c1_c1_ijjj' mode="aspectFill" :src='STATIC_URL+"368.png"'></image>
          </view>
        </view>
        <view class='flex flex-direction flex-wrap align-stretch masterAce_fd1_1_ijjj'>
          <view class='flex flex-wrap align-center justify-center'
            @tap.stop="handleJumpDiy" data-type="navigateTo" :data-url="`/pages/qbgl/myShouyi/myShouyi`">
            <view class='flex flex-direction flex-wrap align-center'>
              <text class='masterAce_fd1_1_c0_c0_c0_ijjj'>{{$t('总余额')}}</text>
              <view class='flex flex-wrap align-center'>
                <text class='masterAce_fd1_1_c0_c0_c1_c0_ijjj'>{{moneyInfo.withdrawal_money}}</text>
                <text class='masterAce_fd1_1_c0_c0_c1_c1_ijjj'>{{$t('钻石')}}</text>
              </view>
            </view>
          </view>
          <view class='flex flex-wrap align-center justify-between masterAce_fd1_1_c1_ijjj'>
            <view class='flex flex-wrap align-center masterAce_fd1_1_c1_c0_ijjj'>
              <text class='masterAce_fd1_1_c1_c0_c0_ijjj'>{{$t('今日订单：')}}</text>
              <text class='masterAce_fd1_1_c1_c0_c1_ijjj'>{{tongjiNum.today_order}}</text>
            </view>
            <view class='flex flex-wrap align-center'>
              <text class='masterAce_fd1_1_c1_c1_c0_ijjj'>{{$t('预计到账：')}}</text>
              <text class='masterAce_fd1_1_c1_c0_c0_ijjj'>{{moneyInfo.freeze_money}}</text>
              <text class='masterAce_fd1_1_c1_c1_c2_ijjj'>{{$t('钻石')}}</text>
            </view>
          </view>
        </view>
        <view class='flex flex-direction flex-wrap align-stretch'>
          <view class='flex flex-wrap align-center justify-between masterAce_fd1_2_c0_ijjj'>
            <text class='masterAce_fd1_2_c0_c0_ijjj'>{{$t('项目管理')}}</text>
            <view class='flex flex-wrap align-center' @tap.stop="handleJumpDiy" data-type="navigateTo"
              :data-url="`/pages/dazi/serviceGuanli/serviceGuanli?daren_id=${expert_id}`">
              <text class='masterAce_fd1_2_c0_c1_c0_ijjj'>{{$t('全部>')}}</text>
            </view>
          </view>
          <view class='flex flex-direction flex-wrap align-stretch justify-between masterAce_fd1_2_c1_ijjj'>
            <view class='flex flex-wrap align-center masterAce_fd1_2_c0_ijjj'>
              <text class='masterAce_fd1_2_c1_c0_c0_ijjj'>{{$t('线上项目')}}</text>
            </view>
            <view class='flex flex-wrap align-center justify-between'>
              <template v-for='(item,key0) in dataInfo.freeserviceitems_service_name'>
                <view class='flex align-center masterAce_fd1_2_c1_c1_c0_ijjj' v-if=" key0<'2' && item.service_type==1" :key='key0'>
                  <image class='masterAce_fd1_2_c1_c1_c0_c0_ijjj' mode="aspectFill" :src='item.service_thumb'></image>
                  <view class='flex flex-direction flex-wrap align-start'>
                    <text class='masterAce_fd1_2_c1_c1_c0_c1_c0_ijjj'>{{item. service_name}}</text>
                    <view class='flex flex-wrap align-center'>
                      <text class='masterAce_fd1_2_c1_c1_c0_c1_c1_c0_ijjj'>{{item. price}}</text>
                      <image class='masterAce_fd1_2_c1_c1_c0_c1_c1_c1_ijjj' mode="aspectFit"
                        :src='STATIC_URL+"345.png"'></image>
                      <text class='masterAce_fd1_2_c1_c1_c0_c1_c1_c2_ijjj'>{{$t('/小时')}}</text>
                    </view>
                  </view>
                </view>
              </template>

            </view>
          </view>
          <view class='flex flex-direction flex-wrap align-stretch justify-between masterAce_fd1_2_c1_ijjj'>
            <view class='flex flex-wrap align-center masterAce_fd1_2_c0_ijjj'>
              <text class='masterAce_fd1_2_c1_c0_c0_ijjj'>{{$t('线下项目')}}</text>
            </view>
            <view class='flex flex-wrap align-center justify-between'>
              <template v-for='(item,key0) in dataInfo.freeserviceitems_service_name'>
                <view class='flex align-center masterAce_fd1_2_c1_c1_c0_ijjj' v-if=" key0<'2' && item.service_type==2" :key='key0'>
                  <image class='masterAce_fd1_2_c1_c1_c0_c0_ijjj' mode="aspectFill" :src='item.service_thumb'></image>
                  <view class='flex flex-direction flex-wrap align-start'>
                    <text class='masterAce_fd1_2_c1_c1_c0_c1_c0_ijjj'>{{item. service_name}}</text>
                    <view class='flex flex-wrap align-center'>
                      <text class='masterAce_fd1_2_c1_c1_c0_c1_c1_c0_ijjj'>{{item. price}}</text>
                      <image class='masterAce_fd1_2_c1_c1_c0_c1_c1_c1_ijjj' mode="aspectFit"
                        :src='STATIC_URL+"345.png"'></image>
                      <text class='masterAce_fd1_2_c1_c1_c0_c1_c1_c2_ijjj'>{{$t('/小时')}}</text>
                    </view>
                  </view>
                </view>
              </template>

            </view>
          </view>
        </view>
        <view class='flex flex-wrap align-center justify-between masterAce_fd1_3_ijjj' @tap.stop="handleJumpDiy"
          data-type="navigateTo" :data-url="`/pages/dazi/orderList/orderList?daren_id=${expert_id}`">
          <text class='masterAce_fd1_2_c0_c0_ijjj'>{{$t('我的订单')}}</text>
          <text class='masterAce_fd1_3_c1_ijjj'>{{$t('点击查看>')}}</text>
        </view>
        <view class='flex flex-direction flex-wrap align-stretch masterAce_fd1_4_ijjj'>
          <view class='flex flex-wrap align-center masterAce_fd1_4_c0_ijjj'>
            <text class='masterAce_fd1_4_c0_c0_ijjj'>{{$t('其他功能')}}</text>
          </view>
          <view class='flex flex-wrap align-center justify-between'>
            <view class='flex flex-direction flex-wrap align-center masterAce_fd1_4_c1_c0_ijjj'
              @tap.stop="handleJumpDiy" data-type="navigateTo" :data-url="`/pages/dazi/myNews/myNews`">
              <image class='masterAce_fd1_4_c1_c0_c0_ijjj' mode="aspectFit" :src='STATIC_URL+"244.png"'></image>
              <text class='masterAce_fd1_4_c1_c0_c1_ijjj'>{{$t('消息')}}</text>
            </view>

            <view class='flex flex-direction flex-wrap align-center masterAce_fd1_4_c1_c0_ijjj'
              @tap.stop="handleJumpDiy" data-type="navigateTo" :data-url="`/pages/qbgl/myShouyi/myShouyi`">
              <image class='masterAce_fd1_4_c1_c0_c0_ijjj' mode="aspectFit" :src='STATIC_URL+"247.png"'></image>
              <text class='masterAce_fd1_4_c1_c0_c1_ijjj'>{{$t('余额提现')}}</text>
            </view>
            <view class='flex flex-direction flex-wrap align-center masterAce_fd1_4_c1_c0_ijjj'
              @tap.stop="handleJumpDiy" data-type="navigateTo" :data-url="`/pages/grzx/editInfo/editInfo?aid=`+expert_id">
              <image class='masterAce_fd1_4_c1_c0_c0_ijjj' mode="aspectFit" :src='STATIC_URL+"245.png"'></image>
              <text class='masterAce_fd1_4_c1_c0_c1_ijjj'>{{$t('编辑资料')}}</text>
            </view>
            <view class='flex flex-direction flex-wrap align-center masterAce_fd1_4_c1_c0_ijjj'
              @tap.stop="handleJumpDiy" data-type="navigateTo"
              :data-url="`/pages/xtsz1750323204/CancelAccount/CancelAccount`">
              <image class='masterAce_fd1_4_c1_c0_c0_ijjj' mode="aspectFit" :src='STATIC_URL+"248.png"'></image>
              <text class='masterAce_fd1_4_c1_c0_c1_ijjj'>{{$t('注销搭子')}}</text>
            </view>
          </view>
        </view>
      </view>

      <!---flex布局flex布局结束-->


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
        /** expert_id【达人id】 **/
        "expert_id": "",
        /** skill【才艺技能】
         *   follows【关注数量】
         *   fans【粉丝数量】
         *   userlevel_id【会员级别】
         *   service_item_count【服务项目数量】
         *   freeplaymatelevel_name【级别】
         *   order_count【接单量】
         *   good_order【好评率】
         *   distance【距离】
         *   freeplaymatelevel_id【陪玩师等级ID】
         *   freeplaymatelevel_level【等级】
         *   city_lng【经度】
         *   city_lat【纬度】
         *   city_address【详细地址】
         *   city_district【区】
         *   city_city【市】
         *   city_province【省】
         *   user_id【会员列表ID】
         *   member_id【企业id】
         *   is_del【是否删除】
         *   sort【排序】
         *   status【状态】
         *   create_time【创建时间】
         *   update_time【更新时间】
         *   city【接单城市】
         *   is_online【在线状态】
         *   reception_crowd【接待人群】
         *   intro【简介】
         *   weight【体重】
         *   height【身高】
         *   age【年龄】
         *   sex【性别】
         *   album【照片墙】
         *   avatar【达人头像】
         *   nickname【达人昵称】
         *   user_nickname【昵称】
         *   freeinterestsandhobbies_tag_name【兴趣爱好标签】
         *   identification【达人标识】
         *   freeserviceitems_service_name【服务项目】
         *   create_id【创建人】
         *   aid【ID】 **/
        "dataInfo": {
          "aid": "",
          "create_id": "",
          "freeserviceitems_service_name": [],
          "identification": "",
          "freeinterestsandhobbies_tag_name": [],
          "user_nickname": "",
          "nickname": "",
          "avatar": "",
          "album": [],
          "sex": "",
          "age": "",
          "height": "",
          "weight": "",
          "intro": "",
          "reception_crowd": "",
          "is_online": "",
          "city": "",
          "update_time": "",
          "create_time": "",
          "status": "",
          "sort": "",
          "is_del": "",
          "member_id": "",
          "user_id": "",
          "freeserviceitems_id": "",
          "freeinterestsandhobbies_id": "",
          "city_province": "",
          "city_city": "",
          "city_district": "",
          "city_address": "",
          "city_lat": "",
          "city_lng": "",
          "freeplaymatelevel_level": "",
          "freeplaymatelevel_id": "",
          "distance": "",
          "good_order": "",
          "order_count": 0,
          "freeplaymatelevel_name": "",
          "service_item_count": "",
          "userlevel_id": "",
          "fans": "",
          "follows": "",
          "skill": ""
        },
        moneyInfo: {},
        tongjiNum: {},
      };
    },
    computed: {

    },
    watch: {},
    onLoad(options) {
      this.getxrc78c4772da97Func()
    },
    onUnload() {

    },
    onReady() {

    },
    onShow() {
      this.getuy36d04052bb00Func()
      this.getTodayOrder()
      this.getoi82c452064f97Func()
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

      //达人分销今日订单
      async getTodayOrder() {
        //请求方法
        //数据验证


        let data68525afbe32bc = await this.$api.dbPost(global.apiUrls.post6856713518dc8);
        if (!data68525afbe32bc) return
        if (data68525afbe32bc.data.code != 1) {
          this.$message.info(data68525afbe32bc.data.msg);
          return
        }
        let info68525afbe32bc = data68525afbe32bc.data;
        this.tongjiNum = info68525afbe32bc.data

      },
      //保存
      async saveFunc() {
        //请求方法
        //数据验证


        let data68525afbe32bc = await this.$api.dbPost(global.apiUrls.post68525afbe32bc, {
          is_online: this.dataInfo.is_online,
          aid: this.expert_id
        });
        if (!data68525afbe32bc) return
        if (data68525afbe32bc.data.code != 1) {
          this.$message.info(data68525afbe32bc.data.msg);
          return
        }
        let info68525afbe32bc = data68525afbe32bc.data;

      },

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
        this.moneyInfo = infodataInfo.data

      },
      //个人中心-获取会员详细信息
      async getxrc78c4772da97Func() {
        //请求方法
        //数据验证


        let dataexpert_id = await this.$api.get(global.apiUrls.post5c78c4772da97, {

        });

        if (dataexpert_id.data.code != 1) {
          this.$message.info(dataexpert_id.data.msg);
          return
        }
        let infoexpert_id = dataexpert_id.data;
        this.expert_id = infoexpert_id.data.expert_id

        this.getoi82c452064f97Func()
      },
      //查询达人详情
      async getoi82c452064f97Func() {
        //请求方法
        //数据验证


        let datadataInfo = await this.$api.get(global.apiUrls.post682c452064f97, {
          aid: this.expert_id
        });

        if (datadataInfo.data.code != 1) {
          this.$message.info(datadataInfo.data.msg);
          return
        }
        let infodataInfo = datadataInfo.data;
        this.dataInfo = infodataInfo.data

      }
    }
  };
</script>
<style lang="scss" scoped>
  .page {
    width: 100vw;
    overflow-x: hidden;
    min-height: calc(100vh - var(--benben-window-bottom, 0px));
    background: url(image-path('367.png')) no-repeat #E7EFFC;
    background-size: 100% auto;

    .masterAce_flex_1_ijjj {
      padding: 68rpx 32rpx 0rpx 32rpx;

      .masterAce_fd1_0_ijjj {
        margin: 0rpx 0rpx 36rpx 0rpx;

        .masterAce_fd1_0_c0_c0_ijjj {
          width: 128rpx;
          height: 128rpx;
          border-radius: 64rpx;
          margin: 0rpx 24rpx 0rpx 0rpx;
        }

        .masterAce_fd1_0_c0_c1_c0_ijjj {
          color: #333333;
          font-size: 32rpx;
          font-weight: 500;
          margin: 0rpx 0rpx 16rpx 0rpx;
          max-width: 400rpx;
        }

        .masterAce_fd1_0_c0_c1_c1_c0_ijjj {
          color: #333333;
          font-size: 24rpx;
          font-weight: 500;
        }

        .masterAce_fd1_0_c0_c1_c1_c1_ijjj {
          width: 24rpx;
          height: 24rpx;
          border-radius: 0rpx;
          margin: 0rpx 0rpx 0rpx 12rpx;
        }

        .masterAce_fd1_0_c1_ijjj {
          padding: 13rpx 21rpx 14rpx 21rpx;
          border: 1px solid rgba(27, 139, 250, 1);
          border-radius: 32rpx;

          .masterAce_fd1_0_c1_c0_ijjj {
            font-size: 26rpx;
            font-weight: 500;
            color: rgba(27, 139, 250, 1);
          }

          .masterAce_fd1_0_c1_c1_ijjj {
            width: 24rpx;
            height: 24rpx;
            border-radius: 0rpx;
            margin: 0rpx 0rpx 0rpx 10rpx;
          }
        }
      }

      .masterAce_fd1_1_ijjj {
        background: url(image-path('394.png')) no-repeat;
        background-size: 100% auto;
        padding: 36rpx 24rpx 25rpx 24rpx;
        margin: 0rpx 0rpx 32rpx 0rpx;

        .masterAce_fd1_1_c0_c0_c0_ijjj {
          color: #333333;
          font-size: 28rpx;
          font-weight: 500;
          margin: 0rpx 0rpx 20rpx 0rpx;
        }

        .masterAce_fd1_1_c0_c0_c1_c0_ijjj {
          color: #333333;
          font-size: 48rpx;
          font-weight: 500;
        }

        .masterAce_fd1_1_c0_c0_c1_c1_ijjj {
          color: #333333;
          font-size: 28rpx;
          font-weight: 500;
          margin: 0rpx 0rpx 0rpx 14rpx;
        }

        .masterAce_fd1_1_c1_ijjj {
          margin: 38rpx 0rpx 0rpx 0rpx;
          background: url(image-path('395.png')) no-repeat;
          background-size: 100% auto;
          padding: 23rpx 24rpx 23rpx 24rpx;

          .masterAce_fd1_1_c1_c0_ijjj {
            margin: 0rpx 60rpx 0rpx 0rpx;

            .masterAce_fd1_1_c1_c0_c1_ijjj {
              color: #FFFFFF;
              font-size: 22rpx;
              font-weight: 500;
            }
          }

          .masterAce_fd1_1_c1_c1_c0_ijjj {
            color: #FFFFFF;
            font-size: 22rpx;
            font-weight: 400;
          }

          .masterAce_fd1_1_c1_c1_c2_ijjj {
            color: #FFFFFF;
            font-size: 22rpx;
            font-weight: 400;
            margin: 0rpx 11rpx 0rpx 0rpx;
          }
        }
      }

      .masterAce_fd1_3_ijjj {
        background: #FFFFFF;
        border-radius: 24rpx;
        padding: 28rpx 32rpx 28rpx 32rpx;
        margin: 0rpx 0rpx 24rpx 0rpx;

        .masterAce_fd1_3_c1_ijjj {
          color: #1B8BFA;
          font-size: 28rpx;
          font-weight: 500;
        }
      }

      .masterAce_fd1_4_ijjj {
        background: #FFFFFF;
        background-size: 100% auto;
        border-radius: 24rpx;
        padding: 32rpx 24rpx 32rpx 24rpx;

        .masterAce_fd1_4_c0_ijjj {
          margin: 0rpx 0rpx 32rpx 0rpx;

          .masterAce_fd1_4_c0_c0_ijjj {
            color: #252324;
            font-size: 32rpx;
            font-weight: 500;
          }
        }
      }
    }

    .masterAce_fd1_1_c1_c0_c0_ijjj {
      color: #FFFFFF;
      font-size: 24rpx;
      font-weight: 500;
    }

    .masterAce_fd1_2_c0_ijjj {
      margin: 0rpx 0rpx 24rpx 0rpx;

      .masterAce_fd1_2_c0_c1_c0_ijjj {
        color: #999999;
        font-size: 24rpx;
        font-weight: 500;
      }
    }

    .masterAce_fd1_2_c0_c0_ijjj {
      color: #333333;
      font-size: 32rpx;
      font-weight: 500;
    }

    .masterAce_fd1_2_c1_ijjj {
      background: #FFFFFF;
      background-size: 100% auto;
      padding: 32rpx 24rpx 32rpx 24rpx;
      border-radius: 24rpx;
      margin: 0rpx 0rpx 24rpx 0rpx;
    }

    .masterAce_fd1_2_c1_c0_c0_ijjj {
      color: #333333;
      font-size: 28rpx;
      font-weight: 500;
    }

    .masterAce_fd1_2_c1_c1_c0_ijjj {
      background: url(image-path('396.png')) no-repeat;
      width: 310rpx;
      height: 148rpx;
      border-radius: 24rpx;
      padding: 24rpx;
    }

    .masterAce_fd1_2_c1_c1_c0_c0_ijjj {
      width: 100rpx;
      height: 100rpx;
      border-radius: 24rpx;
      margin: 0rpx 20rpx 0rpx 0rpx;
    }

    .masterAce_fd1_2_c1_c1_c0_c1_c0_ijjj {
      color: #212121;
      font-size: 28rpx;
      font-weight: 700;
      margin: 0rpx 0rpx 16rpx 0rpx;
      -webkit-line-clamp: 1;
      overflow: hidden;
      text-overflow: ellipsis;
      display: -webkit-box;
      -webkit-box-orient: vertical;
    }

    .masterAce_fd1_2_c1_c1_c0_c1_c1_c0_ijjj {
      color: #FE6718;
      font-size: 36rpx;
      font-weight: 700;
    }

    .masterAce_fd1_2_c1_c1_c0_c1_c1_c1_ijjj {
      width: 28rpx;
      height: 28rpx;
      border-radius: 0rpx;
      margin: 0rpx 8rpx 0rpx 8rpx;
    }

    .masterAce_fd1_2_c1_c1_c0_c1_c1_c2_ijjj {
      color: #110B22;
      font-size: 22rpx;
      font-weight: 400;
    }

    .masterAce_fd1_4_c1_c0_ijjj {
      width: 98rpx;
    }

    .masterAce_fd1_4_c1_c0_c0_ijjj {
      width: 48rpx;
      height: 48rpx;
      border-radius: 0rpx;
      margin: 0rpx 0rpx 16rpx 0rpx;
    }

    .masterAce_fd1_4_c1_c0_c1_ijjj {
      color: #212121;
      font-size: 24rpx;
      font-weight: 700;
    }

    .masterAce_flex_0_ijjj {
      width: 750rpx;
      height: 88rpx;
      overflow: hidden;
      z-index: 10;
      top: 0rpx;
      background: url(image-path('367.png')) no-repeat #E7EFFC;
      background-size: 100% auto !important;

      .masterAce_fd0_0_ijjj {
        padding: 0rpx 32rpx 0rpx 32rpx;

        .masterAce_fd0_0_c0_c0_ijjj {
          color: #333333;
          font-size: 28rpx;
          font-weight: 500;
        }

        .masterAce_fd0_0_c2_ijjj {
          width: 120rpx;
        }
      }
    }
  }

  ::v-deep .masterAce_fd0_0_c0_c1_ijjj {
    margin: 0rpx 0rpx 0rpx 14rpx;
  }
</style>
