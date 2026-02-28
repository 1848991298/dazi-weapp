<template>
  <page-body>
    <view class="page">
      <!-- #ifndef H5 -->
      <view class="flex flex-wrap align-center justify-between benben-position-layout flex reportUser_flex_0_ijjj"
        :style="{height:(88+StatusBarRpx)+'rpx',paddingTop:StatusBarRpx+'rpx', }">
        <view class='flex flex-wrap align-center reportUser_fd0_0_ijjj'>
          <image class='reportUser_fd0_0_c0_ijjj' mode="aspectFit" :src='STATIC_URL+"39.png"'
            @tap.stop="handleJumpDiy" data-type="back"
              data-url="1"></image>
        </view>
        <text class='reportUser_fd0_1_ijjj'>{{$t('举报')}}</text>
        <view class='flex flex-wrap align-center reportUser_fd0_0_ijjj'>
        </view>

      </view>
      <view :style="{height: (88+StatusBarRpx)+'rpx'}"></view>
      <!-- #endif -->

      <!---flex布局flex布局开始-->
      <view class="flex flex-direction align-stretch benben-flex-layout">
        <view class='flex align-center reportUser_fd1_0_ijjj'>
          <image class='reportUser_fd1_0_c0_ijjj' mode="aspectFill" :src='STATIC_URL+"354.png"'></image>
          <text class='reportUser_fd1_0_c1_ijjj'>{{$t('举报信息均会经过审核人员的核查处理，恶意举报不会生效，请大家善意利用举报功能！请勿重复举报哦～')}}</text>
        </view>
        <view class='flex flex-direction flex-wrap align-stretch reportUser_fd1_1_ijjj'>
          <text class='reportUser_fd1_1_c0_ijjj'>{{$t('请选择举报原因')}}</text>
          <benben-select-diy ref="showSelectPopup1744787181447"
            class-text='flex-wrap align-center flex reportUser_fd1_1_c1_ijjj' :items.sync="typeList"
            v-model="type_id" :label.sync="type_title" default-type="aid" default-label="title" :allow-cancel='true'
            type="radio" :disabled='false'>
            <benben-select-item v-for='(item,key0) in typeList' :hand-value='item.aid' :key='key0'>
              <template #selected>
                <view class='flex flex-wrap align-center justify-around flex' style="margin-right: 24rpx;">
                  <text class='reportUser_fd1_1_c1_c0_c0_ijjj'>{{item.title}}</text>
                </view>
              </template><template #no-selected>
                <view class='flex flex-wrap align-center justify-around flex' style="margin-right: 24rpx;">
                  <text class='reportUser_fd1_1_c1_c1_c0_ijjj'>{{item.title}}</text>
                </view>
              </template></benben-select-item></benben-select-diy>
          <text class='reportUser_fd1_1_c0_ijjj'>{{$t('为帮助审核人员尽快处理，可补充详细的举报说明')}}</text>
          <view class='flex flex-wrap reportUser_fd1_1_c3_ijjj'>
            <benben-textarea class='flex reportUser_input_fd1_1_c3_ijjj' :placeholder="$t('填写详细说明')"
              :adjust-position='true' :maxlength="200" placeholder-style="color:#999;font-size:28rpx" v-model="body" />

          </view>
          <view class='flex flex-wrap align-center'>
            <text class='reportUser_fd1_1_c0_ijjj'>{{$t('相关截图视频')}}</text>
            <text class='reportUser_fd1_1_c4_c1_ijjj'>{{$t('（最多4张图片，1个视频）')}}</text>
          </view>
          <view class='flex align-stretch reportUser_fd1_1_c5_ijjj'>

            <benben-video-upload ref="upload1744788484922" :src.sync="video" :video-id.sync="video">
              <template v-slot="{src, poster}">
                <view class='flex position-relative reportUser_fd1_1_c5_c0_ijjj'>
                  <image class='reportUser_fd1_1_c5_c0_c0_ijjj' mode="aspectFill" v-if="video"
                    :src="video+'?x-oss-process=video/snapshot,t_0,f_jpg'"></image>
                  <image class='reportUser_fd1_1_c5_c0_c0_ijjj' mode="aspectFit" v-if="!video"
                    :src='STATIC_URL+"289.png"'></image>

                </view>
              </template></benben-video-upload>

            <benben-images-upload ref="benbenImagesUploadfd1_1_c5_c1" :img-list.sync="imgArr" :img-ids.sync="imgId"
              :is-show-tips='true' :maxlength="4">
              <view class="flex flex-wrap align-start flex">

                <view v-for="(image, index) in imgArr" :key="index"
                  class='flex position-relative reportUser_fd1_1_c5_c10_ijjj'>
                  <benben-clean-icon class='fu-iconfont2 position-absolute reportUser_fd1_1_c5_c100_ijjj'
                    hand-name="benben-images-upload" hand-method="delImage"
                    :hand-index="index">&#xE8E7;</benben-clean-icon><benben-image-item
                    class='reportUser_fd1_1_c5_c101_ijjj' mode="aspectFill" hand-name="benben-images-upload"
                    hand-method="previewImage" :hand-index="index" :src='image'></benben-image-item>
                </view>


                <benben-image-item v-if="imgArr.length<4" class='reportUser_fd1_1_c5_c11_ijjj' mode="aspectFit"
                  hand-name="benben-images-upload" hand-method="manyChooseImage"
                  :src='STATIC_URL+"290.png"'></benben-image-item>
                <text class='image_upload_tips reportUser_fd1_1_c5_c12_ijjj'>{{$t('最多上传')}}4 {{$t('张图片，1个视频')}}</text>
              </view>
            </benben-images-upload>
          </view>
        </view>
      </view>
      <view class="" style="width: 100%;height: 200rpx;"></view>
      <!---flex布局flex布局结束-->
      <view class="flex flex-direction align-center justify-center benben-position-layout flex reportUser_flex_2_ijjj">
        <button class='reportUser_fd2_0_ijjj' @tap="getxj444e1a11c124Func()">{{$t('确认提交')}}</button>

      </view>
      <benben-popup v-model="popupShow1744789519254" :mask="true" :mask-close-able="true" mode='center' :z-index='999'>
        <!---举报提交成功-弹窗flex布局开始-->
        <view class="flex flex-direction align-center justify-between benben-flex-layout reportUser_flex_3_ijjj">
          <text class='reportUser_fd3_0_ijjj'>{{$t('提交成功')}}</text>
          <image class='reportUser_fd3_1_ijjj' mode="aspectFit" :src='STATIC_URL+"20.png"'></image>
          <text class='reportUser_fd3_2_ijjj'>{{$t('平台已收到您的举报信息，感谢参与')}}</text>
          <button class='reportUser_fd3_3_ijjj' @tap.stop="handleJumpDiy" data-type="back"
            data-url="1">{{$t('知道了')}}</button>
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
        "popupShow1744789519254": false,
        "reportReasonList": [{
          "name": "态度恶劣",
          "value": "1",
          "image": ""
        }, {
          "name": "色情",
          "value": "2",
          "image": ""
        }, {
          "name": "私下交易",
          "value": "3",
          "image": ""
        }, {
          "name": "政治敏感",
          "value": "4",
          "image": ""
        }, {
          "name": "虚假中奖",
          "value": "5",
          "image": ""
        }, {
          "name": "其他",
          "value": "6",
          "image": ""
        }],
        "myReason": "",
        "imgArr": [],
        "imgId": "",
        "typeList": [],
        "type_id": "",
        "type_title": "",
        "body": "",
        "video": "",
        "type": "1",
        "aid": ""
      };
    },
    computed: {

    },
    watch: {},
    onLoad(options) {
      let {
        type,
        aid
      } = options
      if (type !== undefined) this.type = type
      if (aid !== undefined) this.aid = aid
      this.getru444de229913bFunc()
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


      //种草-获取举报类型(2023-0423)
      async getru444de229913bFunc() {
        //请求方法
        //数据验证


        let datatypeList = await this.$api.post(global.apiUrls.post6444de229913b, {
          tipoff_type: this.type
        });

        if (datatypeList.data.code != 1) {
          this.$message.info(datatypeList.data.msg);
          return
        }
        let infotypeList = datatypeList.data;
        this.typeList = infotypeList.data

      },
      //种草-提交举报(2023-0423)
      async getxj444e1a11c124Func() {
        if (!validate(this.type_title, 'require')) {
          this.$message.info(this.$t('请选择举报原因'));
          return false;
        }
        if (!validate(this.body, 'require')) {
          this.$message.info(this.$t('请输入举报内容'));
          return false;
        }
        //请求方法
        //数据验证


        let data6444e1a11c124 = await this.$api.post(global.apiUrls.post6444e1a11c124, {
          tipoff_id: this.aid,
          type_title: this.type_title,
          body: this.body,
          thumb: this.imgId,
          tipoff_type: this.type,
          video: this.video
        });

        if (data6444e1a11c124.data.code != 1) {
          this.$message.info(data6444e1a11c124.data.msg);
          return
        }
        let info6444e1a11c124 = data6444e1a11c124.data;


        this.popupShow1744789519254 = true;
      }
    }
  };
</script>
<style lang="scss" scoped>
  .page {
    width: 100vw;
    overflow-x: hidden;
    min-height: calc(100vh - var(--benben-window-bottom, 0px));
    background: var(--benbenbgColor0);
    background-size: 100% auto;

    .reportUser_flex_3_ijjj {
      width: 560rpx;
      height: 584rpx;
      border-radius: 24rpx 24rpx 24rpx 24rpx;
      background: #FFFFFF;
      padding: 72rpx 0rpx 48rpx 0rpx;

      .reportUser_fd3_0_ijjj {
        color: #212121;
        font-size: 36rpx;
        font-weight: 600;
        line-height: 50rpx;
        text-align: left;
        font-style: normal;
      }

      .reportUser_fd3_1_ijjj {
        width: 208rpx;
        height: 150rpx;
        border-radius: 0rpx;
      }

      .reportUser_fd3_2_ijjj {
        color: #212121;
        font-size: 28rpx;
        font-weight: 500;
        line-height: 40rpx;
        text-align: left;
        font-style: normal;
      }

      .reportUser_fd3_3_ijjj {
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

    .reportUser_flex_2_ijjj {
      width: 750rpx;
      overflow: hidden;
      z-index: 10;
      bottom: calc(0rpx + var(--benben-window-bottom, 0px));

      .reportUser_fd2_0_ijjj {
        border-radius: 49rpx 49rpx 49rpx 49rpx;
        font-size: 32rpx;
        background: #1B8BFA;
        color: #fff;
        width: 686rpx;
        height: 88rpx;
        line-height: 88rpx;
        margin: 32rpx;
      }
    }

    .reportUser_fd1_0_ijjj {
      padding: 32rpx;

      .reportUser_fd1_0_c0_ijjj {
        width: 40rpx;
        height: 40rpx;
        border-radius: 0rpx;
        margin: 0rpx 24rpx 0rpx 0rpx;
      }

      .reportUser_fd1_0_c1_ijjj {
        color: #FF0000;
        font-size: 24rpx;
        font-weight: 500;
        line-height: 34rpx;
        font-style: normal;
        width: 600rpx;
      }
    }

    .reportUser_fd1_1_ijjj {
      background: var(--benbenbgColor1);
      background-size: 100% auto;
      padding: 32rpx;

      .reportUser_fd1_1_c1_c0_c0_ijjj {
        border-radius: 12rpx 12rpx 12rpx 12rpx;
        background: rgba(28, 154, 251, 0.12);
        width: 206rpx;
        padding: 12rpx 0rpx 12rpx 0rpx;
        text-align: center;
        margin: 0rpx 0rpx 32rpx 0rpx;
        color: rgba(28, 154, 251, 1);
        border: 1px solid rgba(28, 154, 251, 1);
      }

      .reportUser_fd1_1_c1_c1_c0_ijjj {
        border-radius: 12rpx;
        background: #FAFAFA;
        width: 206rpx;
        padding: 12rpx 0rpx 12rpx 0rpx;
        text-align: center;
        margin: 0rpx 0rpx 32rpx 0rpx;
        color: var(--benbenFontColor1);
        border: 1px solid rgba(250, 250, 250, 1);
      }

      .reportUser_fd1_1_c3_ijjj {
        width: 100%;
        border-radius: 24rpx 24rpx 24rpx 24rpx;
        background: #FAFAFA;
        padding: 32rpx;
        height: 186rpx;
        position: relative;
        margin: 32rpx 0rpx 32rpx 0rpx;

        .reportUser_input_fd1_1_c3_ijjj {
          width: 100%;
          height: 140rpx;
          font-size: 28rpx;
          font-weight: 400;
          color: #333;
          white-space: pre-wrap;
        }
      }

      .reportUser_fd1_1_c4_c1_ijjj {
        color: #A1A1A1;
        font-size: 24rpx;
        font-weight: 400;
      }

      .reportUser_fd1_1_c5_ijjj {
        margin: 32rpx 0rpx 0rpx 0rpx;
        position: relative;
        padding: 0rpx 0rpx 32rpx 0rpx;

        .reportUser_fd1_1_c5_c0_ijjj {
          margin: 0rpx 24rpx 0rpx 0rpx;

          .reportUser_fd1_1_c5_c0_c0_ijjj {
            width: 164rpx;
            height: 164rpx;
          }
        }

        .reportUser_fd1_1_c5_c10_ijjj {
          margin: 0rpx 24rpx 24rpx 0rpx;

          .reportUser_fd1_1_c5_c100_ijjj {
            top: 0rpx;
            right: 0rpx;
            z-index: 10;
            color: #ff5536;
          }

          .reportUser_fd1_1_c5_c101_ijjj {
            width: 200rpx;
            height: 200rpx;
          }
        }

        .reportUser_fd1_1_c5_c11_ijjj {
          width: 164rpx;
          height: 164rpx;
          margin: 0rpx 24rpx 24rpx 0rpx;
        }

        .reportUser_fd1_1_c5_c12_ijjj {
          width: 100%;
          font-size: 32rpx;
          color: #d5d5d5;
          position: absolute;
          left: 0rpx;
          bottom: 6rpx;
        }
      }
    }

    .reportUser_fd1_1_c0_ijjj {
      color: #1A1A1A;
      font-size: 28rpx;
      font-weight: 500;
      line-height: 40rpx;
      text-align: left;
      font-style: normal;
    }

    .reportUser_flex_0_ijjj {
      width: 750rpx;
      height: 88rpx;
      overflow: hidden;
      z-index: 10;
      top: 0rpx;
      background: #fff;
      background-size: 100% auto !important;

      .reportUser_fd0_1_ijjj {
        color: #333333;
        font-size: 36rpx;
        font-weight: 500;
        line-height: 50rpx;
      }
    }

    .reportUser_fd0_0_ijjj {
      width: 100rpx;
      height: 88rpx;

      .reportUser_fd0_0_c0_ijjj {
        width: 20rpx;
        height: 36rpx;
        border-radius: 0rpx 0rpx 0rpx 0rpx;
        margin: 0rpx 0rpx 0rpx 32rpx;
      }
    }
  }

  ::v-deep .reportUser_fd1_1_c1_ijjj {
    padding: 32rpx 0rpx 0rpx 0rpx;
    width: 686rpx;
  }
</style>
