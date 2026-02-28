<template>
  <view class="page" :style="themeColor">
    <!-- #ifndef H5 -->
    <view class="flex benben-position-layout flex flex-wrap align-center searchResult_flex_0"
      :style="{height:(88+StatusBarRpx)+'rpx',paddingTop:StatusBarRpx+'rpx'}">
      <view class='flex flex-wrap align-center justify-between flex-sub searchResult_fd0_0'>
        <view class='flex flex-wrap align-center justify-center searchResult_fd0_0_c0' @tap.stop="handleJumpDiy"
          data-type="back" data-url="1">
          <text class='fu-iconfont2  searchResult_fd0_0_c0_c0'>&#xE794;</text>
        </view>
        <view class='flex flex-wrap align-stretch justify-center'>
          <text class='searchResult_fd0_0_c1_c0'>选择位置</text>
        </view>
        <view class='flex flex-wrap align-center searchResult_fd0_0_c0'>
        </view>
      </view>
    </view>
    <view :style="{height: (88+StatusBarRpx)+'rpx'}"></view>
    <!-- #endif -->

    <view class="title_dingwei">
      当前定位
    </view>
    <view class="flex justify-between address_title">
      <view class="positions_address flex align-center">
        <image :src='STATIC_URL+"358.png"' mode=""></image>
        <text @tap="confrim2">{{newAddress||'获取失败'}}</text>
      </view>
      <view class="flex align-center" @tap.stop="getMyLocation">
        <image :src='STATIC_URL+"411.png"' mode=""></image>
        <text class="again">重新定位</text>
      </view>
    </view>
    <qiao-address :letter="'#'" @confirm="confrim"></qiao-address>
    <!-- <view class="flex flex-direction bottom">
      <view class="city_name" v-for="(item,index) in cityList" @tap="confrim(item.city)">{{item.city}}</view>
    </view> -->
  </view>
</template>

<script>
  // 高德地图sdk
  import amapFile from '@/libs/amap-wx.js';
  export default {
    components: {},
    data() {
      return {
        myAmapFun: null,
        newAddress: "",
        cityList: [],
      };
    },
    computed: {
      themeColor() {
        return this.$store.getters.themeColor
      },
    },
    watch: {},
    onLoad(options) {
      console.log("获取定位", 999999999999999999)
      this.myAmapFun = new amapFile.AMapWX({
        key: '868a45cf08d82034fc2f26e25c56b3b2'
      });
      this.autoGetLocation()
      this.getCityList()
    },
    methods: {

      //查询城市列表
      async getCityList() {
        //请求方法
        //数据验证

        let datatypeList = await this.$api.get(global.apiUrls.post667a2a65e581e, {

        });

        if (datatypeList.data.code != 1) {
          this.$message.info(datatypeList.data.msg);
          return
        }
        let infotypeList = datatypeList.data;
        this.cityList = infotypeList.data
      },
      confrim2(e) {

        uni.$emit("chooseAddress", this.newAddress) //=>{"code": "310100","name": "上海市"}
        uni.navigateBack()
      },
      confrim(e) {
        console.log('eeee',e);
        uni.$emit("chooseAddress", e.name) //=>{"code": "310100","name": "上海市"}
        uni.navigateBack()
      },
      //定位
      getMyLocation() {
        // console.log(1111111111, plus.os.name)
        // #ifndef H5
        if (plus.os.name == "Android") {
          this.autoGetLocation()
        } else {
          this.autoGetLocationIos()
        }
        // #endif

      },
      //自动定位
      async autoGetLocation() {
        // console.log(111111);
        // let result = await this.$store.dispatch("requestPermissions",
        //   'ACCESS_FINE_LOCATION')
        // if (result !== 1) return
        let that = this
        uni.getLocation({
          type: 'gcj02',
          geocode: true,
          success: (res) => {
            console.log(111111, res);
            uni.request({
              url: `https://restapi.amap.com/v3/geocode/regeo?key=868a45cf08d82034fc2f26e25c56b3b2&location=${res.longitude},${res.latitude}`,
              success: (addrRes) => {
                that.newAddress = addrRes.data.regeocode.addressComponent.city
              }
            });
          }
        })
      },
      //自动定位
      autoGetLocationIos() {
        uni.getLocation({
          type: 'gcj02',
          geocode: true,
          success: (adr) => {
            console.log(111111, adr);
            this.newAddress = adr.address.city
          }
        })
      },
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

    }
  };
</script>

<style lang="scss" scoped>
  .page {
    width: 100vw;
    overflow-x: hidden;
    min-height: calc(100vh - var(--window-bottom));
    background: #fff;
    background-size: 100% auto !important;
  }

  .searchResult_flex_0 {
    background: #fff;
    width: 750rpx;
    height: 88rpx;
    overflow: hidden;
    z-index: 10;
    top: 0rpx;
    background-size: 100% auto !important;
    padding: 0 24rpx;
  }

  .searchResult_fd0_0_c1_c0 {
    font-size: 36rpx;
    font-weight: 500;
    color: #333333;
  }

  .searchResult_fd0_0_c0_c0 {
    font-size: 36rpx;
    color: #333;
  }

  .searchResult_fd0_0_c0 {
    width: 50rpx;
    height: 50rpx;
  }

  .address_title {
    padding: 32rpx;

    // text {
    //   color: #8D865F;
    // }

    image {
      width: 32rpx;
      height: 32rpx;
      margin-right: 12rpx;
    }
  }
  .title_dingwei{
    padding: 32rpx 32rpx 0;
    font-family: PingFang SC, PingFang SC;
    font-weight: 500;
    font-size: 28rpx;
    color: #333333;
  }
  .positions_address{
    background: #F6F7F9;
    padding: 14rpx 32rpx ;
    border-radius: 8rpx;
    font-family: PingFang SC, PingFang SC;
    font-weight: 400;
    font-size: 28rpx;
    color: #333333;
  }
  .again{
    font-family: PingFang SC, PingFang SC;
    font-weight: 500;
    font-size: 28rpx;
    color: #1B8BFA;
  }
  .bottom{
    padding: 0 32rpx;
    .city_name{
      padding: 24rpx 0;
      border-bottom: 1rpx solid #EEEEEE;
    }
  }
</style>
