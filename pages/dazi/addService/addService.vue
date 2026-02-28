<template>
  <page-body>
    <view class="page">
      <!-- #ifndef H5 -->
      <view class="flex benben-position-layout flex flex-wrap align-center addService_flex_0_ijjj"
        :style="{height:(88+StatusBarRpx)+'rpx',paddingTop:StatusBarRpx+'rpx', }">
        <view class='flex flex-wrap align-center justify-between flex-sub addService_fd0_0_ijjj'>
          <view class='flex flex-wrap align-center addService_fd0_0_c0_ijjj' @tap.stop="handleJumpDiy" data-type="back"
            data-url="1">
            <text class='fu-iconfont2  addService_fd0_0_c0_c0_ijjj'>&#xE794;</text>
          </view>
          <view class='flex flex-wrap align-stretch justify-center'>
            <text class='addService_fd0_0_c1_c0_ijjj'>{{$t('添加项目')}}</text>
          </view>
          <view class='flex flex-wrap align-center justify-end addService_fd0_0_c0_ijjj'>
          </view>
        </view>

      </view>
      <view :style="{height: (88+StatusBarRpx)+'rpx'}"></view>
      <!-- #endif -->

      <!---flex布局flex布局开始-->
      <view class="flex flex-direction flex-wrap align-stretch benben-flex-layout addService_flex_1_ijjj">

        <view class='flex flex-wrap align-center justify-between addService_fd1_1_ijjj'>
          <text class='addService_fd1_1_c0_ijjj'>{{$t('项目类型')}}</text>
          <benben-select-diy ref="showSelectPopup1766036540910" class-text='flex align-center' :items.sync="typeList"
            v-model="type_id" default-type="id" default-label="name" :allow-cancel='true' type="radio"
            :disabled='false'>
            <benben-select-item v-for='(item,key0) in typeList' :hand-value='item.id' :key='key0'>
              <template #selected>
                <view class='flex flex align-center addService_fd1_1_c1_c0_ijjj'>
                  <image class='addService_fd1_1_c1_c0_c0_ijjj' mode="aspectFill" :src='STATIC_URL+"326.png"'></image>
                  <text class='addService_fd1_1_c1_c0_c1_ijjj'>{{item.name}}</text>
                </view>
              </template><template #no-selected>
                <view class='flex flex align-center addService_fd1_1_c1_c0_ijjj'>
                  <image class='addService_fd1_1_c1_c0_c0_ijjj' mode="aspectFill" :src='STATIC_URL+"381.png"'></image>
                  <text class='addService_fd1_1_c1_c0_c1_ijjj'>{{item.name}}</text>
                </view>
              </template></benben-select-item></benben-select-diy>
        </view>
        <view class='flex flex-wrap align-center justify-between addService_fd1_1_ijjj'>
          <text class='addService_fd1_1_c0_ijjj'>{{$t('项目名称')}}</text>
          <benben-input class='addService_fd1_2_c1_ijjj' type="text" :placeholder="$t('请输入真实姓名')" confirm-type="done"
            :maxlength="-1" :adjust-position='true' placeholder-style="color:rgba(153, 153, 153, 1);font-size:32rpx"
             v-model="name" />
        </view>
        <view class='flex flex-wrap align-center justify-between addService_fd1_1_ijjj'>
          <text class='addService_fd1_1_c0_ijjj'>{{$t('服务单价')}}</text>
          <view class='flex flex-wrap align-center'>
            <benben-input class='addService_fd1_2_c1_ijjj' type="number" :placeholder="$t('请输入')" confirm-type="done"
              :maxlength="-1" :adjust-position='true' v-model="price"
              placeholder-style="color:rgba(153, 153, 153, 1);font-size:32rpx" />
            <image class='addService_fd1_3_c1_c1_ijjj' mode="aspectFill" :src='STATIC_URL+"345.png"'></image>
            <text class='addService_fd1_3_c1_c2_ijjj'>{{$t('/小时')}}</text>
          </view>
        </view>
        <view class='flex flex-wrap align-center justify-between addService_fd1_1_ijjj'>
          <text class='addService_fd1_1_c0_ijjj'>{{$t('项目图片')}}</text>
          <benben-image-upload :path.sync="avatar" :img-id.sync="avatar" :is-cropping="false" :is-show-clean="true"
            atype="upload" img-from="all" cropping-types="settled" cropping-width="200" cropping-height="200"
            class="upload position-relative">
            <benben-clean-icon v-if="avatar"
              class='fu-iconfont2 position-absolute editInfo_fd1_0_c1_c0_c1_icon_ijjj'
              hand-name="benben-image-upload" hand-method="delImage">&#xE8E7;</benben-clean-icon>
            <image class=" editInfo_fd1_0_c1_c0_c1_image_ijjj" mode="aspectFill"
              :src="avatar ? avatar : STATIC_URL+'171.jpg'"></image>
          </benben-image-upload>
        </view>
        <button class='addService_fd1_0_ijjj' @tap.stop="getkj842846de3c86Func()">{{$t('保存')}}</button>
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
        "dataList": [],
        "choose_id": "",
        "typeList": [{
          "id": "1",
          "name": "线上"
        }, {
          "id": "2",
          "name": "线下"
        }],
        "type_id": "",
        "daren_id": "2",
        avatar: '',
        price: '',
        name: '',
      };
    },
    computed: {

    },
    watch: {},
    onLoad(options) {
      let {
        daren_id
      } = options
      if (daren_id !== undefined) this.daren_id = daren_id
      // this.getud82ade0685c93Func()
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


      //查询服务项目列表
      async getud82ade0685c93Func() {
        //请求方法
        //数据验证


        let datadataList = await this.$api.get(global.apiUrls.post682ade0685c93, {
          freeprojectcategory_id: this.daren_id
        });

        if (datadataList.data.code != 1) {
          this.$message.info(datadataList.data.msg);
          return
        }
        let infodataList = datadataList.data;
        this.dataList = infodataList.data

      },
      //操作关联项目
      async getkj842846de3c86Func() {
        if (!this.type_id) {
          this.$message.info(this.$t('请选择项目类型'));
          return false;
        }
        if (!this.name.trim()) {
          this.$message.info(this.$t('请输入项目名称'));
          return false;
        }
        if (!this.price.trim()) {
          this.$message.info(this.$t('请输入服务单价'));
          return false;
        }
        if (!this.avatar) {
          this.$message.info(this.$t('请上传项目图片'));
          return false;
        }
        //请求方法
        //数据验证


        let data6842846de3c86 = await this.$api.post(global.apiUrls.post6944e3f195cf2, {
          service_type: this.type_id,
          service_name: this.name,
          price: this.price,
          service_thumb: this.avatar,
          expert_id: this.daren_id
        });

        if (data6842846de3c86.data.code != 1) {
          this.$message.info(data6842846de3c86.data.msg);
          return
        }
        let info6842846de3c86 = data6842846de3c86.data;


        this.$urouter.navigateBack(1);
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

    .addService_flex_1_ijjj {
      padding: 40rpx 32rpx 24rpx 32rpx;

      .addService_fd1_0_ijjj {
        border-radius: 44rpx;
        width: 686rpx;
        line-height: 88rpx;
        font-size: 32rpx;
        background: #1B8BFA;
        color: #FFFFFF;
        height: 88rpx;
        font-weight: 500;
        position: fixed;
        left: 32rpx;
        bottom: calc(48rpx + var(--benben-window-bottom, 0px));
      }
    }

    .addService_fd1_1_ijjj {
      padding: 32rpx 0rpx 32rpx 0rpx;
      border-bottom: 1px solid #eee;
    }

    .addService_fd1_1_c0_ijjj {
      color: #333333;
      font-size: 32rpx;
      font-weight: 500;
    }

    .addService_fd1_1_c1_c0_ijjj {
      margin: 0rpx 0rpx 0rpx 31rpx;
    }

    .addService_fd1_1_c1_c0_c0_ijjj {
      width: 36rpx;
      height: 36rpx;
      border-radius: 0rpx;
      margin: 0rpx 24rpx 0rpx 0rpx;
    }

    .addService_fd1_1_c1_c0_c1_ijjj {
      color: #151515;
      font-size: 32rpx;
      font-weight: 500;
    }

    .addService_fd1_2_c1_ijjj {
      height: 50rpx;
      text-align: right;
      font-size: 32rpx;
    }

    .addService_fd1_3_c1_c1_ijjj {
      width: 36rpx;
      height: 36rpx;
      border-radius: 0rpx;
      margin: 0rpx 12rpx 0rpx 20rpx;
    }

    .addService_fd1_3_c1_c2_ijjj {
      color: #110B22;
      font-size: 26rpx;
      font-weight: 400;
    }

    .addService_flex_0_ijjj {
      width: 750rpx;
      height: 88rpx;
      overflow: hidden;
      z-index: 10;
      top: 0rpx;
      background: #fff;
      background-size: 100% auto !important;

      .addService_fd0_0_ijjj {
        padding: 0rpx 32rpx 0rpx 32rpx;

        .addService_fd0_0_c1_c0_ijjj {
          font-size: 36rpx;
          font-weight: 700;
          color: #333333;
          line-height: 50rpx;
        }
      }
    }

    .addService_fd0_0_c0_ijjj {
      width: 120rpx;

      .addService_fd0_0_c0_c0_ijjj {
        font-size: 36rpx;
        color: #333;
      }
    }
  }
  .editInfo_fd1_0_c1_c0_c1_icon_ijjj {
    top: 0rpx;
    right: 0rpx;
    z-index: 1;
    color: #ff5536;
  }

  .editInfo_fd1_1_c0_ijjj {
    margin: 0rpx 0rpx 30rpx 0rpx;
  }
  .editInfo_fd1_0_c1_c0_c1_image_ijjj {
    width: 128rpx;
    height: 128rpx;
    border-radius: 12rpx;
  }
</style>
