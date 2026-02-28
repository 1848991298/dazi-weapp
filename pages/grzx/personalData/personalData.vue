<template>
  <page-body>
    <view class="page">
      <!-- #ifndef H5 -->
      <view class="flex benben-position-layout flex flex-wrap align-center personalData_flex_0_ijjj"
        :style="{height:(88+StatusBarRpx)+'rpx',paddingTop:StatusBarRpx+'rpx', }">
        <view class='flex flex-wrap align-center justify-between flex-sub personalData_fd0_0_ijjj'>
          <view class='flex flex-wrap align-center personalData_fd0_0_c0_ijjj' @tap.stop="handleJumpDiy"
            data-type="back" data-url="1">
            <text class='fu-iconfont2  personalData_fd0_0_c0_c0_ijjj'>&#xE794;</text>
          </view>
          <view class='flex flex-wrap align-stretch justify-center'>
            <text class='personalData_fd0_0_c1_c0_ijjj'>{{$t('个人资料')}}</text>
          </view>
          <view class='flex flex-wrap align-center justify-end personalData_fd0_0_c0_ijjj'>
          </view>
        </view>

      </view>
      <view :style="{height: (88+StatusBarRpx)+'rpx'}"></view>
      <!-- #endif -->

      <!---我的资料flex布局开始-->
      <view class="flex flex-direction flex-wrap align-stretch">
        <view class='flex flex-direction align-stretch personalData_fd1_0_ijjj'>
          <view class='flex flex-wrap align-center justify-between personalData_fd1_0_c0_ijjj'>
            <text class='personalData_fd1_0_c0_c0_ijjj'>{{$t('头像')}}</text>
            <view class='flex flex-wrap align-center'>
              <benben-image-upload :path.sync="dataDetails.avatar" :img-id.sync="dataDetails.avatar" :is-cropping="true"
                :is-show-clean="false" class="upload position-relative personalData_fd1_0_c0_c1_c0_ijjj">

                <image class=" personalData_fd1_0_c0_c1_c0_ijjj" mode="aspectFit"
                  :src="dataDetails.avatar ? dataDetails.avatar : STATIC_URL+'324.png'"></image>
              </benben-image-upload>
              <image class='personalData_fd1_0_c0_c1_c1_ijjj' mode="aspectFill" :src='STATIC_URL+"316.png"'></image>
            </view>
          </view>
          <view class='flex flex-wrap align-center justify-between personalData_fd1_0_c1_ijjj'
            @tap.stop="popupShow1765960380039=true">
            <text class='personalData_fd1_0_c0_c0_ijjj'>{{$t('昵称')}}</text>
            <view class='flex flex-wrap align-center'>
              <benben-input class='flex-sub personalData_fd1_0_c1_c1_c0_ijjj' type="text" :placeholder="$t('请输入昵称')"
                confirm-type="done" :maxlength="-1" :disabled='true' placeholder-style="color:#666666;font-size:32rpx"
                v-model="dataDetails.nickname" />
              <image class='personalData_fd1_0_c0_c1_c1_ijjj' mode="aspectFill" :src='STATIC_URL+"316.png"'></image>
            </view>
          </view>
          <view class='flex flex-wrap align-center justify-between personalData_fd1_0_c1_ijjj'
            @tap.stop="pickerDiy1747017770553=true">
            <text class='personalData_fd1_0_c0_c0_ijjj'>{{$t('性别')}}</text>
            <view class='flex flex-wrap align-center'>
              <benben-input class='personalData_fd1_0_c2_c1_c0_ijjj' type="text" :placeholder="$t('请选择性别')"
                confirm-type="done" :maxlength="-1" :disabled='true'
                placeholder-style="color:rgba(102, 102, 102, 1);font-size:32rpx" v-model="sex"
                v-if="userInfo.sex=='1'" /><benben-input class='personalData_fd1_0_c2_c1_c0_ijjj' type="text"
                :placeholder="$t('女')" confirm-type="done" :maxlength="-1" :disabled='true'
                placeholder-style="color:rgba(102, 102, 102, 1);font-size:32rpx" v-model="sex"
                v-if="userInfo.sex!='1'" />
              <image class='personalData_fd1_0_c0_c1_c1_ijjj' mode="aspectFill" :src='STATIC_URL+"316.png"'></image>
            </view>
          </view>
        </view>
        <view class='flex flex-wrap align-center justify-center personalData_fd1_1_ijjj'>
          <button class='personalData_fd1_1_c0_ijjj' @tap.stop="editUserFunc()">{{$t('保存')}}</button>
        </view>
        <button class='personalData_fd1_2_ijjj' @tap.stop="editUserFunc()">{{$t('保存')}}</button>
      </view>

      <!---我的资料flex布局结束-->
      <!--选择性别开始 -->
      <benben-picker class="" ref="benbenWritePickerCodepicker2" :visible.sync="pickerDiy1747017770553"
        :label.sync='sex' :value.sync='dataDetails.gender' :options='sexType' mode='selector' :mask-show='true'
        :timeout='true' :picker-height='88' default-type='value' :default-props='{"label":"name","value":"value"}'>
        <template #picker-header>
          <view class='flex flex-wrap align-center justify-between personalData_picker2_0_ijjj'>
            <text class='personalData_picker2_0_c0_ijjj'
              @tap="$refs.benbenWritePickerCodepicker2.cancel()">{{$t('取消')}}</text>
            <text class='personalData_picker2_0_c1_ijjj'>{{$t('选择性别')}}</text>
            <text class='personalData_picker2_0_c2_ijjj'
              @tap="$refs.benbenWritePickerCodepicker2.pickerConfirm()">{{$t('确定')}}</text>
          </view>
        </template>
      </benben-picker>
      <!--选择性别结束 -->
      <!--选择生日开始 -->
      <benben-picker class="" ref="benbenWritePickerCodepicker3" :visible.sync="pickerDiy1747017968537"
        :value.sync='dataDetails.birthday' mode='date' :picker-height='88' :current='true' :mask-show='true'
        fields='day' :timeout='true' start-year='1990-01-01' end-year='现在'>
        <template #picker-header>
          <view class='flex flex-wrap align-center justify-between personalData_picker3_0_ijjj'>
            <text class='personalData_picker3_0_c0_ijjj'
              @tap="$refs.benbenWritePickerCodepicker3.cancel()">{{$t('取消')}}</text>
            <text class='personalData_picker3_0_c1_ijjj'>{{$t('选择日期')}}</text>
            <text class='personalData_picker3_0_c2_ijjj'
              @tap="$refs.benbenWritePickerCodepicker3.pickerConfirm()">{{$t('确定')}}</text>
          </view>
        </template>
      </benben-picker>
      <!--选择生日结束 -->
      <benben-popup v-model="popupShow1765960380039" :mask="true" :mask-close-able="true" mode='center' :z-index='999'>
        <!---flex布局2flex布局开始-->
        <view class="flex benben-flex-layout flex-wrap align-center">
          <view class='flex flex-direction flex-wrap align-stretch personalData_fd4_0_ijjj'>
            <view class='flex flex-wrap align-center justify-center personalData_fd4_0_c0_ijjj'>
              <text class='personalData_fd4_0_c0_c0_ijjj'>{{$t('修改昵称')}}</text>
            </view>
            <view class='flex flex-wrap align-center personalData_fd4_0_c1_ijjj'>
              <benben-input class='personalData_fd4_0_c1_c0_ijjj' type="text" :placeholder="$t('请输入')"
                confirm-type="done" :maxlength="-1" :adjust-position='true'
                placeholder-style="color:rgba(190, 190, 190, 1);font-size:32rpx" v-model="name" />
            </view>
            <view class='flex flex-wrap align-end justify-center flex-sub'>
              <button class='personalData_fd4_0_c2_c0_ijjj' @tap.stop="saveNameFunc()">{{$t('保存')}}</button>
            </view>
            <image class='personalData_fd4_0_c3_ijjj' mode="aspectFill" :src='STATIC_URL+"377.png"'
              @tap.stop="popupShow1765960380039=false"></image>
          </view>
        </view>

        <!---flex布局2flex布局结束-->

      </benben-popup>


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
        "popupShow1765960380039": false,
        "pickerDiy1747017968537": false,
        "pickerDiy1747017770553": false,
        "header_img": "",
        /** follow_count【关注的店铺数量】
         *   is_pay_password【是否设置支付密码 1 已设置 0 未设置】
         *   nickname【昵称】
         *   certified【实名认证状态 -1 未进行认证 1 待审核 2 审核通过 3 已拒绝】
         *   total_money【会员总金额】
         *   browse_count【足迹数量】
         *   collection_count【收藏数量】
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
         *   userlevel_id【会员级别】
         *   id【会员ID】
         *   tags【标签】
         *   hobby【爱好】
         *   address_code【地址编码】
         *   address【地址】
         *   invite_code【邀请码】 **/
        "dataDetails": {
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
          "collection_count": 0,
          "browse_count": 0,
          "total_money": 0,
          "certified": 0,
          "nickname": "",
          "is_pay_password": 0,
          "follow_count": 0
        },
        "sex": "",
        "sexType": [{
          "name": "保密",
          "value": "0",
          "image": ""
        }, {
          "name": "男",
          "value": "1",
          "image": ""
        }, {
          "name": "女",
          "value": "2",
          "image": ""
        }],
        "isCheck": false,
        /** phone【手机号（不带*号）】
         *   client_id【推送标识】
         *   birthday【生日】
         *   mobile【手机号（带*号）】
         *   gender【性别】
         *   email【邮箱】
         *   nickname【昵称】
         *   real_name【真实姓名】
         *   avatar【头像】
         *   id【用户ID】 **/
        "dataMessage": {
          "userinfo": {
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
        "name": ""
      };
    },
    computed: {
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
      this.getUserinfoFunc()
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


      //获取个人信息
      async getUserinfoFunc() {
        //请求方法
        //数据验证


        let datadataDetails = await this.$api.get(global.apiUrls.post5c78c4772da97, {

        });

        if (datadataDetails.data.code != 1) {
          this.$message.info(datadataDetails.data.msg);
          return
        }
        let infodataDetails = datadataDetails.data;
        this.dataDetails = infodataDetails.data

        if (this.dataDetails.gender == '1') {
          this.sex = '男';
        } else if (this.dataDetails.gender == '2') {
          this.sex = '女';
        } else {
          this.sex = '保密';
        }
        this.name = this.dataDetails.nickname;
      },
      //修改个人信息
      async editUserFunc() {
        if (this.isCheck === true) {
          return
        } else {
          this.isCheck = true;
          //请求方法
          //数据验证


          let datadataMessage = await this.$api.dbPost(global.apiUrls.post5cb54af125f1c, {
            avatar: this.dataDetails.avatar,
            nickname: this.dataDetails.nickname,
            gender: this.dataDetails.gender,
            birthday: this.dataDetails.birthday
          });
          if (!datadataMessage) return
          if (datadataMessage.data.code != 1) {
            this.$message.info(datadataMessage.data.msg);
            return
          }
          let infodataMessage = datadataMessage.data;
          this.dataMessage = infodataMessage.data

          setTimeout(() => {
            this.isCheck = false;
          }, 500)
          this.$message.info('保存成功');
          setTimeout(() => {
            this.$urouter.navigateBack(1);
          }, 800)
        }
      },
      //保存昵称
      saveNameFunc() {
        if (!validate(this.name, 'require')) {
          this.$message.info(this.$t('请输入'));
          return false;
        }
        this.dataDetails.nickname = this.name;
        this.popupShow1765960380039 = false;
      }
    }
  };
</script>
<style lang="scss" scoped>
  .page {
    width: 100vw;
    overflow-x: hidden;
    min-height: calc(100vh - var(--benben-window-bottom, 0px));
    background: #FFFFFF;
    background-size: 100% auto;

    .personalData_fd4_0_ijjj {
      border-radius: 24rpx 24rpx 24rpx 24rpx;
      background: #FFFFFF;
      width: 560rpx;
      height: 373rpx;
      padding: 32rpx 40rpx 30rpx 40rpx;
      position: relative;

      .personalData_fd4_0_c0_ijjj {
        margin: 0rpx 0rpx 24rpx 0rpx;

        .personalData_fd4_0_c0_c0_ijjj {
          color: #212121;
          font-size: 36rpx;
          font-weight: 500;
        }
      }

      .personalData_fd4_0_c1_ijjj {
        padding: 32rpx 0rpx 32rpx 0rpx;
        border-bottom: 1px solid #eee;

        .personalData_fd4_0_c1_c0_ijjj {
          color: #333;
          font-size: 32rpx;
        }
      }

      .personalData_fd4_0_c2_c0_ijjj {
        border-radius: 40rpx 40rpx 40rpx 40rpx;
        width: 240rpx;
        line-height: 74rpx;
        font-size: 24rpx;
        background: #1B8BFA;
        color: #FFFFFF;
        height: 72rpx;
        font-weight: 500;
      }

      .personalData_fd4_0_c3_ijjj {
        width: 36rpx;
        height: 36rpx;
        border-radius: 0rpx;
        position: absolute;
        right: 32rpx;
        top: 40rpx;
      }
    }

    .personalData_picker3_0_ijjj {
      padding: 0rpx 32rpx 0rpx 32rpx;
      line-height: 88rpx;
      border-radius: 25rpx 25rpx 0rpx 0rpx;
      border-bottom: 1px solid #eee;
      background: #fff;
      background-size: 100% auto !important;

      .personalData_picker3_0_c0_ijjj {
        line-height: 40rpx;
        font-size: 32rpx;
        font-weight: 500;
        color: #BFBFBF;
      }

      .personalData_picker3_0_c1_ijjj {
        font-size: 32rpx;
        font-weight: 400;
        color: #333333;
      }

      .personalData_picker3_0_c2_ijjj {
        color: var(--benbenFontColor5);
        line-height: 40rpx;
        font-size: 32rpx;
        font-weight: 500;
      }
    }

    .personalData_picker2_0_ijjj {
      padding: 0rpx 32rpx 0rpx 32rpx;
      line-height: 88rpx;
      border-radius: 25rpx 25rpx 0rpx 0rpx;
      border-bottom: 1px solid #eee;
      background: #fff;
      background-size: 100% auto !important;

      .personalData_picker2_0_c0_ijjj {
        line-height: 40rpx;
        font-size: 32rpx;
        font-weight: 500;
        color: #BFBFBF;
      }

      .personalData_picker2_0_c1_ijjj {
        font-size: 32rpx;
        font-weight: 400;
        color: #333333;
      }

      .personalData_picker2_0_c2_ijjj {
        color: rgba(27, 139, 250, 1);
        line-height: 40rpx;
        font-size: 32rpx;
        font-weight: 500;
      }
    }

    .personalData_fd1_0_ijjj {
      padding: 0rpx 32rpx 0rpx 32rpx;
      background: var(--benbenbgColor1);
      background-size: 100% auto !important;
      margin: 0rpx 0rpx 150rpx 0rpx;

      .personalData_fd1_0_c0_ijjj {
        line-height: 148rpx;
        border-bottom: 1px solid rgba(248, 248, 248, 1);
      }
    }

    .personalData_fd1_0_c0_c0_ijjj {
      font-size: 32rpx;
      font-weight: 500;
      color: #7F7F7F;
    }

    .personalData_fd1_0_c0_c1_c0_ijjj {
      width: 88rpx;
      height: 88rpx;
      border-radius: 44rpx;
    }

    .personalData_fd1_0_c0_c1_c1_ijjj {
      width: 14rpx;
      height: 26rpx;
      border-radius: 0rpx;
      margin: 0rpx 0rpx 0rpx 24rpx;
    }

    .personalData_fd1_0_c1_ijjj {
      border-bottom: 1px solid rgba(248, 248, 248, 1);
      padding: 32rpx 0rpx 32rpx 0rpx;

      .personalData_fd1_0_c1_c1_c0_ijjj {
        text-align: right;
        font-size: 32rpx;
        font-weight: 400;
        color: rgba(51, 51, 51, 1);
        margin: 0rpx 0rpx 0rpx 32rpx;
      }
    }

    .personalData_fd1_0_c2_c1_c0_ijjj {
      font-size: 32rpx;
      font-weight: 400;
      line-height: 32rpx;
      text-align: right;
      color: rgba(102, 102, 102, 1);
    }

    .personalData_fd1_1_ijjj {
      position: fixed;
      left: 0rpx;
      bottom: calc(40rpx + var(--benben-window-bottom, 0px));
      width: 750rpx;

      .personalData_fd1_1_c0_ijjj {
        border-radius: 44rpx 44rpx 44rpx 44rpx;
        font-size: 32rpx;
        background: var(--benbenbgColor2);
        color: #fff;
        width: 686rpx;
        height: 88rpx;
        line-height: 88rpx;
      }
    }

    .personalData_fd1_2_ijjj {
      border-radius: 44rpx 44rpx 44rpx 44rpx;
      width: 686rpx;
      line-height: 88rpx;
      font-size: 32rpx;
      background: #1B8BFA;
      color: #fff;
      height: 88rpx;
      position: fixed;
      left: 32rpx;
      bottom: calc(80rpx + var(--benben-window-bottom, 0px));
    }

    .personalData_flex_0_ijjj {
      width: 750rpx;
      height: 88rpx;
      overflow: hidden;
      z-index: 10;
      top: 0rpx;
      background: #fff;
      background-size: 100% auto !important;

      .personalData_fd0_0_ijjj {
        padding: 0rpx 32rpx 0rpx 32rpx;

        .personalData_fd0_0_c1_c0_ijjj {
          font-size: 36rpx;
          font-weight: 700;
          color: #333;
          line-height: 88rpx;
        }
      }
    }

    .personalData_fd0_0_c0_ijjj {
      width: 120rpx;

      .personalData_fd0_0_c0_c0_ijjj {
        font-size: 36rpx;
        color: #333;
      }
    }
  }
</style>
