<template>
  <page-body>
    <view class="page">
      <view class="flex benben-position-layout flex flex-wrap align-center verificationCodeLogin_flex_0_ijjj"
        :style="{height:(88+StatusBarRpx)+'rpx',paddingTop:StatusBarRpx+'rpx', }">
        <view class='flex flex-wrap align-center justify-between flex-sub verificationCodeLogin_fd0_0_ijjj'>
          <view class='flex flex-wrap align-center verificationCodeLogin_fd0_0_c0_ijjj' @tap.stop="handleJumpDiy"
            data-type="back" data-url="1">
            <text class='fu-iconfont2  verificationCodeLogin_fd0_0_c0_c0_ijjj'>&#xE794;</text>
          </view>
          <view class='flex flex-wrap align-center justify-end verificationCodeLogin_fd0_0_c0_ijjj'>
          </view>
        </view>

      </view>
      <view :style="{height: (88+StatusBarRpx)+'rpx'}"></view>
      <!---flex布局flex布局开始-->
      <view class="flex flex-direction flex-wrap align-center benben-flex-layout">
        <view class='flex flex-wrap align-center justify-center verificationCodeLogin_fd1_0_ijjj'>
          <image class='verificationCodeLogin_fd1_0_c0_ijjj' mode="aspectFit" :src='STATIC_URL+"158.png"'></image>
        </view>
      </view>

      <!---flex布局flex布局结束-->
      <!---flex布局flex布局开始-->
      <view class="flex flex-direction flex-wrap align-stretch benben-flex-layout verificationCodeLogin_flex_2_ijjj">
        <view class='flex flex-wrap align-center verificationCodeLogin_fd2_0_ijjj'>
          <image class='verificationCodeLogin_fd2_0_c0_ijjj' mode="aspectFit" :src='STATIC_URL+"169.png"'></image>
          <benben-input class='flex-sub verificationCodeLogin_fd2_0_c1_ijjj' type="number" :placeholder="$t('请输入手机号')"
            confirm-type="done" :maxlength="11" placeholder-style="color:#999;font-size:28rpx" v-model="mobile" />
        </view>
        <view class='flex flex-wrap align-center verificationCodeLogin_fd2_1_ijjj'>
          <image class='verificationCodeLogin_fd2_0_c0_ijjj' mode="aspectFit" :src='STATIC_URL+"168.png"'></image>
          <benben-input class='flex-sub verificationCodeLogin_fd2_0_c1_ijjj' type="number" :placeholder="$t('请输入验证码')"
            confirm-type="done" :maxlength="4" placeholder-style="color:#999;font-size:28rpx" v-model="code" />
          <benben-send-verification-code key='1746859568698' ref="vCode1746859568698"
            class=' verificationCodeLogin_fd2_1_c2_ijjj' :after-text="$t('后重新获取')" :before-text="$t('获取验证码')" type='3'
            :is-environment-verification='true' :phone="mobile"></benben-send-verification-code>
        </view>
        <view class='flex flex-wrap align-center'>
          <image class='verificationCodeLogin_fd2_0_c0_ijjj' mode="aspectFit" :src='STATIC_URL+"167.png"'></image>
          <benben-input class='flex-sub verificationCodeLogin_fd2_0_c1_ijjj' type="text" :placeholder="$t('邀请码（选填）')"
            confirm-type="done" :maxlength="-1" placeholder-style="color:#999;font-size:28rpx" />
        </view>
        <button class='verificationCodeLogin_fd2_3_ijjj' @tap.stop="codelogonFunc()">{{$t('登录')}}</button>
        <view class='flex flex-wrap align-center justify-center verificationCodeLogin_fd2_4_ijjj'>
          <benben-flex-switch-new class-text='flex flex' v-model="id_tk" :disabled='false'>
            <template v-slot:checked>

              <view class='flex flex position-relative align-center'>
                <image class='verificationCodeLogin_checkfd2_4_c0_c0_c0_ijjj' mode="aspectFit"
                  :src='STATIC_URL+"166.png"'></image>
              </view>

            </template>
            <template v-slot:unchecked>

              <view class='flex flex position-relative justify-end align-center'>
                <image class='verificationCodeLogin_noCheckfd2_4_c0_c1_c0_ijjj' mode="aspectFit"
                  :src='STATIC_URL+"66.png"'></image>
              </view>

            </template>
          </benben-flex-switch-new>
          <text class='verificationCodeLogin_fd2_4_c1_ijjj'>{{$t('已阅读并同意')}}</text>
          <text class='verificationCodeLogin_fd2_4_c2_ijjj' @tap.stop="handleJumpDiy" data-type="navigateTo"
            :data-url="`/pages/dlzc/agreements/agreements?type=1`">{{$t('《用户注册协议》')}}</text>
          <text class='verificationCodeLogin_fd2_4_c3_ijjj'>{{$t('与')}}</text>
          <text class='verificationCodeLogin_fd2_4_c2_ijjj' @tap.stop="handleJumpDiy" data-type="navigateTo"
            :data-url="`/pages/dlzc/agreements/agreements?type=2`">{{$t('《隐私政策》')}}</text>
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
        "mobile": "",
        "code": "",
        /** userinfo【用户信息】
         *   phone【手机号，不带*号】
         *   client_id【推送标识】
         *   birthday【生日】
         *   mobile【手机号，带*号】
         *   gender【性别】
         *   email【邮箱】
         *   nickname【用户昵称】
         *   real_name【真实姓名】
         *   avatar【头像】
         *   id【会员ID】
         *   user_token【用户标识】 **/
        "dataList": {
          "userinfo": {
            "user_token": "",
            "id": 0,
            "avatar": "",
            "real_name": "",
            "nickname": "",
            "email": "",
            "gender": "",
            "mobile": "",
            "birthday": "",
            "client_id": "",
            "phone": ""
          }
        },
        "id_tk": false
      };
    },
    computed: {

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


      //验证码登录
      async codelogonFunc() {
        if (!validate(this.mobile, 'require')) {
          this.$message.info(this.$t('请输入手机号'));
          return false;
        }
        if (!validate(this.mobile, 'phone')) {
          this.$message.info(this.$t('请输入正确的手机号'));
          return false;
        }
        if (!validate(this.code, 'require')) {
          this.$message.info(this.$t('请输入验证码'));
          return false;
        }
        if (!validate(this.code, 'captcha')) {
          this.$message.info(this.$t('请输入正确的验证码'));
          return false;
        }
        if (this.id_tk === false) {
          this.$message.info(this.$t('请勾选协议'));
          return false;
        }
        //请求方法
        //数据验证


        let datadataList = await this.$api.post(global.apiUrls.post5c78dca45ebc1, {
          mobile: this.mobile,
          code: this.code
        });

        if (datadataList.data.code != 1) {
          this.$message.info(datadataList.data.msg);
          return
        }
        let infodataList = datadataList.data;
        this.dataList = infodataList.data

        this.$store.commit('saveToken', this.dataList.userinfo.user_token)
        this.$store.commit('updateUserInfo', this.dataList.userinfo)
        this.getChatLogin()
      },
      getChatLogin(){
        this.$api
          .post(global.apiUrls.getFirstLogin, {
            uid: this.dataList.userinfo.chat_uid,
            user_key: this.dataList.userinfo.chat_user_key
          })
          .then(res => {
            console.log(res);
            this.$store.commit('updateUserInfo', {
              ...res.data.data.user_info,
              user_id: this.dataList.userinfo.id
            });
            this.$store.commit('updateWS', res.data.data);
            // 拉取通讯录
            this.$store.dispatch('setMyFriendsLsit', res.data.data);
            // 拉去会话列表
            this.$store.dispatch('setMySessionLsit', res.data.data);
            if (this.dataList.userinfo.birthday != '') {
              this.$urouter.switchTab(`/pages/tabBar/homepage/homepage`);
            } else {
              this.$urouter.navigateTo(`/pages/dlzc/wanshanziliao/wanshanziliao`);
            }
          });
      }
    }
  };
</script>
<style lang="scss" scoped>
  .page {
    width: 100vw;
    overflow-x: hidden;
    min-height: calc(100vh - var(--benben-window-bottom, 0px));
    background: transparent;
    background-size: 100% auto;

    .verificationCodeLogin_flex_2_ijjj {
      padding: 0rpx 32rpx 0rpx 32rpx;

      .verificationCodeLogin_fd2_0_ijjj {
        margin: 40rpx 0rpx 32rpx 0rpx;
      }

      .verificationCodeLogin_fd2_1_ijjj {
        margin: 0rpx 0rpx 32rpx 0rpx;

        .verificationCodeLogin_fd2_1_c2_ijjj {
          line-height: 40rpx;
          font-size: 28rpx;
          color: rgba(130, 98, 246, 1);
          font-weight: 400;
        }
      }

      .verificationCodeLogin_fd2_3_ijjj {
        border-radius: 50rpx 50rpx 50rpx 50rpx;
        font-size: 32rpx;
        background: #8262F6;
        color: #fff;
        width: 686rpx;
        height: 88rpx;
        line-height: 88rpx;
        margin: 80rpx 0rpx 0rpx 0rpx;
      }

      .verificationCodeLogin_fd2_4_ijjj {
        position: fixed;
        bottom: calc(48rpx + var(--benben-window-bottom, 0px));
        left: 0rpx;
        width: 750rpx;

        .verificationCodeLogin_checkfd2_4_c0_c0_c0_ijjj {
          width: 24rpx;
          height: 24rpx;
          border-radius: 24rpx 24rpx 24rpx 24rpx;
        }

        .verificationCodeLogin_noCheckfd2_4_c0_c1_c0_ijjj {
          border-radius: 24rpx 24rpx 24rpx 24rpx;
          width: 24rpx;
          height: 24rpx;
        }

        .verificationCodeLogin_fd2_4_c1_ijjj {
          color: rgba(102, 102, 102, 1);
          font-size: 22rpx;
          font-weight: 400;
          line-height: 33rpx;
          margin: 0rpx 0rpx 0rpx 16rpx;
        }

        .verificationCodeLogin_fd2_4_c3_ijjj {
          color: rgba(102, 102, 102, 1);
          font-size: 22rpx;
          font-weight: 400;
          line-height: 33rpx;
        }
      }
    }

    .verificationCodeLogin_fd2_0_c0_ijjj {
      width: 34rpx;
      height: 34rpx;
      border-radius: 0rpx 0rpx 0rpx 0rpx;
    }

    .verificationCodeLogin_fd2_0_c1_ijjj {
      color: var(--benbenFontColor0);
      font-size: 28rpx;
      font-weight: 400;
      line-height: 40rpx;
      margin: 0rpx 0rpx 0rpx 32rpx;
      height: 88rpx;
    }

    .verificationCodeLogin_fd2_4_c2_ijjj {
      color: rgba(130, 98, 246, 1);
      font-size: 22rpx;
      font-weight: 400;
      line-height: 33rpx;
    }

    .verificationCodeLogin_fd1_0_ijjj {
      margin: 88rpx 0rpx 40rpx 0rpx;

      .verificationCodeLogin_fd1_0_c0_ijjj {
        width: 180rpx;
        height: 180rpx;
        border-radius: 0rpx 0rpx 0rpx 0rpx;
      }
    }

    .verificationCodeLogin_flex_0_ijjj {
      width: 750rpx;
      height: 88rpx;
      overflow: hidden;
      z-index: 10;
      top: 0rpx;

      .verificationCodeLogin_fd0_0_ijjj {
        padding: 0rpx 32rpx 0rpx 32rpx;
      }
    }

    .verificationCodeLogin_fd0_0_c0_ijjj {
      width: 120rpx;

      .verificationCodeLogin_fd0_0_c0_c0_ijjj {
        font-size: 36rpx;
        color: #333;
      }
    }
  }
</style>
