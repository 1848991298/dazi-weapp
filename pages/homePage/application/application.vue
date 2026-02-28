<template>
  <page-body>
    <view class="page">
      <!-- #ifndef H5 -->
      <view class="flex benben-position-layout flex flex-wrap align-center application_flex_0_ijjj"
        :style="{height:(88+StatusBarRpx)+'rpx',paddingTop:StatusBarRpx+'rpx', }">
        <view class='flex flex-wrap align-center justify-between flex-sub application_fd0_0_ijjj'>
          <view class='flex flex-wrap align-center application_fd0_0_c0_ijjj' @tap.stop="handleJumpDiy" data-type="back"
            data-url="1">
            <text class='fu-iconfont2  application_fd0_0_c0_c0_ijjj'>&#xE794;</text>
          </view>
          <view class='flex flex-wrap align-stretch justify-center'>
            <text class='application_fd0_0_c1_c0_ijjj'>{{$t('申请成为达人')}}</text>
          </view>
          <view class='flex flex-wrap align-center justify-end application_fd0_0_c0_ijjj'>
          </view>
        </view>

      </view>
      <view :style="{height: (88+StatusBarRpx)+'rpx'}"></view>
      <!-- #endif -->

      <!---flex布局flex布局开始-->
      <view class="flex flex-direction flex-wrap align-stretch benben-flex-layout">
        <view class='flex flex-wrap align-center justify-center application_fd1_0_ijjj'>
          <text>{{$t('认证信息与账号唯一绑定，我们会对信息进行严格保密')}}</text>
        </view>
        <view class='flex flex-direction flex-wrap align-stretch application_fd1_1_ijjj'>
          <view class='flex flex-direction flex-wrap align-stretch'>
            <view class='flex flex-wrap align-center application_fd1_1_c0_c0_ijjj'>
              <text class='application_fd1_1_c0_c0_c0_ijjj'>{{$t('姓名')}}</text>
              <benben-input class='application_fd1_1_c0_c0_c1_ijjj' type="text" :placeholder="$t('请输入真实姓名')"
                confirm-type="done" :maxlength="-1" :adjust-position='true'
                placeholder-style="color:#999;font-size:32rpx" v-model="name" />
            </view>
            <view class='flex flex-wrap align-center application_fd1_1_c0_c0_ijjj'>
              <text class='application_fd1_1_c0_c0_c0_ijjj'>{{$t('身份证')}}</text>
              <benben-input class='application_fd1_1_c0_c0_c1_ijjj' type="idcard" :placeholder="$t('请输入身份证号')"
                confirm-type="done" :maxlength="18" :adjust-position='true'
                placeholder-style="color:#999;font-size:32rpx" v-model="card_no" />
            </view>
            <view class='flex flex-wrap align-center application_fd1_1_c0_c0_ijjj'>
              <text class='application_fd1_1_c0_c0_c0_ijjj'>{{$t('年龄')}}</text>

              <benben-flex-number-box class-text='flex flex align-center'
                input-class="application_numberBoxInputfd1_1_c0_c2_c1_ijjj" v-model="age" :min="18" :step="1"
                :opacity="0.3">
                <template #minus>
                  <image class='application_fd1_1_c0_c2_c1_c0_ijjj' mode="aspectFit" :src='STATIC_URL+"389.png"'>
                  </image>
                </template>
                <template #plus>
                  <image class='application_fd1_1_c0_c2_c1_c0_ijjj' mode="aspectFit" :src='STATIC_URL+"390.png"'>
                  </image>
                </template>

              </benben-flex-number-box>

            </view>
            <view class='flex flex-wrap align-center application_fd1_1_c0_c0_ijjj'>
              <text class='application_fd1_1_c0_c0_c0_ijjj'>{{$t('性别')}}</text>
              <benben-select-diy ref="showSelectPopup1765970635365" class-text='flex align-center' :items.sync="sexList"
                v-model="sex_id" default-type="id" default-label="name" :allow-cancel='true' type="radio"
                :disabled='false'>
                <benben-select-item v-for='(item,key0) in sexList' :hand-value='item.id' :key='key0'>
                  <template #selected>
                    <view class='flex flex align-center application_fd1_1_c0_c3_c1_c0_ijjj'>
                      <image class='application_fd1_1_c0_c3_c1_c0_c0_ijjj' mode="aspectFill"
                        :src='STATIC_URL+"326.png"'></image>
                      <text class='application_fd1_1_c0_c3_c1_c0_c1_ijjj'>{{item.name}}</text>
                    </view>
                  </template><template #no-selected>
                    <view class='flex flex align-center application_fd1_1_c0_c3_c1_c0_ijjj'>
                      <image class='application_fd1_1_c0_c3_c1_c0_c0_ijjj' mode="aspectFill"
                        :src='STATIC_URL+"381.png"'></image>
                      <text class='application_fd1_1_c0_c3_c1_c0_c1_ijjj'>{{item.name}}</text>
                    </view>
                  </template></benben-select-item></benben-select-diy>
            </view>
            <view class='flex flex-wrap align-center application_fd1_1_c0_c0_ijjj'>
              <text class='application_fd1_1_c0_c0_c0_ijjj'>{{$t('联系方式')}}</text>
              <benben-input class='application_fd1_1_c0_c0_c1_ijjj' type="number" :placeholder="$t('请输入手机号')"
                confirm-type="done" :maxlength="11" :adjust-position='true'
                placeholder-style="color:#999;font-size:32rpx" v-model="mobile" />
            </view>
            <view class='flex flex-direction flex-wrap align-stretch application_fd1_1_c0_c0_ijjj'>
              <view class='flex flex-wrap align-center justify-between application_fd1_1_c0_c5_c0_ijjj'>
                <view class='flex flex-direction flex-wrap align-center'>
                  <benben-image-upload :path.sync="card_people" :img-id.sync="card_people" :is-cropping="false"
                    :is-show-clean="true" atype="upload" img-from="album" class="upload position-relative">
                    <benben-clean-icon v-if="card_people"
                      class='fu-iconfont2 position-absolute application_fd1_1_c0_c5_c0_c0_c0_icon_ijjj'
                      hand-name="benben-image-upload" hand-method="delImage">&#xE8E7;</benben-clean-icon>
                    <image class=" application_fd1_1_c0_c5_c0_c0_c0_image_ijjj" mode="aspectFill"
                      :src="card_people ? card_people : STATIC_URL+'233.png'"></image>
                  </benben-image-upload>
                  <text class='application_fd1_1_c0_c5_c0_c0_c1_ijjj'>{{$t('身份证正面照片')}}</text>
                </view>
                <view class='flex flex-direction flex-wrap align-center'>
                  <image class='application_fd1_1_c0_c5_c0_c1_c0_ijjj' mode="aspectFit" :src='STATIC_URL+"234.png"'>
                  </image>
                  <text class='application_fd1_1_c0_c5_c0_c0_c1_ijjj'>{{$t('示例样图实例')}}</text>
                </view>
              </view>
              <view class='flex flex-wrap align-center justify-between application_fd1_1_c0_c5_c1_ijjj'>
                <view class='flex flex-direction flex-wrap align-center'>
                  <benben-image-upload :path.sync="card_font" :img-id.sync="card_font" :is-cropping="false"
                    :is-show-clean="true" atype="upload" img-from="album" class="upload position-relative">
                    <benben-clean-icon v-if="card_font"
                      class='fu-iconfont2 position-absolute application_fd1_1_c0_c5_c0_c0_c0_icon_ijjj'
                      hand-name="benben-image-upload" hand-method="delImage">&#xE8E7;</benben-clean-icon>
                    <image class=" application_fd1_1_c0_c5_c0_c0_c0_image_ijjj" mode="aspectFill"
                      :src="card_font ? card_font : STATIC_URL+'233.png'"></image>
                  </benben-image-upload>
                  <text class='application_fd1_1_c0_c5_c0_c0_c1_ijjj'>{{$t('身份证反面照片')}}</text>
                </view>
                <view class='flex flex-direction flex-wrap align-center'>
                  <image class='application_fd1_1_c0_c5_c0_c1_c0_ijjj' mode="aspectFit" :src='STATIC_URL+"235.png"'>
                  </image>
                  <text class='application_fd1_1_c0_c5_c0_c0_c1_ijjj'>{{$t('样图实例')}}</text>
                </view>
              </view>
            </view>
          </view>
        </view>
        <view class="" style="width: 100%;height: 300rpx;"></view>
        <view class='flex flex-direction flex-wrap align-stretch application_fd1_2_ijjj'>
          <view class='flex flex-wrap align-center justify-center application_fd1_2_c0_ijjj'>
            <benben-flex-switch-new class-text='flex flex' v-model="isSelect" :disabled='false' :auto='true'>
              <template v-slot:checked>

                <view class='flex flex position-relative align-center'>
                  <image class='application_checkfd1_2_c0_c0_c0_c0_ijjj' mode="aspectFit" :src='STATIC_URL+"326.png"'>
                  </image>
                </view>

              </template>
              <template v-slot:unchecked>

                <view class='flex flex position-relative justify-end align-center'>
                  <image class='application_noCheckfd1_2_c0_c0_c1_c0_ijjj' mode="aspectFit" :src='STATIC_URL+"66.png"'>
                  </image>
                </view>

              </template>
            </benben-flex-switch-new>
            <text class='application_fd1_2_c0_c1_ijjj'>{{$t('我已仔细阅读并同意')}}</text>
            <text @tap.stop="handleJumpDiy" data-type="navigateTo"
              :data-url="`/pages/dlzc/agreements/agreements?type=19`">{{$t('《实名认证服务协议》')}}</text>
          </view>
          <button class='application_fd1_2_c1_ijjj' @tap.stop="getuf852329b9f703Func()">{{$t('提交')}}</button>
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
        "name": "",
        "mobile": "",
        "card_people": "",
        "card_font": "",
        "card_no": "",
        "isSelect": false,
        "age": "18",
        "sexList": [{
          "id": "1",
          "name": "男"
        }, {
          "id": "2",
          "name": "女"
        }],
        "sex_id": "1"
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


      //达人入驻申请
      async getuf852329b9f703Func() {
        if (!validate(this.name, 'require')) {
          this.$message.info(this.$t('请输入真实姓名'));
          return false;
        }
        if (!validate(this.card_no, 'require')) {
          this.$message.info(this.$t('请输入身份证号码'));
          return false;
        }
        // if (!validate(this.card_no, 'idcard')) {
        //   this.$message.info(this.$t('请输入正确的身份证号'));
        //   return false;
        // }
        if (!validate(this.mobile, 'require')) {
          this.$message.info(this.$t('请输入手机号'));
          return false;
        }
        if (!validate(this.mobile, 'phone')) {
          this.$message.info(this.$t('请输入正确的手机号'));
          return false;
        }
        if (!validate(this.card_people, 'require')) {
          this.$message.info(this.$t('请上传身份证正面照片'));
          return false;
        }
        if (!validate(this.card_font, 'require')) {
          this.$message.info(this.$t('请上传身份证反面照片'));
          return false;
        }
        if (this.isSelect === false) {
          this.$message.info(this.$t('请阅读并同意《实名认证服务协议》'));
          return false;
        }
        //请求方法
        //数据验证


        let data6852329b9f703 = await this.$api.dbPost(global.apiUrls.post6852329b9f703, {
          name: this.name,
          mobile: this.mobile,
          card_no: this.card_no,
          card_people: this.card_people,
          card_font: this.card_font,
          audit_status: '1',
          gender: this.sex_id,
          age: this.age
        });
        if (!data6852329b9f703) return
        if (data6852329b9f703.data.code != 1) {
          this.$message.info(data6852329b9f703.data.msg);
          return
        }
        let info6852329b9f703 = data6852329b9f703.data;


        this.$urouter.redirectTo(`/pages/homePage/authenticationInfo/authenticationInfo?status=3`);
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

    .application_fd1_0_ijjj {
      background: #FFF4F1;
      width: 750rpx;
      height: 80rpx;
      color: rgba(247, 99, 63, 1);
      font-size: 24rpx;
      font-weight: 400;
      padding: 0rpx 24rpx 0rpx 24rpx;
    }

    .application_fd1_1_ijjj {
      padding: 0rpx 32rpx 0rpx 32rpx;
    }

    .application_fd1_1_c0_c0_ijjj {
      padding: 32rpx 0rpx 32rpx 0rpx;
      border-bottom: 1px solid #eee;
    }

    .application_fd1_1_c0_c0_c0_ijjj {
      width: 200rpx;
      color: #333333;
      font-size: 32rpx;
      font-weight: 400;
    }

    .application_fd1_1_c0_c0_c1_ijjj {
      height: 50rpx;
      color: #333333;
      font-size: 32rpx;
      font-weight: 400;
    }

    .application_fd1_1_c0_c2_c1_c0_ijjj {
      height: 48rpx;
      margin: 0rpx 4rpx 0rpx 4rpx;
      width: 48rpx;
    }

    .application_fd1_1_c0_c3_c1_c0_ijjj {
      margin: 0rpx 48rpx 0rpx 0rpx;
    }

    .application_fd1_1_c0_c3_c1_c0_c0_ijjj {
      width: 36rpx;
      height: 36rpx;
      border-radius: 0rpx;
      margin: 0rpx 24rpx 0rpx 0rpx;
    }

    .application_fd1_1_c0_c3_c1_c0_c1_ijjj {
      color: #151515;
      font-size: 32rpx;
      font-weight: 500;
    }

    .application_fd1_1_c0_c5_c0_ijjj {
      margin: 24rpx 0rpx 0rpx 0rpx;
    }

    .application_fd1_1_c0_c5_c0_c0_c0_icon_ijjj {
      top: 0rpx;
      right: 0rpx;
      z-index: 10;
      color: #ff5536;
    }

    .application_fd1_1_c0_c5_c0_c0_c0_image_ijjj {
      width: 314rpx;
      height: 204rpx;
    }

    .application_fd1_1_c0_c5_c0_c0_c1_ijjj {
      color: #333333;
      font-size: 28rpx;
      font-weight: 400;
      margin: 24rpx 0rpx 0rpx 0rpx;
    }

    .application_fd1_1_c0_c5_c0_c1_c0_ijjj {
      width: 314rpx;
      height: 204rpx;
      border-radius: 0rpx;
    }

    .application_fd1_1_c0_c5_c1_ijjj {
      margin: 32rpx 0rpx 0rpx 0rpx;
    }

    .application_fd1_2_ijjj {
      background: #F8F8F8;
      background-size: 100% auto;
      position: fixed;
      left: 0rpx;
      bottom: calc(0rpx + var(--benben-window-bottom, 0px));
      width: 100%;
      padding: 34rpx 0rpx 72rpx 56rpx;

      .application_fd1_2_c0_ijjj {
        color: rgba(27, 139, 250, 1);
        font-size: 24rpx;
        font-weight: 400;
        margin: 0rpx 0rpx 50rpx 0rpx;

        .application_checkfd1_2_c0_c0_c0_c0_ijjj {
          width: 32rpx;
          height: 32rpx;
          border-radius: 24rpx 24rpx 24rpx 24rpx;
        }

        .application_noCheckfd1_2_c0_c0_c1_c0_ijjj {
          border-radius: 24rpx 24rpx 24rpx 24rpx;
          width: 32rpx;
          height: 32rpx;
        }

        .application_fd1_2_c0_c1_ijjj {
          margin: 0rpx 0rpx 0rpx 16rpx;
          color: rgba(153, 153, 153, 1);
        }
      }

      .application_fd1_2_c1_ijjj {
        border-radius: 44rpx;
        width: 638rpx;
        line-height: 88rpx;
        font-size: 32rpx;
        background: #1B8BFA;
        color: #FFFFFF;
        height: 88rpx;
        font-weight: 500;
      }
    }

    .application_flex_0_ijjj {
      width: 750rpx;
      height: 88rpx;
      overflow: hidden;
      z-index: 10;
      top: 0rpx;
      background: #fff;
      background-size: 100% auto !important;

      .application_fd0_0_ijjj {
        padding: 0rpx 32rpx 0rpx 32rpx;

        .application_fd0_0_c1_c0_ijjj {
          font-size: 36rpx;
          font-weight: 700;
          color: #333333;
          line-height: 50rpx;
        }
      }
    }

    .application_fd0_0_c0_ijjj {
      width: 120rpx;

      .application_fd0_0_c0_c0_ijjj {
        font-size: 36rpx;
        color: #333;
      }
    }
  }

  ::v-deep .application_numberBoxInputfd1_1_c0_c2_c1_ijjj {
    width: 80rpx;
    height: 50rpx;
    text-align: center;
    background: #FFFFFF;
    color: #323232;
    font-size: 28rpx;
  }
</style>
