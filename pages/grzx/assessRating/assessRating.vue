<template>
  <page-body>
    <view class="page">
      <view class="flex benben-position-layout flex flex-wrap align-center assessRating_flex_0_ijjj"
        :style="{height:(88+StatusBarRpx)+'rpx',paddingTop:StatusBarRpx+'rpx', }">
        <view class='flex flex-wrap align-center justify-between flex-sub assessRating_fd0_0_ijjj'>
          <view class='flex flex-wrap align-center assessRating_fd0_0_c0_ijjj' @tap.stop="handleJumpDiy"
            data-type="back" data-url="1">
            <text class='fu-iconfont2  assessRating_fd0_0_c0_c0_ijjj'>&#xE794;</text>
          </view>
          <view class='flex flex-wrap align-stretch justify-center'>
            <text class='assessRating_fd0_0_c1_c0_ijjj'>{{$t('评价')}}</text>
          </view>
          <view class='flex flex-wrap align-center justify-end assessRating_fd0_0_c0_ijjj'>
          </view>
        </view>

      </view>
      <view :style="{height: (88+StatusBarRpx)+'rpx'}"></view>
      <!---flex布局flex布局开始-->
      <view class="flex flex-direction flex-wrap align-stretch benben-flex-layout assessRating_flex_1_ijjj">
        <view class='flex flex-wrap align-center justify-between assessRating_fd1_0_ijjj'>
          <text class='assessRating_fd1_0_c0_ijjj'>{{$t('星级评价')}}</text>
          <view class='flex flex-wrap align-center'>
            <template v-for="starNum in [1,2,3,4,5]">
              <image @click="star = starNum" v-if="star >= starNum" :key="starNum"
                class='assessRating_star1fd1_0_c1_ijjj' mode="aspectFit" :src='STATIC_URL+"335.png"'></image>
              <image @click="star = starNum" v-else :key="starNum" class='assessRating_star1fd1_0_c1_ijjj'
                mode="aspectFit" :src='STATIC_URL+"366.png"'></image>
            </template>
          </view>
        </view>
        <view class='flex flex-direction flex-wrap align-stretch assessRating_fd1_1_ijjj'>
          <text class='assessRating_fd1_1_c0_ijjj'>{{$t('向导评价')}}</text>
          <view class='flex flex-wrap assessRating_fd1_1_c1_ijjj'>
            <benben-textarea class='flex assessRating_input_fd1_1_c1_ijjj' :placeholder="$t('填写详细说明')"
              :adjust-position='true' :maxlength="200" :show-num='true'
              placeholder-style="color:rgba(161, 161, 161, 1);font-size:28rpx" v-model="content" />
            <template>
              <view class='flex flex justify-end assessRating_numberfd1_1_c1_c0_ijjj'>
                <text>{{content.length}}</text>
                <text>/</text>
                <text>200</text>
              </view>
            </template>
          </view>
        </view>
        <view class='flex flex-wrap align-center'>
          <benben-flex-switch-new class-text='flex flex' v-model="is_ni" :disabled='false' :auto='true'>
            <template v-slot:checked>

              <view class='flex flex position-relative align-center'>
                <image class='assessRating_checkfd1_2_c0_c0_c0_ijjj' mode="aspectFit" :src='STATIC_URL+"326.png"'>
                </image>
              </view>

            </template>
            <template v-slot:unchecked>

              <view class='flex flex position-relative justify-end align-center'>
                <image class='assessRating_noCheckfd1_2_c0_c1_c0_ijjj' mode="aspectFit" :src='STATIC_URL+"66.png"'>
                </image>
              </view>

            </template>
          </benben-flex-switch-new>
          <text class='assessRating_fd1_2_c1_ijjj'>{{$t('匿名评价')}}</text>
        </view>
        <button class='assessRating_fd1_3_ijjj' @tap.stop="submitFunc">{{$t('评价')}}</button>
      </view>

      <!---flex布局flex布局结束-->
      <benben-popup v-model="popupShow1765789668276" :mask="true" :mask-close-able="true" mode='center' :z-index='999'>
        <!---举报提交成功-弹窗flex布局开始-->
        <view class="flex flex-direction align-center justify-between benben-flex-layout assessRating_flex_2_ijjj">
          <text class='assessRating_fd2_0_ijjj'>{{$t('提交成功')}}</text>
          <image class='assessRating_fd2_1_ijjj' mode="aspectFit" :src='STATIC_URL+"20.png"'></image>
          <text class='assessRating_fd2_2_ijjj'>{{$t('订单评价成功')}}</text>
          <button class='assessRating_fd2_3_ijjj' @tap.stop="goBack">{{$t('知道了')}}</button>
        </view>

        <!---举报提交成功-弹窗flex布局结束-->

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
        "popupShow1765789668276": false,
        /** complete_orders【完单数】
         *   evaluate_radio【好评率】
         *   start_count【评价星级】 **/
        "evaluateData": {
          "start_count": "",
          "evaluate_radio": "",
          "complete_orders": ""
        },
        "is_ni": "0",
        "star": "5",
        "content": "",
        daren_id: '',
        aid: '',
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
      }
    },
    watch: {},
    onLoad(options) {
      this.aid = options.aid
      this.daren_id = options.daren_id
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
      goBack(){
        this.popupShow1765789668276 = true;
        uni.navigateBack()
      },

      //提交
      async submitFunc() {
        if (!validate(this.content, 'require')) {
          this.$message.info(this.$t('请输入评价内容'));
          return false;
        }
        //请求方法
        //数据验证


        let data683417d6d5354 = await this.$api.post(global.apiUrls.post683417d6d5354, {
          freeserviceorderlist_id: this.aid,
          freeexpertlist_id: this.daren_id,
          star: this.star,
          content: this.content,
          anonymous_or_not: this.is_ni
        });

        if (data683417d6d5354.data.code != 1) {
          this.$message.info(data683417d6d5354.data.msg);
          return
        }
        let info683417d6d5354 = data683417d6d5354.data;
        this.popupShow1765789668276 = true;
      }
    }
  };
</script>
<style lang="scss" scoped>
  .page {
    width: 100vw;
    overflow-x: hidden;
    min-height: calc(100vh - var(--benben-window-bottom, 0px));
    background: #F8F8F8;
    background-size: 100% auto;

    .assessRating_flex_2_ijjj {
      width: 560rpx;
      height: 584rpx;
      border-radius: 24rpx 24rpx 24rpx 24rpx;
      background: #FFFFFF;
      padding: 72rpx 0rpx 48rpx 0rpx;

      .assessRating_fd2_0_ijjj {
        color: #212121;
        font-size: 36rpx;
        font-weight: 600;
        line-height: 50rpx;
        text-align: left;
        font-style: normal;
      }

      .assessRating_fd2_1_ijjj {
        width: 208rpx;
        height: 150rpx;
        border-radius: 0rpx;
      }

      .assessRating_fd2_2_ijjj {
        color: #212121;
        font-size: 28rpx;
        font-weight: 500;
        line-height: 40rpx;
        text-align: left;
        font-style: normal;
      }

      .assessRating_fd2_3_ijjj {
        border-radius: 49rpx 49rpx 49rpx 49rpx;
        width: 328rpx;
        line-height: 72rpx;
        font-size: 28rpx;
        background: #CCCCCC;
        color: #fff;
        height: 72rpx;
        font-weight: 500;
        font-style: normal;
        text-align: center;
      }
    }

    .assessRating_flex_1_ijjj {
      padding: 32rpx;

      .assessRating_fd1_0_ijjj {
        padding: 32rpx 0rpx 32rpx 0rpx;
        border-bottom: 1px solid #eee;

        .assessRating_fd1_0_c0_ijjj {
          color: #333333;
          font-size: 32rpx;
          font-weight: 500;
        }

        .assessRating_star1fd1_0_c1_ijjj {
          height: 32rpx;
          margin: 0rpx 5rpx 0rpx 5rpx;
          width: 32rpx;
        }
      }

      .assessRating_fd1_1_ijjj {
        padding: 32rpx 0rpx 32rpx 0rpx;

        .assessRating_fd1_1_c0_ijjj {
          color: #1A1A1A;
          font-size: 32rpx;
          font-weight: 500;
          margin: 0rpx 0rpx 24rpx 0rpx;
        }

        .assessRating_fd1_1_c1_ijjj {
          border-radius: 16rpx 16rpx 16rpx 16rpx;
          background: #FAFAFA;
          width: 100%;
          height: 300rpx;
          padding: 20rpx;

          .assessRating_input_fd1_1_c1_ijjj {
            height: 260rpx;
          }

          .assessRating_numberfd1_1_c1_c0_ijjj {
            width: 100%;
            font-size: 24rpx;
            color: #A1A1A1;
            line-height: 46rpx;
            font-weight: 400;
          }
        }
      }

      .assessRating_checkfd1_2_c0_c0_c0_ijjj {
        width: 32rpx;
        height: 32rpx;
        border-radius: 24rpx 24rpx 24rpx 24rpx;
        margin: 0rpx 10rpx 0rpx 0rpx;
      }

      .assessRating_noCheckfd1_2_c0_c1_c0_ijjj {
        border-radius: 24rpx 24rpx 24rpx 24rpx;
        width: 32rpx;
        height: 32rpx;
        margin: 0rpx 10rpx 0rpx 0rpx;
      }

      .assessRating_fd1_2_c1_ijjj {
        color: #999999;
        font-size: 24rpx;
        font-weight: 500;
      }

      .assessRating_fd1_3_ijjj {
        border-radius: 44rpx 44rpx 44rpx 44rpx;
        width: 686rpx;
        line-height: 88rpx;
        font-size: 32rpx;
        background: #1B8BFA;
        color: #fff;
        height: 88rpx;
        position: fixed;
        left: 32rpx;
        bottom: calc(154rpx + var(--benben-window-bottom, 0px));
      }
    }

    .assessRating_flex_0_ijjj {
      width: 750rpx;
      height: 88rpx;
      overflow: hidden;
      z-index: 10;
      top: 0rpx;
      background: #fff;
      background-size: 100% auto !important;

      .assessRating_fd0_0_ijjj {
        padding: 0rpx 32rpx 0rpx 32rpx;

        .assessRating_fd0_0_c1_c0_ijjj {
          font-size: 36rpx;
          font-weight: 700;
          color: #333333;
          line-height: 50rpx;
        }
      }
    }

    .assessRating_fd0_0_c0_ijjj {
      width: 120rpx;

      .assessRating_fd0_0_c0_c0_ijjj {
        font-size: 36rpx;
        color: #333;
      }
    }
  }
</style>
