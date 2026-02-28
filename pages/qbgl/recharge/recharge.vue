<template>
  <page-body>
    <view class="page">
      <!-- #ifndef H5 -->
      <view class="flex align-stretch benben-position-layout flex recharge_flex_0_ijjj"
        :style="{height:(88+StatusBarRpx)+'rpx',paddingTop:StatusBarRpx+'rpx', }">
        <view class='flex align-center justify-between flex-sub recharge_fd0_0_ijjj'>
          <view class='flex align-center recharge_fd0_0_c0_ijjj' @tap.stop="handleJumpDiy" data-type="back"
            data-url="1">
            <text class='fu-iconfont2  recharge_fd0_0_c0_c0_ijjj'>&#xE794;</text>
          </view>
          <view class='flex align-center'>
            <text class='recharge_fd0_0_c1_c0_ijjj'>{{$t('充值')}}</text>
          </view>
          <view class='flex align-center recharge_fd0_0_c0_ijjj'>
          </view>
        </view>

      </view>
      <view :style="{height: (88+StatusBarRpx)+'rpx'}"></view>
      <!-- #endif -->

      <!---充值头flex布局开始-->
      <view class="flex flex-direction flex-wrap align-stretch benben-flex-layout recharge_flex_1_ijjj">
        <!-- <text class='recharge_fd1_0_ijjj'  >{{$t('充值金额')}}</text>
 -->
        <view class='flex flex-direction flex-wrap align-stretch recharge_fd1_1_ijjj'>
          <benben-select-diy ref="showSelectPopup1687676735456" class-text='flex-wrap align-center flex'
            :items.sync="dataMessage" v-model="payable_money" :label.sync="type_id" default-type="payable_money"
            default-label="aid" :allow-cancel='true' type="radio" :disabled='false'>
            <benben-select-item v-for='(item,key0) in dataMessage' :hand-value='item.payable_money' :key='key0'>
              <template #selected>
                <view class='flex flex-direction align-center justify-center flex recharge_fd1_1_c0_c0_ijjj'>
                  <view class='flex flex-wrap align-center'>
                    <text class='recharge_fd1_1_c0_c0_c0_c0_ijjj'>{{item.payable_money}}</text>
                    <text class='recharge_fd1_1_c0_c0_c0_c1_ijjj'>{{$t('鲜花')}}</text>
                  </view>
                  <view class='flex flex-wrap align-center recharge_fd1_1_c0_c0_c1_ijjj'>
                    <text class='recharge_fd1_1_c0_c0_c1_c0_ijjj'>{{item.name}}</text>
                  </view>
                </view>
              </template><template #no-selected>
                <view class='flex flex-direction align-center justify-center flex recharge_fd1_1_c0_c1_ijjj'>
                  <view class='flex flex-wrap align-center'>
                    <text class='recharge_fd1_1_c0_c1_c0_c0_ijjj'>{{item.payable_money}}</text>
                    <text class='recharge_fd1_1_c0_c1_c0_c1_ijjj'>{{$t('鲜花')}}</text>
                  </view>
                  <text class='recharge_fd1_1_c0_c1_c1_ijjj'>{{item.name}}</text>
                </view>
              </template></benben-select-item></benben-select-diy>
          <view class='flex flex-direction flex-wrap align-stretch recharge_fd1_1_c1_ijjj'>
            <view class='flex flex-wrap align-center justify-center recharge_fd1_1_c1_c0_ijjj'>
              <benben-flex-switch-new class-text='flex flex' v-model="isSelect" :disabled='false' :auto='true'>
                <template v-slot:checked>

                  <view class='flex flex position-relative align-center'>
                    <image class='recharge_checkfd1_1_c1_c0_c0_c0_c0_ijjj' mode="aspectFit" :src='STATIC_URL+"326.png"'>
                    </image>
                  </view>

                </template>
                <template v-slot:unchecked>

                  <view class='flex flex position-relative justify-end align-center'>
                    <image class='recharge_noCheckfd1_1_c1_c0_c0_c1_c0_ijjj' mode="aspectFit"
                      :src='STATIC_URL+"66.png"'></image>
                  </view>

                </template>
              </benben-flex-switch-new>
              <text class='recharge_fd1_1_c1_c0_c1_ijjj'>{{$t('同意')}}</text>
              <text class='recharge_fd1_1_c1_c0_c2_ijjj' @tap.stop="handleJumpDiy" data-type="navigateTo"
                :data-url="`/pages/dlzc/agreements/agreements?type=25`">{{$t('《充值服务协议》')}}</text>
              <!-- <text class='recharge_fd1_1_c1_c0_c3_ijjj'>{{$t('遇到充值问题？')}}</text> -->
              <!-- <text class='recharge_fd1_1_c1_c0_c4_ijjj'>{{$t('在线客服>')}}</text> -->
            </view>
            <button class='recharge_fd1_1_c1_c1_ijjj' @tap.stop="gopayFunc()">{{$t('立即充值')}}</button>
          </view>
        </view>
        <!-- <text class='recharge_fd1_2_ijjj'  >{{$t('自定义输入金额')}}</text>
 --><!--     <view   class='flex flex-wrap align-center recharge_fd1_3_ijjj'      >
        <text class='recharge_fd1_3_c0_ijjj'  >￥</text>
<benben-input class='recharge_fd1_3_c1_ijjj'   type="number" :placeholder="`0.00`" confirm-type="done" :maxlength="12" placeholder-style="color:rgba(191, 191, 191, 1);font-size:32rpx"  v-model="payable_money" />
</view>
 --><!-- <text class='recharge_fd1_4_ijjj'  >{{$t('选择支付方式')}}</text>
 --><!--     <benben-select-diy ref="showSelectPopup1689836356682" class-text='flex-direction flex-wrap align-stretch flex recharge_fd1_5_ijjj'   :items.sync="payType" v-model="pay_id"  default-type="value" default-label="name" :allow-cancel='true' type="radio" :disabled='false'  >
    <benben-select-item v-for = '(item,key0) in payType' :hand-value='item.value' :key='key0'>
        <template #selected>    <view   class='flex align-center flex recharge_fd1_5_c0_ijjj'      >
        <image class='recharge_fd1_5_c0_c0_ijjj'  mode="aspectFit"  :src='item.image'></image>
<text class='recharge_fd1_5_c0_c1_ijjj'  >{{item.name}}</text>
<image class='recharge_fd1_5_c0_c2_ijjj'  mode="aspectFit"  :src='STATIC_URL+"37.png"'></image>
</view>
</template><template #no-selected>    <view   class='flex align-center flex recharge_fd1_5_c0_ijjj'      >
        <image class='recharge_fd1_5_c0_c0_ijjj'  mode="aspectFit"  :src='item.image'></image>
<text class='recharge_fd1_5_c0_c1_ijjj'  >{{item.name}}</text>
<image class='recharge_fd1_5_c0_c2_ijjj'  mode="aspectFit"  :src='STATIC_URL+"381.png"'></image>
</view>
</template></benben-select-item></benben-select-diy>
 --><!-- <button class='recharge_fd1_6_ijjj'  @tap.stop="getOrderFunc()"  >{{$t('充值')}}</button>
 -->
        <view class='flex flex-wrap align-center justify-center'>
          <view class='flex flex-direction flex-wrap align-start recharge_fd1_7_c0_ijjj'>
            <text class='recharge_fd1_7_c0_c0_ijjj'>{{$t('其他金额')}}</text>
            <view class='flex flex-wrap align-center'>
              <text class='recharge_fd1_7_c0_c1_c0_ijjj'>¥</text>
              <benben-input class='recharge_fd1_7_c0_c1_c1_ijjj' type="number" :placeholder="$t('请输入')"
                confirm-type="done" :maxlength="-1" :adjust-position='true' v-model="payable_money"
                placeholder-style="color:rgba(191, 191, 191, 1);font-size:48rpx" />
            </view>
          </view>
        </view>
      </view>

      <!---充值头flex布局结束-->
      <benben-popup v-model="popupShow1750211945514" :mask="true" :mask-close-able="true" mode='bottom' :z-index='999'>
        <!---flex布局2flex布局开始-->
        <view class="flex benben-flex-layout flex-wrap align-center">
          <view class='flex flex-direction flex-wrap align-stretch recharge_fd2_0_ijjj'>
            <view class='flex flex-wrap align-center justify-center recharge_fd2_0_c0_ijjj'>
              <text class='recharge_fd2_0_c0_c0_ijjj'>{{$t('支付费用')}}</text>
              <image class='recharge_fd2_0_c0_c1_ijjj' mode="aspectFit" :src='STATIC_URL+"377.png"'></image>
            </view>
            <view class='flex flex-direction flex-wrap align-stretch'>
              <text class='recharge_fd2_0_c1_c0_ijjj'>{{$t('请选择支付方式')}}</text>
              <view class='flex flex-wrap align-center justify-between'>
                <view class='flex flex-wrap align-center'>
                  <image class='recharge_fd2_0_c1_c1_c0_c0_ijjj' mode="aspectFit" :src='STATIC_URL+"294.png"'></image>
                  <text class='recharge_fd2_0_c1_c1_c0_c1_ijjj'>{{$t('微信支付')}}</text>
                </view>
                <image class='recharge_fd2_0_c1_c1_c1_ijjj' mode="aspectFit" :src='STATIC_URL+"326.png"'></image>
              </view>
            </view>
            <view class='flex flex-wrap align-center justify-center recharge_fd2_0_c2_ijjj' @tap.stop="getOrderFunc()">
              <text>{{$t('立即充值')}}</text>
              <text class='recharge_fd2_0_c2_c1_ijjj' v-if=" payable_money!=''">¥</text>
              <text class='recharge_fd2_0_c2_c2_ijjj' v-if=" payable_money!=''">{{payable_money}}</text>
            </view>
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
  import {
    benbenImageSrcResolution
  } from '@/common/utils/utils.js'

  export default {
    components: {},


    data() {
      return {
        "popupShow1750211945514": false,
        "type": [{
          "name": "100元",
          "value": "1",
          "image": ""
        }, {
          "name": "200元",
          "value": "2",
          "image": ""
        }, {
          "name": "300元",
          "value": "3",
          "image": ""
        }, {
          "name": "400元",
          "value": "4",
          "image": ""
        }, {
          "name": "500元",
          "value": "5",
          "image": ""
        }, {
          "name": "600元",
          "value": "6",
          "image": ""
        }],
        "type_id": "1",
        "payType": [{
          "name": "微信",
          "value": "wx",
          "image": benbenImageSrcResolution('93.png', 'diy')
        }, {
          "name": "支付宝",
          "value": "alipay",
          "image": benbenImageSrcResolution('94.png', 'diy')
        }],
        "pay_id": "wx",
        "dataMessage": [],
        "payable_money": "",
        /** payable_money【应付金额】
         *   order_sn【订单号】 **/
        "dataDetails": {
          "order_sn": "",
          "payable_money": ""
        },
        "isSelect": false
      };
    },
    computed: {

    },
    watch: {},
    onLoad(options) {
      this.getTypeFunc()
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


      //钱包-获取充值规则
      async getTypeFunc() {
        //请求方法
        //数据验证


        let datadataMessage = await this.$api.get(global.apiUrls.post636f522d2dbe9, {

        });

        if (datadataMessage.data.code != 1) {
          this.$message.info(datadataMessage.data.msg);
          return
        }
        let infodataMessage = datadataMessage.data;
        this.dataMessage = infodataMessage.data

      },
      //钱包-生成充值订单
      async getOrderFunc() {
        //请求方法
        //数据验证


        let datadataDetails = await this.$api.dbPost(global.apiUrls.post636f632a12277, {
          payable_money: this.payable_money,
          product_id: this.type_id,
          pay_type: this.pay_id
        });
        if (!datadataDetails) return
        if (datadataDetails.data.code != 1) {
          this.$message.info(datadataDetails.data.msg);
          return
        }
        let infodataDetails = datadataDetails.data;
        this.dataDetails = infodataDetails.data

        this.popupShow1750211945514 = false;
        this.getmr45cc07566415Func()
      },
      //支付
      gopayFunc() {
        if (!validate(this.payable_money, 'require')) {
          this.$message.info(this.$t('请选择充值金额'));
          return false;
        }
        if (this.isSelect === false) {
          this.$message.info(this.$t('请阅读并同意充值服务协议'));
          return false;
        }
        this.popupShow1750211945514 = true;
      },
      // //订单-获取微信支付参数
      // async getmr45cc07566415Func() {
      //   //请求方法
      //   //数据验证


      //   let data645cc07566415 = await this.$api.post(global.apiUrls.post645cc07566415, {
      //     order_sn: this.dataDetails.order_sn,
      //     wxpaytype: 'minipay'
      //   });

      //   if (data645cc07566415.data.code != 1) {
      //     this.$message.info(data645cc07566415.data.msg);
      //     return
      //   }
      //   let info645cc07566415 = data645cc07566415.data;


      //   this.$urouter.navigateTo(`/pages/qbgl/rechargeSuccess/rechargeSuccess?money=${this.payable_money}`);
      // },
      //微信支付
      async getmr45cc07566415Func() {
      	let formData = {}
      	formData.order_sn = this.dataDetails.order_sn
      	formData.wxpaytype = 'wx_mp'
      	//请求方法
      	//数据验证
      	let datadataRotograph = await this.$api.post(global.apiUrls.post645cc07566415,formData);
      	if (datadataRotograph.data.code == 1) {
          // this.paySuccessFunc();
      		// this.$message.info(datadataRotograph.data.msg);
      		// return
      		let payInfo = JSON.parse(datadataRotograph.data.data);
      		WeixinJSBridge.invoke(
      			'getBrandWCPayRequest',
      			{
      				appId: payInfo.appId,//公众号ID，由商户传入
      				timeStamp: payInfo.timeStamp,//时间戳，自1970年以来的秒数
      				nonceStr: payInfo.nonceStr,//随机串
      				package: payInfo.package, // 统一支付接口返回的prepay_id参数值
      				signType: payInfo.signType,//微信签名方式：
      				paySign: payInfo.paySign,//微信签名
      			},
      			(res) =>{
      				if (res.err_msg == "get_brand_wcpay_request:ok") {
      					//支付成功
      					this.$urouter.navigateTo(`/pages/qbgl/rechargeSuccess/rechargeSuccess?money=${this.payable_money}`);
      				}
      			}
      		);
      	}
      },
    }
  };
</script>
<style lang="scss" scoped>
  .page {
    width: 100vw;
    overflow-x: hidden;
    min-height: calc(100vh - var(--benben-window-bottom, 0px));
    background: url(image-path('380.png')) no-repeat;
    background-size: 100% auto;

    .recharge_fd2_0_ijjj {
      border-radius: 24rpx 24rpx 0rpx 0rpx;
      background: #FFFFFF;
      background-size: 100% auto;
      width: 100%;
      padding: 32rpx 30rpx 45rpx 30rpx;

      .recharge_fd2_0_c0_ijjj {
        position: relative;
        margin: 0rpx 0rpx 59rpx 0rpx;

        .recharge_fd2_0_c0_c0_ijjj {
          color: #212121;
          font-size: 32rpx;
          font-weight: 500;
        }

        .recharge_fd2_0_c0_c1_ijjj {
          width: 36rpx;
          height: 2036rpx;
          border-radius: 0rpx;
          position: absolute;
          right: 0rpx;
        }
      }

      .recharge_fd2_0_c1_c0_ijjj {
        color: #212121;
        font-size: 28rpx;
        font-weight: 700;
        margin: 0rpx 0rpx 40rpx 0rpx;
      }

      .recharge_fd2_0_c1_c1_c0_c0_ijjj {
        width: 56rpx;
        height: 56rpx;
        border-radius: 0rpx;
        margin: 0rpx 24rpx 0rpx 0rpx;
      }

      .recharge_fd2_0_c1_c1_c0_c1_ijjj {
        color: #333333;
        font-size: 32rpx;
        font-weight: 400;
      }

      .recharge_fd2_0_c1_c1_c1_ijjj {
        width: 36rpx;
        height: 36rpx;
        border-radius: 0rpx;
      }

      .recharge_fd2_0_c2_ijjj {
        background: #1B8BFA;
        width: 686rpx;
        height: 88rpx;
        border-radius: 44rpx;
        color: #FFFFFF;
        font-size: 32rpx;
        font-weight: 500;
        margin: 93rpx 0rpx 0rpx 0rpx;

        .recharge_fd2_0_c2_c1_ijjj {
          margin: 0rpx 0rpx 0rpx 10rpx;
        }

        .recharge_fd2_0_c2_c2_ijjj {
          color: #FFFFFF;
          font-size: 32rpx;
          font-weight: 500;
        }
      }
    }

    .recharge_flex_1_ijjj {
      background: #F5F5F5;
      background-size: 100% auto !important;
      padding: 33rpx 0rpx 0rpx 0rpx;
      border-radius: 32rpx 32rpx 0rpx 0rpx;
      margin: 24rpx 0rpx 0rpx 0rpx;

      .recharge_fd1_0_ijjj {
        margin: 0rpx 32rpx 24rpx 32rpx;
        font-weight: 700;
        font-size: 32rpx;
        color: rgba(51, 51, 51, 1);
      }

      .recharge_fd1_1_ijjj {
        padding: 0rpx 0rpx 0rpx 25rpx;

        .recharge_fd1_1_c0_c0_ijjj {
          width: 332rpx;
          height: 161rpx;
          border-radius: 24rpx 24rpx 24rpx 24rpx;
          border: 1px solid rgba(46, 114, 233, 1);
          position: relative;
          margin: 0rpx 7rpx 36rpx 7rpx;
          background: #E6EFFE;
          background-size: 100% auto;

          .recharge_fd1_1_c0_c0_c0_c0_ijjj {
            color: #337BF0;
            font-size: 40rpx;
            font-weight: 700;
          }

          .recharge_fd1_1_c0_c0_c0_c1_ijjj {
            color: #337BF0;
            font-size: 24rpx;
            font-weight: 700;
            margin: 0rpx 0rpx 0rpx 8rpx;
          }

          .recharge_fd1_1_c0_c0_c1_ijjj {
            margin: 8rpx 0rpx 0rpx 0rpx;

            .recharge_fd1_1_c0_c0_c1_c0_ijjj {
              font-size: 24rpx;
              font-weight: 500;
              color: #337BF0;
              line-height: 45rpx;
            }
          }
        }

        .recharge_fd1_1_c0_c1_ijjj {
          margin: 0rpx 7rpx 36rpx 7rpx;
          width: 332rpx;
          height: 161rpx;
          border-radius: 24rpx 24rpx 24rpx 24rpx;
          border: 1px solid rgba(255, 255, 255, 1);
          background: #FFFFFF;
          background-size: 100% auto;

          .recharge_fd1_1_c0_c1_c0_c0_ijjj {
            color: #333333;
            font-size: 40rpx;
            font-weight: 700;
          }

          .recharge_fd1_1_c0_c1_c0_c1_ijjj {
            color: #333333;
            font-size: 24rpx;
            font-weight: 700;
            margin: 0rpx 0rpx 0rpx 8rpx;
          }

          .recharge_fd1_1_c0_c1_c1_ijjj {
            font-size: 28rpx;
            font-weight: 700;
            color: #212121;
            line-height: 45rpx;
            margin: 8rpx 0rpx 0rpx 0rpx;
          }
        }

        .recharge_fd1_1_c1_ijjj {
          width: 100%;
          position: fixed;
          left: 0rpx;
          bottom: calc(0rpx + var(--benben-window-bottom, 0px));
          padding: 0rpx 32rpx 48rpx 32rpx;

          .recharge_fd1_1_c1_c0_ijjj {
            color: #8262F6;
            font-size: 24rpx;
            font-weight: 400;
            margin: 0rpx 0rpx 59rpx 0rpx;

            .recharge_checkfd1_1_c1_c0_c0_c0_c0_ijjj {
              width: 32rpx;
              height: 32rpx;
              border-radius: 24rpx 24rpx 24rpx 24rpx;
            }

            .recharge_noCheckfd1_1_c1_c0_c0_c1_c0_ijjj {
              border-radius: 24rpx 24rpx 24rpx 24rpx;
              width: 32rpx;
              height: 32rpx;
            }

            .recharge_fd1_1_c1_c0_c1_ijjj {
              color: rgba(153, 153, 153, 1);
              margin: 0rpx 0rpx 0rpx 16rpx;
            }

            .recharge_fd1_1_c1_c0_c2_ijjj {
              color: rgba(51, 51, 51, 1);
            }

            .recharge_fd1_1_c1_c0_c3_ijjj {
              color: rgba(153, 153, 153, 1);
            }

            .recharge_fd1_1_c1_c0_c4_ijjj {
              color: rgba(27, 139, 250, 1);
            }
          }

          .recharge_fd1_1_c1_c1_ijjj {
            border-radius: 44rpx;
            width: 686rpx;
            line-height: 88rpx;
            font-size: 28rpx;
            background: #1B8BFA;
            color: #FFFFFF;
            height: 88rpx;
            font-weight: 500;
          }
        }
      }

      .recharge_fd1_2_ijjj {
        margin: 32rpx 32rpx 20rpx 32rpx;
        font-weight: 700;
        font-size: 32rpx;
        color: #333;
      }

      .recharge_fd1_3_ijjj {
        margin: 0rpx 32rpx 0rpx 32rpx;
        padding: 0rpx 0rpx 30rpx 0rpx;
        border-bottom: 1px solid #eee;

        .recharge_fd1_3_c0_ijjj {
          font-size: 40rpx;
          font-weight: 400;
          color: #333;
          margin: 0rpx 38rpx 0rpx 0rpx;
        }

        .recharge_fd1_3_c1_ijjj {
          font-size: 32rpx;
          font-weight: 400;
          color: #333;
        }
      }

      .recharge_fd1_4_ijjj {
        margin: 40rpx 32rpx 20rpx 32rpx;
        font-size: 32rpx;
        font-weight: 700;
        color: #333;
      }

      .recharge_fd1_6_ijjj {
        border-radius: 50rpx 50rpx 50rpx 50rpx;
        font-size: 32rpx;
        background: var(--benbenbgColor2);
        color: var(--benbenFontColor3);
        width: 686rpx;
        height: 88rpx;
        line-height: 88rpx;
        font-weight: 500;
        position: fixed;
        left: 32rpx;
        bottom: calc(40rpx + var(--benben-window-bottom, 0px));
      }

      .recharge_fd1_7_c0_ijjj {
        border-radius: 24rpx 24rpx 24rpx 24rpx;
        background: #FFFFFF;
        width: 686rpx;
        height: 204rpx;
        padding: 32rpx;

        .recharge_fd1_7_c0_c0_ijjj {
          color: #333333;
          font-size: 28rpx;
          font-weight: 700;
          margin: 0rpx 0rpx 16rpx 0rpx;
        }

        .recharge_fd1_7_c0_c1_c0_ijjj {
          color: #333333;
          font-size: 48rpx;
          font-weight: 700;
          margin: 0rpx 28rpx 0rpx 0rpx;
        }

        .recharge_fd1_7_c0_c1_c1_ijjj {
          color: #333;
          font-size: 48rpx;
        }
      }
    }

    .recharge_fd1_5_c0_ijjj {
      padding: 18rpx 0rpx 18rpx 0rpx;
    }

    .recharge_fd1_5_c0_c0_ijjj {
      width: 52rpx;
      height: 52rpx;
      border-radius: 26rpx 26rpx 26rpx 26rpx;
      margin: 0rpx 16rpx 0rpx 0rpx;
    }

    .recharge_fd1_5_c0_c1_ijjj {
      font-size: 28rpx;
      font-weight: 400;
      color: #333;
    }

    .recharge_fd1_5_c0_c2_ijjj {
      width: 36rpx;
      height: 36rpx;
      border-radius: 18rpx 18rpx 18rpx 18rpx;
      margin: 0rpx 0rpx 0rpx auto;
    }

    .recharge_flex_0_ijjj {
      width: 750rpx;
      height: 88rpx;
      overflow: hidden;
      z-index: 10;
      top: 0rpx;
      background: url(image-path('380.png')) no-repeat;
      background-size: 100% auto !important;

      .recharge_fd0_0_ijjj {
        padding: 0rpx 32rpx 0rpx 32rpx;
        line-height: 88rpx;

        .recharge_fd0_0_c1_c0_ijjj {
          font-size: 36rpx;
          font-weight: 500;
          color: rgba(255, 255, 255, 1);
        }
      }
    }

    .recharge_fd0_0_c0_ijjj {
      width: 180rpx;

      .recharge_fd0_0_c0_c0_ijjj {
        font-size: 32rpx;
        font-weight: 500;
        color: rgba(255, 255, 255, 1);
      }
    }
  }

  ::v-deep .recharge_fd1_5_ijjj {
    margin: 0rpx 32rpx 0rpx 32rpx;
  }
</style>
