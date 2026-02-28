<template>
  <page-body>
    <view class="page">
      <view class="flex benben-position-layout flex flex-wrap align-center expertiseField_flex_0_ijjj"
        :style="{height:(88+StatusBarRpx)+'rpx',paddingTop:StatusBarRpx+'rpx', }">
        <view class='flex flex-wrap align-center justify-between flex-sub expertiseField_fd0_0_ijjj'>
          <view class='flex flex-wrap align-center expertiseField_fd0_0_c0_ijjj' @tap.stop="handleJumpDiy"
            data-type="back" data-url="1">
            <text class='fu-iconfont2  expertiseField_fd0_0_c0_c0_ijjj'>&#xE794;</text>
          </view>
          <view class='flex flex-wrap align-stretch justify-center'>
            <text class='expertiseField_fd0_0_c1_c0_ijjj'>{{$t('擅长领域')}}</text>
          </view>
          <view class='flex flex-wrap align-center justify-end expertiseField_fd0_0_c0_ijjj'>
          </view>
        </view>

      </view>
      <view :style="{height: (88+StatusBarRpx)+'rpx'}"></view>
      <!---flex布局flex布局开始-->
      <view class="flex flex-direction flex-wrap align-stretch benben-flex-layout expertiseField_flex_1_ijjj">
        <view class='flex flex-direction flex-wrap align-center expertiseField_fd1_0_ijjj'>
          <text class='expertiseField_fd1_0_c0_ijjj'>{{$t('擅长领域')}}</text>
          <text class='expertiseField_fd1_0_c1_ijjj'>{{$t('请选择您的擅长领域')}}</text>
          <view class='flex flex-wrap align-center expertiseField_fd1_0_c2_ijjj'>
            <benben-select-diy ref="showSelectPopup1766039583479" class-text='flex align-center flex-wrap' :items.sync="dataList"
              v-model="type_id" :label.sync="type_name" default-type="aid" default-label="tag_name" :allow-cancel='true' type="checkbox"
              :disabled='false' :max-select="-1">
              <benben-select-item v-for='(item,key0) in dataList' :hand-value='item.aid' :key='key0'>
                <template #selected>
                  <view class='flex flex-direction align-center flex expertiseField_fd1_0_c2_c0_c0_ijjj'>
                    <view class='flex flex-wrap align-center expertiseField_fd1_0_c2_c0_c0_c0_ijjj'>
                      <image class='expertiseField_fd1_0_c2_c0_c0_c0_c0_ijjj' mode="aspectFill" :src='item.logo'></image>
                      <image class='expertiseField_fd1_0_c2_c0_c0_c0_c1_ijjj' mode="aspectFill"
                        :src='STATIC_URL+"326.png"'></image>
                    </view>
                    <text class='expertiseField_fd1_0_c2_c0_c0_c1_ijjj'>{{item.tag_name}}</text>
                  </view>
                </template><template #no-selected>
                  <view class='flex flex-direction align-center flex expertiseField_fd1_0_c2_c0_c0_ijjj'>
                    <view class='flex flex-wrap align-center expertiseField_fd1_0_c2_c0_c0_c0_ijjj'>
                      <image class='expertiseField_fd1_0_c2_c0_c0_c0_c0_ijjj' mode="aspectFill" :src='item.logo'></image>
                      <image class='expertiseField_fd1_0_c2_c0_c0_c0_c1_ijjj' mode="aspectFill"
                        :src='STATIC_URL+"381.png"'></image>
                    </view>
                    <text class='expertiseField_fd1_0_c2_c0_c0_c1_ijjj'>{{item.tag_name}}</text>
                  </view>
                </template></benben-select-item></benben-select-diy>
          </view>
        </view>
        <button class='expertiseField_fd1_1_ijjj' @tap.stop="getChoose">{{$t('确定')}}</button>
      </view>

      <!---flex布局flex布局结束-->


    </view>
  </page-body>
</template>
<script>
  export default {
    components: {},


    data() {
      return {
        "dataList": [{
          "id": "1",
          "name": "类型1",
          "img": "https://zhongtai.zhongbenruanjian.com/imgNew/8999/1946407?1766039383737"
        }, {
          "id": "2",
          "name": "类型2",
          "img": "https://zhongtai.zhongbenruanjian.com/imgNew/8999/1946407?1766039383737"
        }],
        "type_id": "",
        type_name: '',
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
      let {
        tip_id,
      } = options
      if (tip_id !== undefined) this.type_id = tip_id
      if(this.type_id){
        this.length = this.type_id.split(',').length
      }
      this.getList()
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
      getChoose(){
        let arr = {}
        arr.id = this.type_id
        arr.name = this.type_name
        console.log('this.type_name',this.type_name);
        uni.$emit('reFreshInfo',arr)
        uni.navigateBack()
      },
      async getList(){
        //请求方法
        //数据验证


        let datadataInfo = await this.$api.get(global.apiUrls.post682be4d582106);

        if (datadataInfo.data.code != 1) {
          this.$message.info(datadataInfo.data.msg);
          return
        }
        let infodataInfo = datadataInfo.data;
        this.dataList = infodataInfo.data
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

    .expertiseField_flex_1_ijjj {
      padding: 0rpx 0rpx 0rpx 0rpx;

      .expertiseField_fd1_0_ijjj {
        padding: 88rpx 0rpx 0rpx 0rpx;

        .expertiseField_fd1_0_c0_ijjj {
          color: #333333;
          font-size: 48rpx;
          font-weight: 700;
        }

        .expertiseField_fd1_0_c1_ijjj {
          color: #999999;
          font-size: 32rpx;
          font-weight: 700;
          margin: 16rpx 0rpx 0rpx 0rpx;
        }

        .expertiseField_fd1_0_c2_ijjj {
          width: 100%;
          margin: 100rpx 0rpx 0rpx 0rpx;
          padding: 0rpx 23rpx 0rpx 23rpx;
        }
      }

      .expertiseField_fd1_1_ijjj {
        border-radius: 44rpx 44rpx 44rpx 44rpx;
        width: 638rpx;
        line-height: 88rpx;
        font-size: 32rpx;
        background: #1B8BFA;
        color: #F8F8F8;
        height: 88rpx;
        font-weight: 500;
        position: fixed;
        left: 56rpx;
        bottom: calc(80rpx + var(--benben-window-bottom, 0px));
      }
    }

    .expertiseField_fd1_0_c2_c0_c0_ijjj {
      margin: 0rpx 53rpx 64rpx 53rpx;
    }

    .expertiseField_fd1_0_c2_c0_c0_c0_ijjj {
      position: relative;
      margin: 0rpx 0rpx 24rpx 0rpx;
    }

    .expertiseField_fd1_0_c2_c0_c0_c0_c0_ijjj {
      width: 128rpx;
      height: 128rpx;
      border-radius: 0rpx;
    }

    .expertiseField_fd1_0_c2_c0_c0_c0_c1_ijjj {
      width: 36rpx;
      height: 36rpx;
      border-radius: 0rpx;
      position: absolute;
      right: 0rpx;
      bottom: 0rpx;
    }

    .expertiseField_fd1_0_c2_c0_c0_c1_ijjj {
      color: #333333;
      font-size: 28rpx;
      font-weight: 500;
    }

    .expertiseField_flex_0_ijjj {
      width: 750rpx;
      height: 88rpx;
      overflow: hidden;
      z-index: 10;
      top: 0rpx;
      background: #fff;
      background-size: 100% auto !important;

      .expertiseField_fd0_0_ijjj {
        padding: 0rpx 32rpx 0rpx 32rpx;

        .expertiseField_fd0_0_c1_c0_ijjj {
          font-size: 36rpx;
          font-weight: 700;
          color: #333333;
          line-height: 50rpx;
        }
      }
    }

    .expertiseField_fd0_0_c0_ijjj {
      width: 120rpx;

      .expertiseField_fd0_0_c0_c0_ijjj {
        font-size: 36rpx;
        color: #333;
      }
    }
  }
</style>
