<template>
  <page-body :is-tabbar="true" page-path="/pages/tabBar/homepage/homepage">
    <view class="page">
      <view class="flex align-stretch benben-position-layout flex homepage_flex_0_ijjj"
        :style="{height:(88+StatusBarRpx)+'rpx',paddingTop:StatusBarRpx+'rpx', }">
        <view class='flex align-center flex-sub homepage_fd0_0_ijjj'>
          <view class='flex align-center homepage_fd0_0_c0_ijjj' @tap.stop="handleJumpDiy" data-type="navigateTo"
            :data-url="`/pages/homePage/address/address-search`">
            <image class='homepage_fd0_0_c0_c0_ijjj' mode="aspectFit" :src='STATIC_URL+"328.png"'></image>
            <text class='homepage_fd0_0_c0_c1_ijjj'>{{chooseCity?chooseCity:'请选择'}}</text>
          </view>
          <view class='flex align-center justify-end homepage_fd0_0_c1_ijjj'>
            <view class='flex flex-wrap align-center justify-center homepage_fd0_0_c1_c0_ijjj'>
              <image class='homepage_fd0_0_c1_c0_c0_ijjj' mode="aspectFit" :src='STATIC_URL+"329.png"'
                @tap.stop="handleJumpDiy" data-type="switchTab" :data-url="`/pages/tabBar/myNews/myNews`"></image>
              <benben-message-num class='homepage_fd0_0_c1_c0_c1_ijjj' :message-num="message_num" size='20' color='#fff'
                background-color='red' style-type='default'>
              </benben-message-num>
            </view>
          </view>
        </view>

      </view>
      <view :style="{height: (88+StatusBarRpx)+'rpx'}"></view>
      <!---flex布局flex布局开始-->
      <view class="flex flex-direction flex-wrap align-stretch benben-flex-layout homepage_flex_1_ijjj">

        <view class='flex flex-wrap align-center homepage_fd1_0_ijjj'
          @tap.stop="handleJumpDiy" data-type="navigateTo" :data-url="`/pages/homePage/searchQuery/searchQuery`">
          <image class='homepage_fd1_0_c0_ijjj' mode="aspectFit" :src='STATIC_URL+"330.png"'></image>
          <benben-input class='flex-sub homepage_fd1_0_c1_ijjj' type="text" :placeholder="$t('昵称/ID')"
            confirm-type="done" :maxlength="-1" :adjust-position='true' :disabled="true"
            placeholder-style="color:rgba(153, 153, 153, 1);font-size:28rpx" @confirm="getrj82c450403a1eFunc()"
            v-model="keywords" />
        </view>
        <view style="position: relative">
          <swiper ref="benbenSwiperfd1_1" @change="bannerIndexfd1_1 = $event.detail.current"
            class='flex position-relative homepage_fd1_1_ijjj' previous-margin="0rpx" next-margin="0rpx"
            :display-multiple-items="1" :interval="5000" :duration="500" :autoplay='true' :circular='true'>

            <template v-for='(item,key0) in lunboList'>
              <swiper-item class='flex  homepage_fd1_1_c1_ijjj' :key='key0'>
                <image class='homepage_fd1_1_c1_c0_ijjj' mode="aspectFill" :src='item.thumb'></image>
              </swiper-item>
            </template>

          </swiper>
          <view style="position: absolute"
            class="flex dot flex align-center justify-center homepage_swiperDotfd1_1_ijjj">
            <view class='flex flex align-center justify-center homepage_numberfd1_1_c0_ijjj'>
              <text>{{bannerIndexfd1_1+1}}</text>
              <text>/</text>
              <text>{{(lunboList.length)}}</text>
            </view>

          </view>
        </view>
        <view class='flex flex-wrap align-center homepage_fd1_2_ijjj'>
          <text class='homepage_fd1_2_c0_ijjj'>{{$t('推荐搭子')}}</text>
        </view>
        <view class='flex flex-wrap align-center justify-between homepage_fd1_3_ijjj'>
          <view class='flex flex-wrap align-center'>
            <view class='flex flex-wrap align-center homepage_fd1_3_c0_c0_ijjj'>
              <text class='homepage_fd1_3_c0_c0_c0_ijjj'>{{$t('评分')}}</text>
              <image class='homepage_fd1_3_c0_c0_c1_ijjj' mode="aspectFill" :src='STATIC_URL+"331.png"' @tap.stop="changeList(1)" v-if="isMoren==1"></image>
              <image class='homepage_fd1_3_c0_c0_c1_ijjj' mode="aspectFill" :src='STATIC_URL+"356.png"' @tap.stop="changeList(1)" v-if="isMoren==2"></image>
            </view>
            <view class='flex flex-wrap align-center'>
              <text class='homepage_fd1_3_c0_c0_c0_ijjj'>{{$t('距离')}}</text>
              <image class='homepage_fd1_3_c0_c0_c1_ijjj' mode="aspectFill" :src='STATIC_URL+"331.png"' @tap.stop="changeList(2)" v-if="tab==1"></image>
              <image class='homepage_fd1_3_c0_c0_c1_ijjj' mode="aspectFill" :src='STATIC_URL+"356.png"' @tap.stop="changeList(2)" v-if="tab==2"></image>
            </view>
          </view>
          <view class='flex flex-wrap align-center'>
            <view class='flex flex-wrap align-center homepage_fd1_3_c1_c0_ijjj' @tap.stop="pickerDiy1765767768482=true">
              <text class='homepage_fd1_3_c1_c0_c0_ijjj' v-if=" isEmpty(type_name)">{{$t('搭子类型')}}</text><text
                class='homepage_fd1_3_c1_c0_c0_ijjj' v-if=" !isEmpty(type_name)">{{type_name}}</text>
              <image class='homepage_fd1_3_c1_c0_c1_ijjj' mode="aspectFill" :src='STATIC_URL+"332.png"'></image>
            </view>
            <view class='flex flex-wrap align-center homepage_fd1_3_c1_c1_ijjj' @tap.stop="pickerDiy1765767643499=true">
              <text class='homepage_fd1_3_c1_c0_c0_ijjj' v-if=" isEmpty(sex_name)">{{$t('性别')}}</text><text
                class='homepage_fd1_3_c1_c0_c0_ijjj' v-if=" !isEmpty(sex_name)">{{sex_name}}</text>
              <image class='homepage_fd1_3_c1_c0_c1_ijjj' mode="aspectFill" :src='STATIC_URL+"332.png"'></image>
            </view>
          </view>
        </view>

        <view class='flex flex-wrap align-center justify-between'>
          <template v-for='(item,key0) in dataList'>
            <view class='flex flex-wrap align-center homepage_fd1_4_c0_ijjj' :key='key0'
              @tap.stop="handleJumpDiy" data-type="navigateTo" :data-url="`/pages/homePage/userHomepage/userHomepage?aid=`+item.aid"
              :style="{background: 'url('+item.avatar+') no-repeat',backgroundSize: '100% auto'}">
              <view class='flex flex-wrap align-center justify-center homepage_fd1_4_c0_c0_ijjj'
                v-if=" item.is_online=='1'">
                <image class='homepage_fd1_4_c0_c0_c0_ijjj' mode="aspectFill" :src='STATIC_URL+"333.png"'></image>
                <text class='homepage_fd1_4_c0_c0_c1_ijjj'>{{$t('在线')}}</text>
              </view>
              <view class='flex flex-wrap align-center justify-center homepage_fd1_4_c0_c0_ijjj'
                v-if=" item.is_online!='1'">
                <image class='homepage_fd1_4_c0_c0_c0_ijjj' mode="aspectFill" :src='STATIC_URL+"334.png"'></image>
                <text class='homepage_fd1_4_c0_c0_c1_ijjj'>{{$t('忙碌')}}</text>
              </view>
              <view class='flex flex-direction flex-wrap align-stretch homepage_fd1_4_c0_c2_ijjj'>
                <view class='flex flex-wrap align-center'>
                  <image class='homepage_fd1_4_c0_c2_c0_c0_ijjj' mode="aspectFill" :src='STATIC_URL+"335.png"'></image>
                  <text class='homepage_fd1_4_c0_c2_c0_c1_ijjj'>{{item.good_order}}</text>
                  <text class='homepage_fd1_4_c0_c2_c0_c1_ijjj'>｜</text>
                  <text class='homepage_fd1_4_c0_c2_c0_c1_ijjj'>{{item.distance}}</text>
                  <!-- <text class='homepage_fd1_4_c0_c2_c0_c1_ijjj'>k m</text> -->
                </view>
                <view class='flex flex-wrap align-center homepage_fd1_4_c0_c2_c1_ijjj'>
                  <text class='homepage_fd1_4_c0_c2_c1_c0_ijjj'>{{item.nickname}}</text>
                </view>
              </view>
            </view>
          </template>
          <fu-empty :pagingListLoadedAll="pagingListLoadedAll" :pagingListNoListData="pagingListNoListData"
            :listDataLength="listDataLength" :isLoadInit="isLoadInit"></fu-empty>
        </view>
      </view>

      <!---flex布局flex布局结束-->
      <!--搭子类型开始 -->
      <benben-picker class=" homepage_flex_2_ijjj" ref="benbenWritePickerCodepicker2"
        :visible.sync="pickerDiy1765767768482" :options='typeList' :label.sync='type_name' :value.sync='type_id'
        @change="getrj82c450403a1eFunc()" mode='selector' :mask-show='true' :timeout='true' :picker-height='88'
        default-type='id' :default-props='{"label":"name","value":"id"}'>
        <template #picker-header>
          <view class='flex flex-wrap align-center justify-between homepage_picker2_0_ijjj'>
            <text class='homepage_picker2_0_c0_ijjj'
              @tap="$refs.benbenWritePickerCodepicker2.cancel()">{{$t('取消')}}</text>
            <text class='homepage_picker2_0_c1_ijjj'></text>
            <text class='homepage_picker2_0_c2_ijjj'
              @tap="$refs.benbenWritePickerCodepicker2.pickerConfirm()">{{$t('确认')}}</text>
          </view>
        </template>
      </benben-picker>
      <!--搭子类型结束 -->
      <!--性别开始 -->
      <benben-picker class=" homepage_flex_3_ijjj" ref="benbenWritePickerCodepicker3"
        :visible.sync="pickerDiy1765767643499" :options='sexList' :value.sync='sex_id' :label.sync='sex_name'
        @change="getrj82c450403a1eFunc()" mode='selector' :mask-show='true' :timeout='true' :picker-height='88'
        default-type='id' :default-props='{"label":"name","value":"id"}'>
        <template #picker-header>
          <view class='flex flex-wrap align-center justify-between homepage_picker3_0_ijjj'>
            <text class='homepage_picker3_0_c0_ijjj'
              @tap="$refs.benbenWritePickerCodepicker3.cancel()">{{$t('取消')}}</text>
            <text class='homepage_picker3_0_c1_ijjj'></text>
            <text class='homepage_picker3_0_c2_ijjj'
              @tap="$refs.benbenWritePickerCodepicker3.pickerConfirm()">{{$t('确认')}}</text>
          </view>
        </template>
      </benben-picker>
      <!--性别结束 -->


    </view>
  </page-body>
</template>
<script>
  import pagingList from '@/common/mixin/paging_list.js';
  import {
    validate
  } from '@/common/utils/validate.js'

  export default {
    components: {},
    mixins: [pagingList],

    data() {
      return {
        "pickerDiy1765767643499": false,
        "pickerDiy1765767768482": false,
        "bannerIndexfd1_1": 0,
        "minixPagingListsApi": "",
        "pageingListApiMethod": "",
        "allowOnloadGetList": false,
        "typeList": [{
          "id": "0",
          "name": "不限"
        }, {
          "id": "1",
          "name": "线上"
        }, {
          "id": "2",
          "name": "线下"
        }],
        "type_id": "",
        "message_num": "",
        "lunboList": [],
        "sexList": [{
          "id": "0",
          "name": "不限性别"
        }, {
          "id": "1",
          "name": "男"
        }, {
          "id": "2",
          "name": "女"
        }],
        "sex_id": "",
        "sex_name": "",
        "type_name": "",
        "dataList": [],
        "keywords": "",
        chooseCity: '',
        isMoren: 1,
        tab: 1,
        lat: '',
        lng: '',
      };
    },
    computed: {

    },
    watch: {},
    onLoad(options) {
      if (global.appTabBarType) this.toHomeDiy()
      this.autoGetLocation()
      this.getud41e624160dd0Func()
      this.getrj82c450403a1eFunc()
      this.diyPageListen()
    },
    onUnload() {
      this.diyOffPageListen()
    },
    onReady() {

    },
    onShow() {
      this.getht4241ca6cf066Func()
    },
    onHide() {


    },
    onResize() {

    },
    onPullDownRefresh() {
      this.getrj82c450403a1eFunc()
      setTimeout(()=>{
        uni.stopPullDownRefresh()
      },1000)
    },
    onReachBottom(e) {

    },
    onPageScroll(e) {

    },
    methods: {
      autoGetLocation() {
        console.log(22222);
        let that = this
        uni.getLocation({
          type: 'gcj02',
          geocode: true,
          success: (res) => {
            console.log(111111, res);
            that.lat = res.latitude
            that.lng = res.longitude
            uni.request({
              url: `https://restapi.amap.com/v3/geocode/regeo?key=312956b45dbec199ab9635ead604831c&location=${res.longitude},${res.latitude}`,
              success: (addrRes) => {
                that.chooseCity = addrRes.data.regeocode.addressComponent.city
              }
            });
          }
        })

      },
      changeList(type){
        if(type==1){
          this.tab = 1
          this.isMoren = 2
        }else{
          this.tab = 2
          this.isMoren = 1
        }
        this.getrj82c450403a1eFunc()

      },
      //页面监听
      diyPageListen() {
        uni.$on('chooseAddress', (data) => {
          this.chooseCity = data
          this.getrj82c450403a1eFunc()

        })
      },
      //注销页面监听
      diyOffPageListen() {
        uni.$off('chooseAddress');
      },

      //系统消息-获取未读消息角标
      async getht4241ca6cf066Func() {
        //请求方法
        //数据验证


        let datamessage_num = await this.$api.get(global.apiUrls.post64241ca6cf066, {

        });

        if (datamessage_num.data.code != 1) {
          this.$message.info(datamessage_num.data.msg);
          return
        }
        let infomessage_num = datamessage_num.data;
        this.message_num = infomessage_num.data.all

      },
      //运营管理-获取轮播图
      async getud41e624160dd0Func() {
        //请求方法
        //数据验证


        let datalunboList = await this.$api.get(global.apiUrls.post641e624160dd0, {
          type: '1'
        });

        if (datalunboList.data.code != 1) {
          this.$message.info(datalunboList.data.msg);
          return
        }
        let infolunboList = datalunboList.data;
        this.lunboList = infolunboList.data

      },
      //查询达人列表
      getrj82c450403a1eFunc() {
        let sort_field = ''
        if(this.isMoren==2){
          sort_field = 'good_order'
        }else if(this.tab==2){
          sort_field = 'distance'
        }else{
          sort_field = ''
        }
        this.minixPagingListsApi = global.apiUrls.post682c450403a1e;
        this.pageingListApiMethod = 'get';
        this.allowOnloadGetList = false;
        this.pagingListPostDataContent = {
          keywords: this.keywords,
          sex: this.sex_id,
          city: this.chooseCity,
          service_type: this.type_id,
          sort_field: sort_field,
          lat: this.lat,
          lng: this.lng
        }
        this.listData = [];
        this.dataList = this.listData;
        this.pagingListToggle();

      },
      pagingListPostData() {
        return this.pagingListPostDataContent
      }
    }
  };
</script>
<style lang="scss" scoped>
  .page {
    width: 100vw;
    overflow-x: hidden;
    min-height: calc(100vh - var(--benben-window-bottom, 0px));
    background: url(image-path('327.png')) no-repeat #E7EFFC;
    background-size: 100% auto;

    .homepage_picker3_0_ijjj {
      padding: 0rpx 32rpx 0rpx 32rpx;
      line-height: 88rpx;
      border-bottom: 1px solid #eee;

      .homepage_picker3_0_c0_ijjj {
        color: #BFBFBF;
        font-size: 32rpx;
        font-weight: 500;
      }

      .homepage_picker3_0_c1_ijjj {
        color: var(--benbenFontColor0);
      }

      .homepage_picker3_0_c2_ijjj {
        color: var(--benbenFontColor4);
      }
    }

    .homepage_picker2_0_ijjj {
      padding: 0rpx 32rpx 0rpx 32rpx;
      line-height: 88rpx;
      border-bottom: 1px solid #eee;

      .homepage_picker2_0_c0_ijjj {
        color: #BFBFBF;
        font-size: 32rpx;
        font-weight: 500;
      }

      .homepage_picker2_0_c1_ijjj {
        color: var(--benbenFontColor0);
      }

      .homepage_picker2_0_c2_ijjj {
        color: #1B8BFA;
        font-size: 32rpx;
        font-weight: 500;
      }
    }

    .homepage_flex_1_ijjj {
      padding: 0rpx 32rpx 0rpx 32rpx;
      margin: 20rpx 0rpx 0rpx 0rpx;

      .homepage_fd1_0_ijjj {
        background: #E5EDF9;
        width: 686rpx;
        height: 72rpx;
        padding: 0rpx 24rpx 0rpx 24rpx;
        border-radius: 36rpx 36rpx 36rpx 36rpx;
        margin: 0rpx 0rpx 32rpx 0rpx;

        .homepage_fd1_0_c0_ijjj {
          width: 28rpx;
          height: 28rpx;
          border-radius: 0rpx;
          margin: 0rpx 16rpx 0rpx 0rpx;
        }

        .homepage_fd1_0_c1_ijjj {
          height: 50rpx;
          color: rgba(153, 153, 153, 1);
          font-size: 28rpx;
        }
      }

      .homepage_fd1_1_ijjj {
        width: 686rpx;
        height: 272rpx;

        .homepage_fd1_1_c1_ijjj {
          width: 686rpx;
          height: 372rpx;

          .homepage_fd1_1_c1_c0_ijjj {
            width: 686rpx;
            height: 272rpx;
            border-radius: 24rpx;
          }
        }
      }

      .homepage_fd1_2_ijjj {
        margin: 32rpx 0rpx 24rpx 0rpx;

        .homepage_fd1_2_c0_ijjj {
          color: #333333;
          font-size: 36rpx;
          font-weight: 600;
        }
      }

      .homepage_fd1_3_ijjj {
        margin: 0rpx 0rpx 41rpx 0rpx;

        .homepage_fd1_3_c0_c0_ijjj {
          margin: 0rpx 64rpx 0rpx 0rpx;
        }

        .homepage_fd1_3_c1_c0_ijjj {
          border-radius: 24rpx 24rpx 24rpx 24rpx;
          background: #FFFFFF;
          padding: 9rpx 17rpx 9rpx 17rpx;
          margin: 0rpx 23rpx 0rpx 0rpx;
        }

        .homepage_fd1_3_c1_c1_ijjj {
          border-radius: 24rpx 24rpx 24rpx 24rpx;
          background: #FFFFFF;
          padding: 9rpx 17rpx 9rpx 17rpx;
        }
      }

      .homepage_fd1_4_c0_ijjj {
        border-radius: 24rpx 24rpx 24rpx 24rpx;
        width: 330rpx;
        height: 360rpx;
        background: url(image-path('219.png')) no-repeat;
        background-size: 100% 100%;
        position: relative;
        margin: 0rpx 0rpx 22rpx 0rpx;

        .homepage_fd1_4_c0_c2_ijjj {
          width: 100%;
          position: absolute;
          bottom: 0rpx;
          left: 0rpx;
          padding: 31rpx 24rpx 0rpx 24rpx;
          background: url(image-path('355.png')) no-repeat;
          background-size: 100% auto;
          height: 123rpx;

          .homepage_fd1_4_c0_c2_c0_c0_ijjj {
            width: 24rpx;
            height: 24rpx;
            border-radius: 0rpx;
            margin: 0rpx 12rpx 0rpx 0rpx;
          }

          .homepage_fd1_4_c0_c2_c1_ijjj {
            margin: 11rpx 0rpx 0rpx 0rpx;

            .homepage_fd1_4_c0_c2_c1_c0_ijjj {
              color: #FFFFFF;
              font-size: 28rpx;
              font-weight: 500;
            }
          }
        }
      }
    }

    .homepage_numberfd1_1_c0_ijjj {
      position: absolute;
      bottom: 20rpx;
      right: 30rpx;
      width: 80rpx;
      height: 40rpx;
      background: #525050;
      border-radius: 6rpx 6rpx 6rpx 6rpx;
      font-size: 24rpx;
      color: #FFFFFF;
      line-height: 46rpx;
      font-weight: 400;
    }

    .homepage_fd1_3_c0_c0_c0_ijjj {
      color: #333333;
      font-size: 28rpx;
      font-weight: 500;
    }

    .homepage_fd1_3_c0_c0_c1_ijjj {
      width: 20rpx;
      height: 12rpx;
      border-radius: 0rpx;
      margin: 0rpx 0rpx 0rpx 12rpx;
    }

    .homepage_fd1_3_c1_c0_c0_ijjj {
      color: #666666;
      font-size: 24rpx;
      font-weight: 500;
    }

    .homepage_fd1_3_c1_c0_c1_ijjj {
      width: 18rpx;
      height: 10rpx;
      border-radius: 0rpx;
      margin: 0rpx 0rpx 0rpx 12rpx;
    }

    .homepage_fd1_4_c0_c0_ijjj {
      border-radius: 16rpx 16rpx 16rpx 16rpx;
      background: rgba(0, 0, 0, 0.4);
      width: 85rpx;
      height: 32rpx;
      position: absolute;
      top: 16rpx;
      left: 20rpx;
    }

    .homepage_fd1_4_c0_c0_c0_ijjj {
      width: 14rpx;
      height: 14rpx;
      border-radius: 0rpx;
      margin: 0rpx 8rpx 0rpx 0rpx;
    }

    .homepage_fd1_4_c0_c0_c1_ijjj {
      color: #FFFFFF;
      font-size: 22rpx;
      font-weight: 400;
    }

    .homepage_fd1_4_c0_c2_c0_c1_ijjj {
      color: #BFBFBF;
      font-size: 22rpx;
      font-weight: 700;
    }

    .homepage_flex_0_ijjj {
      width: 750rpx;
      height: 88rpx;
      overflow: hidden;
      z-index: 10;
      top: 0rpx;
      background: url(image-path('327.png')) no-repeat;
      background-size: 100% auto !important;

      .homepage_fd0_0_ijjj {
        padding: 0rpx 32rpx 0rpx 32rpx;
        line-height: 88rpx;
        color: #333;
        background: transparent;
        background-size: 100% auto;

        .homepage_fd0_0_c0_ijjj {
          margin: 0rpx 24rpx 0rpx 0rpx;

          .homepage_fd0_0_c0_c0_ijjj {
            width: 31rpx;
            height: 38rpx;
            border-radius: 0rpx 0rpx 0rpx 0rpx;
            margin: 0rpx 14rpx 0rpx 0rpx;
          }

          .homepage_fd0_0_c0_c1_ijjj {
            color: #FFFFFF;
            font-size: 30rpx;
            font-weight: 500;
          }
        }

        .homepage_fd0_0_c1_ijjj {
          margin: 0rpx 0rpx 0rpx auto;

          .homepage_fd0_0_c1_c0_ijjj {
            width: 50rpx;
            height: 50rpx;
            margin: 0rpx 0rpx 0rpx 24rpx;
            position: relative;

            .homepage_fd0_0_c1_c0_c0_ijjj {
              width: 40rpx;
              height: 38rpx;
              border-radius: 0rpx 0rpx 0rpx 0rpx;
            }

            .homepage_fd0_0_c1_c0_c1_ijjj {
              position: absolute;
              top: 0rpx;
              right: 0rpx;
            }
          }
        }
      }
    }
  }

  ::v-deep .homepage_flex_3_ijjj {
    --benben-picker-color: var(--benbenFontColor0);
    --benben-picker-bg: var(--benbenbgColor1);
  }

  ::v-deep .homepage_flex_2_ijjj {
    --benben-picker-color: var(--benbenFontColor0);
    --benben-picker-bg: var(--benbenbgColor1);
  }

  ::v-deep .homepage_swiperDotfd1_1_ijjj {
    position: absolute;
    bottom: 20rpx;
    left: 0rpx;
    right: 0rpx;
  }

  ::v-deep .homepage_swiperDotSelectedfd1_1_ijjj {
    width: 16rpx;
    height: 16rpx;
    border-radius: 100rpx 100rpx 100rpx 100rpx;
    background: #00A7FF;
    border: 1px solid #00A7FF;
    margin: 0rpx 6rpx 0rpx 0rpx;
    font-size: 24rpx;
    color: #fff;
  }

  ::v-deep .homepage_swiperDotUnselectedfd1_1_ijjj {
    width: 16rpx;
    height: 16rpx;
    border-radius: 100rpx 100rpx 100rpx 100rpx;
    background: rgba(0, 0, 0, 0.3);
    border: 1px solid rgba(0, 0, 0, 0.3);
    margin: 0rpx 6rpx 0rpx 0rpx;
    font-size: 24rpx;
    color: #fff;
  }
</style>
