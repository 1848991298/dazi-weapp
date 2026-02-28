<template>
  <page-body>
    <view class="page">
      <!-- #ifndef H5 -->
      <view class="flex align-stretch benben-position-layout flex agreements_flex_0_ijjj"
        :style="{height:(88+StatusBarRpx)+'rpx',paddingTop:StatusBarRpx+'rpx', }">
        <view class='flex align-center justify-between flex-sub agreements_fd0_0_ijjj'>
          <view class='flex align-center agreements_fd0_0_c0_ijjj' @tap.stop="handleJumpDiy" data-type="back"
            data-url="1">
            <text class='fu-iconfont2  agreements_fd0_0_c0_c0_ijjj'>&#xE794;</text>
          </view>
          <view class='flex align-center'>
            <text class='agreements_fd0_0_c1_c0_ijjj'>证照信息</text>
          </view>
          <view class='flex align-center agreements_fd0_0_c0_ijjj'>
          </view>
        </view>

      </view>
      <view :style="{height: (88+StatusBarRpx)+'rpx'}"></view>
      <!-- #endif -->

      <!---flex布局flex布局开始-->
      <view class="flex benben-flex-layout flex-wrap align-center agreements_flex_1_ijjj">
        <jyf-parser class='agreements_fd1_0_ijjj' :html="dataMessage.license | richTextFormat">
        </jyf-parser>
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
        /** introduce【简介】
         *   content【内容】
         *   thumb_img【内容图片】
         *   name【页面标题】 **/
        "dataMessage": {
          "aid": "",
          "name": "",
          "thumb_img": "",
          "content": "",
          "introduce": ""
        },
        "type": "1"
      };
    },
    computed: {

    },
    watch: {},
    onLoad(options) {
      let {
        type
      } = options
      if (type !== undefined) this.type = type
      this.queryEssayFunc()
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


      //系统文章--获取系统单页内容
      async queryEssayFunc() {
        //请求方法
        //数据验证


        let datadataMessage = await this.$api.get(global.apiUrls.post64cdb895b79ba, {
          // column_id: this.type
        });

        if (datadataMessage.data.code != 1) {
          this.$message.info(datadataMessage.data.msg);
          return
        }
        let infodataMessage = datadataMessage.data;
        this.dataMessage = infodataMessage.data

      }
    }
  };
</script>
<style lang="scss" scoped>
  .page {
    width: 100vw;
    overflow-x: hidden;
    min-height: calc(100vh - var(--benben-window-bottom, 0px));
    background: var(--benbenbgColor1);
    background-size: 100% auto;

    .agreements_flex_1_ijjj {
      padding: 24rpx 32rpx 0rpx 32rpx;
    }

    .agreements_flex_0_ijjj {
      width: 750rpx;
      height: 88rpx;
      overflow: hidden;
      z-index: 10;
      top: 0rpx;
      background: #fff;
      background-size: 100% auto !important;
      border-bottom: 1px solid #eee;

      .agreements_fd0_0_ijjj {
        padding: 0rpx 32rpx 0rpx 32rpx;
        line-height: 88rpx;

        .agreements_fd0_0_c1_c0_ijjj {
          font-size: 36rpx;
          font-weight: 500;
          color: var(--benbenFontColor0);
        }
      }
    }

    .agreements_fd0_0_c0_ijjj {
      width: 180rpx;

      .agreements_fd0_0_c0_c0_ijjj {
        font-size: 32rpx;
        font-weight: 500;
        color: #333;
      }
    }
  }

  ::v-deep .agreements_fd1_0_ijjj {
    width: 100%;
  }
</style>
