<template>
  <page-body>
    <view class="page">
      <!-- #ifndef H5 -->
      <view class="flex benben-position-layout flex flex-wrap align-center share_flex_0_ijjj"
        :style="{height:(88+StatusBarRpx)+'rpx',paddingTop:StatusBarRpx+'rpx', }">
        <view class='flex flex-wrap align-center justify-between flex-sub share_fd0_0_ijjj'>
          <view class='flex flex-wrap align-center share_fd0_0_c0_ijjj' @tap.stop="handleJumpDiy" data-type="back"
            data-url="1">
            <text class='fu-iconfont2  share_fd0_0_c0_c0_ijjj'>&#xE794;</text>
          </view>
          <view class='flex flex-wrap align-stretch justify-center'>
            <text class='share_fd0_0_c1_c0_ijjj'></text>
          </view>
          <view class='flex flex-wrap align-center justify-end share_fd0_0_c0_ijjj'>
          </view>
        </view>

      </view>
      <view :style="{height: (88+StatusBarRpx)+'rpx'}"></view>
      <!-- #endif -->

      <!---flex布局flex布局开始-->
      <view class="flex flex-direction flex-wrap align-center benben-flex-layout share_flex_1_ijjj">
        <view class='flex flex-direction flex-wrap align-center share_fd1_0_ijjj'>
          <image class='share_fd1_0_c0_ijjj' mode="aspectFit" :src='dataInfo.avatar'></image>
          <text class='share_fd1_0_c1_ijjj'>{{dataInfo.nickname}}</text>
          <view class='flex flex-wrap align-center justify-center share_fd1_0_c2_ijjj'>
            <image class='share_fd1_0_c2_c0_ijjj' mode="aspectFill" :src='shareInfo.qrcode_url'></image>
          </view>
          <text class='share_fd1_0_c3_ijjj'>{{$t('邀请码：')}}{{dataInfo.invite_code}}</text>
          <button class='share_fd1_0_c4_ijjj' @tap.stop="change(2)">{{$t('分享链接')}}</button>
          <button class='share_fd1_0_c5_ijjj' @tap.stop="change(1)">{{$t('保存图片')}}</button>
          <button class='share_fd1_0_c6_ijjj' @tap.stop="change(3)">{{$t('分享海报')}}</button>
        </view>
      </view>

      <!---flex布局flex布局结束-->
      <benben-popup v-model="popupShow1750064363695" :mask="true" :mask-close-able="true" mode='bottom' :z-index='999'>
        <!---flex布局2flex布局开始-->
        <view class="flex benben-flex-layout flex-wrap align-center">
          <view class='flex flex-direction flex-wrap align-center share_fd2_0_ijjj'>
            <view class='flex flex-wrap align-center justify-center share_fd2_0_c0_ijjj'>
              <text>{{$t('分享至')}}</text>
              <image class='share_fd2_0_c0_c1_ijjj' mode="aspectFit" :src='STATIC_URL+"45.png"'
                @tap.stop="popupShow1750064363695=false"></image>
            </view>
            <view class='flex flex-direction flex-wrap align-center' @tap.stop="getShare">
              <image class='share_fd2_0_c1_c0_ijjj' mode="aspectFit" :src='STATIC_URL+"288.png"'></image>
              <text class='share_fd2_0_c1_c1_ijjj'>{{$t('微信好友')}}</text>
            </view>
          </view>
        </view>

        <!---flex布局2flex布局结束-->

      </benben-popup>
      <benben-popup v-model="popupShow1765966671061" :mask="true" :mask-close-able="true" mode='center' :z-index='999'>
        <!---flex布局3flex布局开始-->
        <view class="flex flex-direction flex-wrap align-center justify-center benben-flex-layout">
          <view class='flex flex-direction flex-wrap align-center share_fd3_0_ijjj'>
            <text class='share_fd3_0_c0_ijjj'>{{$t('选择要保存的图片')}}</text>
            <button class='share_fd3_0_c1_ijjj' @tap.stop="getHaibaoFunc()">{{$t('保存整张海报')}}</button>
            <button class='share_fd3_0_c2_ijjj' @tap.stop="shareImg">{{$t('只保存二维码')}}</button>
          </view>
          <image class='share_fd3_1_ijjj' mode="aspectFill" :src='STATIC_URL+"384.png"'
            @tap.stop="popupShow1765966671061=false"></image>
        </view>

        <!---flex布局3flex布局结束-->

      </benben-popup>
      <l-painter :css='{"width":`686rpx`,"height":`1062rpx`,"background":`none`}' ref="painter1765967552636"
        :hidden='true' file-type='png' path-type='url'>
        <template v-if="painterParam1765967552636">
          <l-painter-image
            :css='{"width":`686rpx`,"height":`1062rpx`,"position":`absolute`,"top":`66rpx`,"left":`0rpx`,"zIndex":`1`}'
            :src='STATIC_URL+"383.png"'></l-painter-image>
          <l-painter-image
            :css='{"width":`128rpx`,"height":`128rpx`,"position":`absolute`,"top":`0rpx`,"left":`265rpx`,"zIndex":`3`,"borderRadius":`64rpx`,"border":`4rpx solid #FFFFFF`}'
            :src='dataInfo.avatar'></l-painter-image>
          <l-painter-text
            :css='{"position":`absolute`,"top":`148rpx`,"left":`222rpx`,"zIndex":`4`,"fontSize":`28rpx`,"color":`#FFFFFF`,"lineClamp":`1`,"width":`200rpx`,"textAlign":`center`}'
            :text="dataInfo.nickname"></l-painter-text>
          <l-painter-image
            :css='{"width":`280rpx`,"height":`280rpx`,"position":`absolute`,"top":`334rpx`,"left":`194rpx`,"zIndex":`5`,"border":`4rpx solid #FFFFFF`}'
            :src='shareInfo.qrcode_url'></l-painter-image>
          <l-painter-text
            :css='{"position":`absolute`,"top":`640rpx`,"left":`212rpx`,"zIndex":`6`,"fontSize":`28rpx`,"color":`#1975FA`}'
            :text="'邀请码：'+dataInfo.invite_code"></l-painter-text>

        </template>
      </l-painter>


    </view>
  </page-body>
</template>
<script>
  import jweixin from 'jweixin-module';

  import {
    validate
  } from '@/common/utils/validate.js'

  export default {
    components: {},


    data() {
      return {
        "painterParam1765967552636": false,
        "popupShow1765966671061": false,
        "popupShow1750064363695": false,
        "canvasImg": "",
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
        "dataInfo": {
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
        shareInfo: {},
        share_type: '',
        signInfo: {},
      };
    },
    computed: {

    },
    watch: {},
    onLoad(options) {
      this.getbmc78c4772da97Func()
      this.getShareInfo()
      this.getSignatureInfo()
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
      change(type){
        if(type==1){
          this.popupShow1765966671061=true
        }else if(type==2){
            this.copyText(this.shareInfo.url)
        }else{
          this.getHaibaoFunc(3)
        }

      },
      // 获取公众号签名参数
      async getSignatureInfo() {
        let link = window.location.href.split("#")[0]; // 获取当前的网址
        this.urls = link
        // let link = 'https://manage.fangci.top'
        let datadataDetails = await this.$api.post(global.apiUrls.post6965d868de79e, {
          url: encodeURIComponent(link)
        });

        if (datadataDetails.data.code != 1) {
          this.$message.info(datadataDetails.data.msg);
          return
        }
        let infodataDetails = datadataDetails.data.data;
        this.signInfo = infodataDetails
      },
      // goShare(){
      //   if(this.share_type==1){
      //     this.shareHref()
      //   }else{
      //     this.shareCustomImage()
      //   }
      // },
      // 分享
      // Blob路径转网络路径工具函数
      convertBlobToUrl(blobUrl) {
        if (!blobUrl.startsWith('blob:')) {
          console.warn('输入路径不是Blob URL');
          return blobUrl;
        }
        return new Promise((resolve, reject) => {
          const img = new Image();
          img.src = blobUrl;
          img.onload = () => {
            const canvas = document.createElement('canvas');
            const ctx = canvas.getContext('2d');
            canvas.width = img.width;
            canvas.height = img.height;
            ctx.drawImage(img, 0, 0);
            const base64Url = canvas.toDataURL('image/png');
            resolve(base64Url);
          };
          img.onerror = () => reject(new Error('Blob URL转换失败'));
        });
      },
      async getShare() {
        // if(this.share_type==1){
        //   this.goShare()
        // }else{
        let url = await this.painterGenerateImages('painter1765967552636', 'painterParam1765967552636');
        this.canvasImg = await this.convertBlobToUrl(url);
        console.log('this.canvasImg', this.canvasImg)
        // setTimeout(()=>{
        this.goShare()
        // },2000)
        // }

      },
      goShare() {

        let that = this;
        // let link = window.location.href.split("#")[0];		// 获取当前的网址
        // let link = 'https://manage.fangci.top'
        jweixin.config({
          // 默认为false  为true的时候是调试模式，会打印出日志
          debug: true,
          appId: that.signInfo.appId, // 必填，appId
          timestamp: that.signInfo.timestamp, // 必填，生成签名的时间戳
          nonceStr: that.signInfo.nonceStr, // 必填，生成签名的随机串
          signature: that.signInfo.signature, // 必填，签名
          // 必填，需要使用到的接口列表，凡是要用到接口都要填写
          jsApiList: ['updateAppMessageShareData', 'updateTimelineShareData', ]
        })

        jweixin.ready(function() {
          const link = that.shareInfo.url, // 分享链接
            title = '', // 分享标题
            desc = '', // 分享描述
            imgUrl = that.canvasImg; // 分享图标， 用网络图片
          jweixin.checkJsApi({
            jsApiList: [
              'updateAppMessageShareData', 'updateTimelineShareData',
            ],
            success: function(res) {
              console.log("ok", JSON.stringify(res));
            },
            error: function(res) {
              console.log("error", res);
            },
          });
          // if (type == 1) {
          // 分享给好友
          jweixin.updateAppMessageShareData({
            title, // 分享标题
            desc, // 分享描述
            link, //分享链接
            imgUrl, // 分享图标
            success: function() {
              console.log('分享成功111')
            }
          })
          // } else {
          // 	// 分享到朋友圈
          // 	jweixin.updateTimelineShareData({
          // 		title, // 分享标题
          // 		link, //分享链接
          // 		imgUrl, // 分享图标
          // 		success: function() {
          // 			console.log('分享成功222')
          // 		}
          // 	})
          // }


        })
      },
      openShare(type) {
        this.share_type = type
        this.popupShow1750064363695 = true
      },
      // shareImg(type){
      //   let url = this.shareInfo.qrcode_url
      //   if(type==2){
      //     url = this.canvasImg
      //   }
      //   uni.downloadFile({
      //     url: url,
      //     success: (res) => {
      //       uni.showShareImageMenu({
      //         path: res.tempFilePath
      //       })
      //     }
      //   })
      //   this.popupShow1765966671061v = false

      // },
      shareImg(type,isType) {
        if(isType){
          this.$message.info('长按分享')
        }else{
          this.$message.info('长按保存图片')
        }

        this.popupShow1765966671061v = false
        setTimeout(() => {
          let urls = ''
          if (type == 2) {
            urls = this.canvasImg
          } else {
            urls = this.shareInfo.qrcode_url
          }
          uni.previewImage({
            current: urls,
            urls: [urls],
          });
        }, 1000)
      },
      async shareCustomImage() {
        uni.share({
          provider: 'weixin',
          scene: 'WXSceneSession',
          type: 'image',
          imageUrl: this.canvasImg,
          success: () => console.log('分享成功')
        })
      },
      shareHref() {
        uni.share({
          provider: "weixin",
          scene: "WXSceneSession",
          type: 1,
          summary: this.shareInfo.url,
          success: function(res) {
            console.log("success:" + JSON.stringify(res));
          },
          fail: function(err) {
            console.log("fail:" + JSON.stringify(err));
          }
        });
      },

      //生成海报
      async getHaibaoFunc(type) {

        this.popupShow1765966671061 = false;
        this.canvasImg = await this.painterGenerateImages('painter1765967552636', 'painterParam1765967552636');
        console.log(' this.canvasImg', this.canvasImg);
        this.shareImg(2,type)
      },
      //个人中心-获取会员详细信息
      async getbmc78c4772da97Func() {
        //请求方法
        //数据验证


        let datadataInfo = await this.$api.get(global.apiUrls.post5c78c4772da97, {

        });

        if (datadataInfo.data.code != 1) {
          this.$message.info(datadataInfo.data.msg);
          return
        }
        let infodataInfo = datadataInfo.data;
        this.dataInfo = infodataInfo.data

      },

      async getShareInfo() {
        //请求方法
        //数据验证


        let datadataInfo = await this.$api.get(global.apiUrls.post641ee42b715ef, {

        });

        if (datadataInfo.data.code != 1) {
          this.$message.info(datadataInfo.data.msg);
          return
        }
        let infodataInfo = datadataInfo.data;
        this.shareInfo = infodataInfo.data

      },
    }
  };
</script>
<style lang="scss" scoped>
  .page {
    width: 100vw;
    overflow-x: hidden;
    min-height: calc(100vh - var(--benben-window-bottom, 0px));
    background: url(image-path('382.png')) no-repeat;
    background-size: 100% 100vh;

    .share_fd3_0_ijjj {
      border-radius: 24rpx 24rpx 24rpx 24rpx;
      background: #FFFFFF;
      width: 560rpx;
      height: 400rpx;
      padding: 40rpx 70rpx 40rpx 70rpx;

      .share_fd3_0_c0_ijjj {
        color: #212121;
        font-size: 36rpx;
        font-weight: 500;
        margin: 0rpx 0rpx 61rpx 0rpx;
      }

      .share_fd3_0_c1_ijjj {
        border-radius: 44rpx 44rpx 44rpx 44rpx;
        width: 420rpx;
        line-height: 88rpx;
        font-size: 28rpx;
        background: #1B8BFA;
        color: #FFFFFF;
        height: 88rpx;
        margin: 0rpx 0rpx 32rpx 0rpx;
        font-weight: 500;
      }

      .share_fd3_0_c2_ijjj {
        border-radius: 44rpx 44rpx 44rpx 44rpx;
        width: 420rpx;
        line-height: 88rpx;
        font-size: 28rpx;
        background: #18CEC0;
        color: #FFFFFF;
        height: 88rpx;
        font-weight: 500;
      }
    }

    .share_fd3_1_ijjj {
      width: 44rpx;
      height: 44rpx;
      border-radius: 0rpx;
      margin: 64rpx 0rpx 0rpx 0rpx;
    }

    .share_fd2_0_ijjj {
      width: 200%;
      border-radius: 24rpx 24rpx 0rpx 0rpx;
      background: #FFFFFF;
      background-size: 100% auto;
      padding: 0rpx 0rpx 60rpx 0rpx;

      .share_fd2_0_c0_ijjj {
        width: 100%;
        color: #212121;
        font-size: 28rpx;
        font-weight: 500;
        position: relative;
        padding: 40rpx 0rpx 0rpx 0rpx;
        margin: 0rpx 0rpx 60rpx 0rpx;

        .share_fd2_0_c0_c1_ijjj {
          width: 40rpx;
          height: 40rpx;
          border-radius: 0rpx;
          position: absolute;
          top: 40rpx;
          right: 40rpx;
        }
      }

      .share_fd2_0_c1_c0_ijjj {
        width: 64rpx;
        height: 64rpx;
        border-radius: 0rpx;
        margin: 0rpx 0rpx 16rpx 0rpx;
      }

      .share_fd2_0_c1_c1_ijjj {
        color: #212121;
        font-size: 24rpx;
        font-weight: 400;
      }
    }

    .share_flex_1_ijjj {
      padding: 242rpx 32rpx 0rpx 32rpx;

      .share_fd1_0_ijjj {
        width: 686rpx;
        height: 1105rpx;
        border-radius: 24rpx;
        margin: 0rpx 0rpx 80rpx 0rpx;
        background: url(image-path('383.png')) no-repeat;
        background-size: 100% auto;

        .share_fd1_0_c0_ijjj {
          width: 128rpx;
          height: 128rpx;
          border-radius: 78rpx;
          margin: -72rpx 0rpx 0rpx 0rpx;
          border: 4px solid rgba(255, 255, 255, 1);
        }

        .share_fd1_0_c1_ijjj {
          color: #FFFFFF;
          font-size: 28rpx;
          font-weight: 700;
          margin: 24rpx 0rpx 0rpx 0rpx;
        }

        .share_fd1_0_c2_ijjj {
          background: #FFFFFF;
          width: 308rpx;
          height: 308rpx;
          margin: 169rpx 0rpx 0rpx 0rpx;

          .share_fd1_0_c2_c0_ijjj {
            width: 280rpx;
            height: 280rpx;
            border-radius: 0rpx;
          }
        }

        .share_fd1_0_c3_ijjj {
          color: #1975FA;
          font-size: 28rpx;
          font-weight: 700;
          margin: 24rpx 0rpx 70rpx 0rpx;
        }

        .share_fd1_0_c4_ijjj {
          border-radius: 44rpx 44rpx 44rpx 44rpx;
          width: 398rpx;
          line-height: 88rpx;
          font-size: 32rpx;
          background: linear-gradient(90deg, #FFED97 0%, #FFDF79 100%);
          color: #793B0D;
          height: 88rpx;
          border: 1px solid #DDDDDD;
          font-weight: 700;
          margin: 0rpx 0rpx 32rpx 0rpx;
        }

        .share_fd1_0_c5_ijjj {
          border-radius: 44rpx 44rpx 44rpx 44rpx;
          width: 398rpx;
          line-height: 88rpx;
          font-size: 32rpx;
          background: #FFFFFF;
          color: rgba(51, 51, 51, 1);
          height: 88rpx;
          border: 1px solid #DDDDDD;
          font-weight: 700;
          margin: 0rpx 0rpx 32rpx 0rpx;
        }

        .share_fd1_0_c6_ijjj {
          border-radius: 44rpx 44rpx 44rpx 44rpx;
          width: 398rpx;
          line-height: 88rpx;
          font-size: 32rpx;
          background: linear-gradient(90deg, #FFED97 0%, #FFDF79 100%);
          color: #793B0D;
          height: 88rpx;
          border: 1px solid #DDDDDD;
          font-weight: 700;
        }
      }
    }

    .share_flex_0_ijjj {
      width: 750rpx;
      height: 88rpx;
      overflow: hidden;
      z-index: 10;
      top: 0rpx;
      background: transparent;
      background-size: 100% auto !important;

      .share_fd0_0_ijjj {
        padding: 0rpx 32rpx 0rpx 32rpx;

        .share_fd0_0_c1_c0_ijjj {
          font-size: 36rpx;
          font-weight: 700;
          color: #333333;
          line-height: 50rpx;
        }
      }
    }

    .share_fd0_0_c0_ijjj {
      width: 120rpx;

      .share_fd0_0_c0_c0_ijjj {
        font-size: 36rpx;
        color: #333;
      }
    }
  }
</style>
