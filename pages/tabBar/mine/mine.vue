<template>
  <page-body :is-tabbar="true" page-path="/pages/tabBar/mine/mine">
    <view class="page">
      <view class="flex benben-position-layout flex flex-wrap align-center mine_flex_0_ijjj"
        :style="{height:(88+StatusBarRpx)+'rpx',paddingTop:StatusBarRpx+'rpx', }">

      </view>
      <view :style="{height: (88+StatusBarRpx)+'rpx'}"></view>
      <!---flex布局flex布局开始-->
      <view class="flex flex-direction flex-wrap align-stretch benben-flex-layout">
        <view class='flex flex-direction flex-wrap align-stretch mine_fd1_0_ijjj'>
          <view class='flex flex-wrap align-center' @tap.stop="handleJumpDiy" data-type="relaunch"
              :data-url="`/pages/grzx/personalData/personalData`">
            <image class='mine_fd1_0_c0_c0_ijjj' mode="aspectFit" :src='userData.avatar'></image>
            <view class='flex flex-direction flex-wrap align-stretch flex-sub'>
              <view class='flex flex-direction flex-wrap align-start mine_fd1_0_c0_c1_c0_ijjj'>
                <text class='mine_fd1_0_c0_c1_c0_c0_ijjj'>{{userData.nickname}}</text>
              </view>
              <view class='flex flex-wrap align-center mine_fd1_0_c0_c1_c1_ijjj'>
                <view class='flex flex-wrap align-center mine_fd1_0_c0_c1_c1_c0_ijjj' v-if=" userData.gender=='2'">
                  <image class='mine_fd1_0_c0_c1_c1_c0_c0_ijjj' mode="aspectFill" :src='STATIC_URL+"339.png"'></image>
                  <!-- <text class='mine_fd1_0_c0_c1_c1_c0_c1_ijjj'>{{userData.age}}</text> -->
                </view>
                <view class='flex flex-wrap align-center mine_fd1_0_c0_c1_c1_c1_ijjj' v-if=" userData.gender=='1'">
                  <image class='mine_fd1_0_c0_c1_c1_c0_c0_ijjj' mode="aspectFill" :src='STATIC_URL+"340.png"'></image>
                  <!-- <text class='mine_fd1_0_c0_c1_c1_c1_c1_ijjj'>{{userData.age}}</text> -->
                </view>
              </view>
              <view class='flex flex-wrap align-center mine_fd1_0_c0_c1_c2_ijjj'>
                <text>ID：</text>
                <text>{{userData.id}}</text>
                <image class='mine_fd1_0_c0_c1_c2_c2_ijjj' mode="aspectFill" :src='STATIC_URL+"343.png"'
                  @tap.stop="copyText(userData.id)"></image>
              </view>
            </view>

            <view class='flex flex-wrap align-center justify-center mine_fd1_0_c0_c2_ijjj'
              v-if="darenInfo && darenInfo.audit_status==2" @tap.stop="handleJumpDiy" data-type="relaunch"
              :data-url="`/pages/dazi/masterAce/masterAce`">
              <text class='mine_fd1_0_c0_c2_c0_ijjj'>{{$t('切换搭子')}}</text>
              <image class='mine_fd1_0_c0_c2_c1_ijjj' mode="aspectFill" :src='STATIC_URL+"368.png"'></image>
            </view>
          </view>
        </view>
        <!--     <view   class='flex flex-wrap align-center justify-between mine_fd1_1_ijjj'      >
            <view   class='flex flex-direction flex-wrap align-center'      >
        <text class='mine_fd1_1_c0_c0_ijjj'  >0</text>
<text class='mine_fd1_1_c0_c1_ijjj'  >{{$t('鲜花')}}</text>
</view>

            <view class='flex  mine_fd1_1_c1_ijjj'    ></view>

    <view   class='flex flex-direction flex-wrap align-center'      >
        <image class='mine_fd1_1_c2_c0_ijjj'  mode="aspectFit"  :src='STATIC_URL+"266.png"'></image>
<text class='mine_fd1_1_c0_c1_ijjj'  >{{$t('我的钱包')}}</text>
</view>
</view>
 -->
        <view class='flex flex-wrap align-center justify-between mine_fd1_2_ijjj'>
          <view class='flex flex-direction flex-wrap align-start'>
            <text class='mine_fd1_2_c0_c0_ijjj'>{{$t('我的鲜花')}}</text>
            <text class='mine_fd1_2_c0_c1_ijjj'>{{dataInfo.user_money}}</text>
          </view>
          <view class='flex flex-wrap align-center justify-center mine_fd1_2_c1_ijjj' @tap.stop="handleJumpDiy"
            data-type="navigateTo" :data-url="`/pages/qbgl/myWallet/myWallet`">
            <image class='mine_fd1_2_c1_c0_ijjj' mode="aspectFill" :src='STATIC_URL+"369.png"'></image>
            <text>{{$t('我的钱包>')}}</text>
          </view>
        </view>
        <view class='flex flex-direction flex-wrap align-stretch mine_fd1_3_ijjj'>
          <view class='flex flex-wrap align-center justify-between mine_fd1_3_c0_ijjj' @tap.stop="handleJumpDiy"
            data-type="navigateTo" :data-url="`/pages/grzx/myCollections/myCollections`">
            <view class='flex flex-wrap align-center'>
              <image class='mine_fd1_3_c0_c0_c0_ijjj' mode="aspectFill" :src='STATIC_URL+"370.png"'></image>
              <text class='mine_fd1_3_c0_c0_c1_ijjj'>{{$t('我的收藏')}}</text>
            </view>
            <image class='mine_fd1_3_c0_c1_ijjj' mode="aspectFill" :src='STATIC_URL+"316.png"'></image>
          </view>
          <view class='flex flex-wrap align-center justify-between mine_fd1_3_c0_ijjj' @tap.stop="handleJumpDiy"
            data-type="navigateTo" :data-url="`/pages/grzx/myAttention/myAttention`">
            <view class='flex flex-wrap align-center'>
              <image class='mine_fd1_3_c0_c0_c0_ijjj' mode="aspectFill" src='@/static/1112.png'></image>
              <text class='mine_fd1_3_c0_c0_c1_ijjj'>{{$t('我的关注')}}</text>
            </view>
            <image class='mine_fd1_3_c0_c1_ijjj' mode="aspectFill" :src='STATIC_URL+"316.png"'></image>
          </view>
          <view class='flex flex-wrap align-center justify-between mine_fd1_3_c0_ijjj' @tap.stop="handleJumpDiy"
            data-type="navigateTo" :data-url="`/pages/grzx/share/share`">
            <view class='flex flex-wrap align-center'>
              <image class='mine_fd1_3_c0_c0_c0_ijjj' mode="aspectFill" :src='STATIC_URL+"371.png"'></image>
              <text class='mine_fd1_3_c0_c0_c1_ijjj'>{{$t('邀请好友')}}</text>
            </view>
            <image class='mine_fd1_3_c0_c1_ijjj' mode="aspectFill" :src='STATIC_URL+"316.png"'></image>
          </view>
          <view class='flex flex-wrap align-center justify-between mine_fd1_3_c0_ijjj' @tap.stop="handleJumpDiy"
            data-type="navigateTo" :data-url="`/pages/grzx/platformCustomerService/platformCustomerService`">
            <view class='flex flex-wrap align-center'>
              <image class='mine_fd1_3_c0_c0_c0_ijjj' mode="aspectFill" :src='STATIC_URL+"372.png"'></image>
              <text class='mine_fd1_3_c0_c0_c1_ijjj'>{{$t('平台客服')}}</text>
            </view>
            <image class='mine_fd1_3_c0_c1_ijjj' mode="aspectFill" :src='STATIC_URL+"316.png"'></image>
          </view>
          <view class='flex flex-wrap align-center justify-between mine_fd1_3_c0_ijjj' @tap.stop="goDaren">
            <view class='flex flex-wrap align-center'>
              <image class='mine_fd1_3_c0_c0_c0_ijjj' mode="aspectFill" :src='STATIC_URL+"373.png"'></image>
              <text class='mine_fd1_3_c0_c0_c1_ijjj'>{{$t('注册搭子')}}</text>
            </view>
            <image class='mine_fd1_3_c0_c1_ijjj' mode="aspectFill" :src='STATIC_URL+"316.png"'></image>
          </view>
          <view class='flex flex-wrap align-center justify-between mine_fd1_3_c0_ijjj' @tap.stop="handleJumpDiy"
            data-type="navigateTo" :data-url="`/pages/xtsz1750323204/aboutUs/aboutUs`">
            <view class='flex flex-wrap align-center'>
              <image class='mine_fd1_3_c0_c0_c0_ijjj' mode="aspectFill" :src='STATIC_URL+"374.png"'></image>
              <text class='mine_fd1_3_c0_c0_c1_ijjj'>{{$t('关于我们')}}</text>
            </view>
            <image class='mine_fd1_3_c0_c1_ijjj' mode="aspectFill" :src='STATIC_URL+"316.png"'></image>
          </view>
          <view class='flex flex-wrap align-center justify-between mine_fd1_3_c0_ijjj' @tap.stop="handleJumpDiy"
            data-type="navigateTo" :data-url="`/pages/xtsz1750323204/feedBack/feedBack`">
            <view class='flex flex-wrap align-center'>
              <image class='mine_fd1_3_c0_c0_c0_ijjj' mode="aspectFill" :src='STATIC_URL+"375.png"'></image>
              <text class='mine_fd1_3_c0_c0_c1_ijjj'>{{$t('帮助与反馈')}}</text>
            </view>
            <image class='mine_fd1_3_c0_c1_ijjj' mode="aspectFill" :src='STATIC_URL+"316.png"'></image>
          </view>
          <view class='flex flex-wrap align-center justify-between mine_fd1_3_c0_ijjj' @tap.stop="handleJumpDiy"
            data-type="navigateTo" :data-url="`/pages/xtsz1750323204/setting/setting`">
            <view class='flex flex-wrap align-center'>
              <image class='mine_fd1_3_c0_c0_c0_ijjj' mode="aspectFill" :src='STATIC_URL+"376.png"'></image>
              <text class='mine_fd1_3_c0_c0_c1_ijjj'>{{$t('系统设置')}}</text>
            </view>
            <image class='mine_fd1_3_c0_c1_ijjj' mode="aspectFill" :src='STATIC_URL+"316.png"'></image>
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
        "isVip": "1",
        /** is_vip【是否是会员】
         *   vip_last_time【会员到期时间】
         *   release_count【剩余发布次数】
         *   expert_id【达人 id】
         *   autograph【简介】
         *   background【背景图】
         *   is_cancel【是否需要弹窗提醒确认注销】
         *   login_url【后台登录地址】
         *   is_close【是否开启签到】
         *   is_pay_password【是否设置支付密码 1 已设置 0 未设置】
         *   nickname【昵称】
         *   certified【实名认证状态 -1 未进行认证 1 待审核 2 审核通过 3 已拒绝】
         *   total_money【会员总金额】
         *   _mobile【手机号不带*号】
         *   score【积分余额】
         *   total_consumption_money【总消费金额】
         *   freeze_money【会员冻结金额】
         *   user_money【会员余额】
         *   gender【性别 1 男 2 女】
         *   birthday【生日】
         *   email【邮箱】
         *   account【登录账号】
         *   avatar【头像】
         *   real_name【真实姓名】
         *   mobile【手机号带*号】
         *   userlevel_id【会员等级id】
         *   id【会员ID】
         *   tags【标签】
         *   hobby【爱好】
         *   address_code【地址编码】
         *   address【地址】
         *   invite_code【邀请码】 **/
        "userData": {
          "invite_code": "",
          "address": "",
          "address_code": "",
          "hobby": "",
          "tags": "",
          "id": 0,
          "userlevel_id": 0,
          "mobile": "",
          "real_name": "",
          "avatar": "",
          "account": "",
          "email": "",
          "birthday": "",
          "gender": "",
          "create_time": "",
          "user_money": "",
          "freeze_money": "",
          "total_consumption_money": "",
          "score": "",
          "_mobile": "",
          "coupon": 0,
          "total_money": 0,
          "certified": 0,
          "nickname": "",
          "is_pay_password": 0,
          "is_close": 0,
          "login_url": "",
          "is_cancel": 0,
          "background": "",
          "autograph": "",
          "expert_id": "",
          "release_count": 0,
          "vip_last_time": "",
          "is_vip": 0
        },
        dataInfo: {},
        darenInfo: {},
      };
    },
    computed: {
      isLogin() {
        return this.$store.state.token == '' ? false : true;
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

    },
    onUnload() {

    },
    onReady() {

    },
    onShow() {
      this.getsuc78c4772da97Func()
      this.getuy36d04052bb00Func()
      this.getInfo()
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
      goDaren() {
        if (this.darenInfo && this.darenInfo.audit_status) {
          uni.navigateTo({
            url: '/pages/homePage/authenticationInfo/authenticationInfo'
          })
        } else {
          uni.navigateTo({
            url: '/pages/homePage/application/application'
          })
        }
      },
      // 查询达人入驻信息
      async getInfo() {
        //请求方法
        //数据验证


        let data6852329b9f703 = await this.$api.dbPost(global.apiUrls.post6852354ca9abf);
        if (!data6852329b9f703) return
        if (data6852329b9f703.data.code != 1) {
          this.$message.info(data6852329b9f703.data.msg);
          return
        }
        let info6852329b9f703 = data6852329b9f703.data;
        this.darenInfo = info6852329b9f703.data
      },
      //钱包-钱包主页
      async getuy36d04052bb00Func() {
        if (this.isLogin) {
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
        }


      },

      //个人中心-获取会员详细信息
      async getsuc78c4772da97Func() {
        //请求方法
        //数据验证


        let datauserData = await this.$api.get(global.apiUrls.post5c78c4772da97, {

        });

        if (datauserData.data.code != 1) {
          this.$message.info(datauserData.data.msg);
          return
        }
        let infouserData = datauserData.data;
        this.userData = infouserData.data

      }
    }
  };
</script>
<style lang="scss" scoped>
  .page {
    width: 100vw;
    overflow-x: hidden;
    min-height: calc(100vh - var(--benben-window-bottom, 0px));
    background: url(image-path('367.png')) no-repeat #FFF;
    background-size: 100% auto;

    .mine_fd1_0_ijjj {
      margin: 0rpx 0rpx 40rpx 0rpx;
      padding: 0rpx 32rpx 0rpx 32rpx;

      .mine_fd1_0_c0_c0_ijjj {
        width: 128rpx;
        height: 128rpx;
        border-radius: 64rpx 64rpx 64rpx 64rpx;
        margin: 0rpx 24rpx 0rpx 0rpx;
        border: 3px solid rgba(255, 255, 255, 1);
      }

      .mine_fd1_0_c0_c1_c0_ijjj {
        margin: 0rpx 0rpx 14rpx 0rpx;

        .mine_fd1_0_c0_c1_c0_c0_ijjj {
          color: #333333;
          font-size: 36rpx;
          font-weight: 500;
        }
      }

      .mine_fd1_0_c0_c1_c1_ijjj {
        margin: 0rpx 0rpx 18rpx 0rpx;

        .mine_fd1_0_c0_c1_c1_c0_ijjj {
          border-radius: 8rpx 8rpx 8rpx 8rpx;
          background: rgba(248, 103, 157, 0.12);
          padding: 3rpx 9rpx 3rpx 9rpx;

          .mine_fd1_0_c0_c1_c1_c0_c1_ijjj {
            color: #F8679D;
            font-size: 20rpx;
            font-weight: 400;
          }
        }

        .mine_fd1_0_c0_c1_c1_c1_ijjj {
          border-radius: 8rpx 8rpx 8rpx 8rpx;
          background: rgba(28, 138, 250, 0.12);
          padding: 3rpx 9rpx 3rpx 9rpx;

          .mine_fd1_0_c0_c1_c1_c1_c1_ijjj {
            color: #1C8AFA;
            font-size: 20rpx;
            font-weight: 400;
          }
        }
      }

      .mine_fd1_0_c0_c1_c2_ijjj {
        color: #333333;
        font-size: 24rpx;
        font-weight: 500;

        .mine_fd1_0_c0_c1_c2_c2_ijjj {
          width: 24rpx;
          height: 24rpx;
          border-radius: 0rpx;
          margin: 0rpx 0rpx 0rpx 12rpx;
        }
      }

      .mine_fd1_0_c0_c2_ijjj {
        border-radius: 32rpx 32rpx 32rpx 32rpx;
        width: 180rpx;
        height: 64rpx;
        border: 1px solid rgba(27, 130, 244, 1);

        .mine_fd1_0_c0_c2_c0_ijjj {
          color: #1B8BFA;
          font-size: 26rpx;
          font-weight: 500;
        }

        .mine_fd1_0_c0_c2_c1_ijjj {
          width: 24rpx;
          height: 24rpx;
          border-radius: 0rpx;
          margin: 0rpx 0rpx 0rpx 10rpx;
        }
      }
    }

    .mine_fd1_0_c0_c1_c1_c0_c0_ijjj {
      width: 18rpx;
      height: 18rpx;
      border-radius: 0rpx;
      // margin: 0rpx 4rpx 0rpx 0rpx;
    }

    .mine_fd1_1_ijjj {
      padding: 44rpx 110rpx 44rpx 110rpx;
      border-radius: 24rpx;
      background: #FFFFFF;
      background-size: 100% auto;
      margin: 0rpx 0rpx 24rpx 0rpx;

      .mine_fd1_1_c0_c0_ijjj {
        color: #333333;
        font-size: 44rpx;
        font-weight: 900;
      }

      .mine_fd1_1_c1_ijjj {
        width: 1rpx;
        height: 49rpx;
        background: #D1D1D1;
        margin: 0rpx 10rpx 0rpx 10rpx;
        transform: scaleX(0.5);
      }

      .mine_fd1_1_c2_c0_ijjj {
        width: 44rpx;
        height: 44rpx;
        border-radius: 0rpx;
      }
    }

    .mine_fd1_1_c0_c1_ijjj {
      color: #333333;
      font-size: 24rpx;
      font-weight: 400;
      margin: 16rpx 0rpx 0rpx 0rpx;
    }

    .mine_fd1_2_ijjj {
      border-radius: 32rpx 32rpx 0rpx 0rpx;
      background: linear-gradient(131deg, #73ABF8 0%, #1969E8 100%);
      width: 686rpx;
      height: 213rpx;
      margin: 0rpx 32rpx 0rpx 32rpx;
      padding: 0rpx 0rpx 0rpx 40rpx;

      .mine_fd1_2_c0_c0_ijjj {
        color: #FFFFFF;
        font-size: 28rpx;
        font-weight: 500;
        margin: 0rpx 0rpx 8rpx 0rpx;
      }

      .mine_fd1_2_c0_c1_ijjj {
        color: #FFFFFF;
        font-size: 56rpx;
        font-weight: 400;
      }

      .mine_fd1_2_c1_ijjj {
        border-radius: 32rpx 12rpx 0rpx 32rpx;
        background: #FFFFFF;
        width: 221rpx;
        height: 86rpx;
        margin: 0rpx -23rpx 0rpx 0rpx;

        .mine_fd1_2_c1_c0_ijjj {
          width: 40rpx;
          height: 40rpx;
          border-radius: 0rpx;
          margin: 0rpx 10rpx 0rpx 0rpx;
        }
      }
    }

    .mine_fd1_3_ijjj {
      border-radius: 32rpx 32rpx 0rpx 0rpx;
      background: #FFFFFF;
      background-size: 100% auto;
      padding: 40rpx 36rpx 40rpx 36rpx;
    }

    .mine_fd1_3_c0_ijjj {
      padding: 29rpx 0rpx 29rpx 0rpx;
    }

    .mine_fd1_3_c0_c0_c0_ijjj {
      width: 48rpx;
      height: 48rpx;
      border-radius: 0rpx;
      margin: 0rpx 24rpx 0rpx 0rpx;
    }

    .mine_fd1_3_c0_c0_c1_ijjj {
      color: #252324;
      font-size: 30rpx;
      font-weight: 500;
    }

    .mine_fd1_3_c0_c1_ijjj {
      width: 14rpx;
      height: 26rpx;
      border-radius: 0rpx;
    }

    .mine_flex_0_ijjj {
      width: 750rpx;
      height: 88rpx;
      overflow: hidden;
      z-index: 10;
      top: 0rpx;
      background: url(image-path('367.png')) no-repeat #FFF;
      background-size: 100% auto !important;
    }
  }
</style>
