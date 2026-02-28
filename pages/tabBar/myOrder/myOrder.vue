<template>
  <page-body :is-tabbar="true" page-path="/pages/tabBar/myOrder/myOrder">
    <view class="page">
      <!-- #ifndef H5 -->
      <view class="flex benben-position-layout flex flex-wrap align-center myOrder_flex_0_ijjj"
        :style="{height:(88+StatusBarRpx)+'rpx',paddingTop:StatusBarRpx+'rpx', }">
        <view class='flex flex-wrap align-center justify-between flex-sub myOrder_fd0_0_ijjj'>
          <view class='flex flex-wrap align-center myOrder_fd0_0_c0_ijjj'>
            <!-- <text class='fu-iconfont2  myOrder_fd0_0_c0_c0_ijjj'>&#xE794;</text> -->
          </view>
          <view class='flex flex-wrap align-stretch justify-center'>
            <text class='myOrder_fd0_0_c1_c0_ijjj'>{{$t('订单')}}</text>
          </view>
          <view class='flex flex-wrap align-center justify-end myOrder_fd0_0_c0_ijjj'>
          </view>
        </view>

      </view>
      <view :style="{height: (88+StatusBarRpx)+'rpx'}"></view>
      <!-- #endif -->

      <!---flex布局flex布局开始-->
      <view class="flex flex-direction flex-wrap align-stretch benben-flex-layout">
        <view class='flex flex-direction flex-wrap align-stretch'>
          <view>
            <benben-flex-tabs class-text='myOrder_benbenTabsfd1_0_c0_ijjj' v-model="tabJiedan" ref="benben_tabsfd1_0_c0"
              select-mark="benben_tabsfd1_0_c0" key="benben_tabsfd1_0_c0" :open-title-type='false' :open-sticky='true'
              :top='0' :is-show-content='false' :scrollspy='false' :tabs-info.sync="tabsInfofd1_0_c0"
              @change="getgv8340e57870dfFunc()">

              <scroll-view :throttle='false' @scroll="tabsInfofd1_0_c0.scrollX = $event.detail.scrollLeft"
                id="benben_tabsfd1_0_c0" class="benben-tabs" style="width:750rpx" :scroll-x="true"
                :scroll-left="tabsInfofd1_0_c0.moveX" scroll-with-animation="all .3s ease" :show-scrollbar='false'
                :enhanced="true">
                <view class="benben-tabs-content" id="benben_tabsfd1_0_c0-content">
                  <view id="benben_tabsfd1_0_c0-title" class="benben-tabs-title flex flex align-center justify-around">
                    <view :class="{ 'checkTitlefd1_0_c0_ijjj': tabJiedan == '-1', 'flex flex-wrap align-center': true }"
                      @tap="tabJiedan = '-1'" :id="`benben_tabsfd1_0_c0-title-item-${'-1'}`">

                      <text>{{$t('全部')}}</text>

                    </view>
                    <view :class="{ 'checkTitlefd1_0_c0_ijjj': tabJiedan == '1', 'flex flex-wrap align-center': true }"
                      @tap="tabJiedan = '1'" :id="`benben_tabsfd1_0_c0-title-item-${'1'}`">

                      <text>{{$t('待接单')}}</text>

                    </view>
                    <view :class="{ 'checkTitlefd1_0_c0_ijjj': tabJiedan == '2', 'flex flex-wrap align-center': true }"
                      @tap="tabJiedan = '2'" :id="`benben_tabsfd1_0_c0-title-item-${'2'}`">

                      <text>{{$t('待服务')}}</text>

                    </view>
                    <view :class="{ 'checkTitlefd1_0_c0_ijjj': tabJiedan == '3', 'flex flex-wrap align-center': true }"
                      @tap="tabJiedan = '3'" :id="`benben_tabsfd1_0_c0-title-item-${'3'}`">

                      <text>{{$t('服务中')}}</text>

                    </view>
                    <view :class="{ 'checkTitlefd1_0_c0_ijjj': tabJiedan == '4', 'flex flex-wrap align-center': true }"
                      @tap="tabJiedan = '4'" :id="`benben_tabsfd1_0_c0-title-item-${'4'}`">

                      <text>{{$t('已完成')}}</text>

                    </view>
                    <view :class="{ 'checkTitlefd1_0_c0_ijjj': tabJiedan == '7', 'flex flex-wrap align-center': true }"
                      @tap="tabJiedan = '7'" :id="`benben_tabsfd1_0_c0-title-item-${'7'}`">

                      <text>{{$t('已取消')}}</text>

                    </view>
                  </view>
                  <view :style="{ left: tabsInfofd1_0_c0.lineleft, maxWidth: tabsInfofd1_0_c0.lineWidth ,}"
                    id="benben_tabsfd1_0_c0-line"
                    class="benben-tabs-line flex benben-flex-tabs-line myOrder_linefd1_0_c0_ijjj"
                    :class="{'benben-tabs-line-active':tabsInfofd1_0_c0.isInit}"></view>
                </view>
              </scroll-view>

            </benben-flex-tabs>

          </view>
          <view class='flex flex-direction flex-wrap align-stretch myOrder_fd1_0_c1_ijjj'>
            <template v-for='(item,key0) in dataList'>
              <view class='flex flex-direction flex-wrap align-stretch myOrder_fd1_0_c1_c0_ijjj'
                @tap.stop="handleJumpDiy" data-type="navigateTo"
                :data-url="`/pages/grzx/orderDetail/orderDetail?order_sn=${item.order_sn}`" :key='key0'>
                <view class='flex flex-wrap align-center justify-between myOrder_fd1_0_c1_c0_c0_ijjj'>
                  <view class='flex flex-wrap align-center myOrder_fd1_0_c1_c0_c0_c0_ijjj'>
                    <text>{{item. start_date}}</text>
                    <text class='myOrder_fd1_0_c1_c0_c0_c0_c1_ijjj'>{{item. service_start}}</text>
                    <text>-</text>
                    <text>{{item. end_date}}</text>
                    <text class='myOrder_fd1_0_c1_c0_c0_c0_c1_ijjj'>{{item. service_over}}</text>
                  </view>
                  <view class='flex flex-wrap align-center'>
                    <text class='myOrder_fd1_0_c1_c0_c0_c1_c0_ijjj'
                      v-if=" item.order_status=='1'">{{$t('待接单')}}</text><text
                      class='myOrder_fd1_0_c1_c0_c0_c1_c0_1_ijjj'
                      v-if=" item.order_status=='2'">{{$t('待服务')}}</text><text
                      class='myOrder_fd1_0_c1_c0_c0_c1_c0_1_ijjj'
                      v-if=" item.order_status=='3'">{{$t('服务中')}}</text><text
                      class='myOrder_fd1_0_c1_c0_c0_c1_c0_1_ijjj'
                      v-if=" item.order_status=='4' || item.order_status=='5'">{{$t('已完成')}}</text><text
                      class='myOrder_fd1_0_c1_c0_c0_c1_c0_1_ijjj'
                      v-if=" item.order_status=='7'">{{$t('已取消')}}</text><text
                      class='myOrder_fd1_0_c1_c0_c0_c1_c0_1_ijjj' v-if=" item.order_status=='6'">{{$t('被拒单')}}</text>
                  </view>
                </view>
                <view class='flex flex-wrap align-start myOrder_fd1_0_c1_c0_c1_ijjj'>
                  <image class='myOrder_fd1_0_c1_c0_c1_c0_ijjj' mode="aspectFill" :src='item.expert_info.avatar'></image>
                  <view class='flex flex-direction flex-wrap align-stretch flex-sub'>
                    <view class='flex flex-wrap align-center'>
                      <text class='myOrder_fd1_0_c1_c0_c1_c1_c0_c0_ijjj'>{{item.expert_info.nickname}}</text>
                      <view class='flex flex-wrap align-center'>
                        <view class='flex flex-wrap align-center myOrder_fd1_0_c1_c0_c1_c1_c0_c1_c0_ijjj'
                          v-if=" item.expert_info.sex=='2'">
                          <image class='myOrder_fd1_0_c1_c0_c1_c1_c0_c1_c0_c0_ijjj' mode="aspectFill"
                            :src='STATIC_URL+"339.png"'></image>
                          <text class='myOrder_fd1_0_c1_c0_c1_c1_c0_c1_c0_c1_ijjj'>{{item.expert_info.age}}</text>
                        </view>
                        <view class='flex flex-wrap align-center myOrder_fd1_0_c1_c0_c1_c1_c0_c1_c1_ijjj'
                          v-if=" item.expert_info.sex!='2'">
                          <image class='myOrder_fd1_0_c1_c0_c1_c1_c0_c1_c0_c0_ijjj' mode="aspectFill"
                            :src='STATIC_URL+"340.png"'></image>
                          <text class='myOrder_fd1_0_c1_c0_c1_c1_c0_c1_c1_c1_ijjj'>{{item.expert_info.age}}</text>
                        </view>
                      </view>
                    </view>
                    <view class='flex flex-wrap align-center myOrder_fd1_0_c1_c0_c1_c1_c1_ijjj'>
                      <view class='flex flex-wrap align-center myOrder_fd1_0_c1_c0_c1_c1_c1_c0_ijjj'>
                        <image class='myOrder_fd1_0_c1_c0_c1_c1_c1_c0_c0_ijjj' mode="aspectFill"
                          :src='item. service_thumb'></image>
                        <text class='myOrder_fd1_0_c1_c0_c1_c1_c1_c0_c1_ijjj'>{{item. service_name}}</text>
                      </view>
                    </view>
                    <view class='flex flex-wrap align-center justify-between'>
                      <view class='flex flex-wrap align-center myOrder_fd1_0_c1_c0_c1_c1_c2_c0_ijjj'>
                        <text class='myOrder_fd1_0_c1_c0_c1_c1_c2_c0_c0_ijjj'>{{item.service_unit_price}}</text>
                        <image class='myOrder_fd1_0_c1_c0_c1_c1_c2_c0_c1_ijjj' mode="aspectFill"
                          :src='STATIC_URL+"345.png"'></image>
                        <text class='myOrder_fd1_0_c1_c0_c1_c1_c2_c0_c2_ijjj'>{{$t('/小时')}}</text>
                      </view>

                    </view>
                  </view>
                </view>
                <view class='flex flex-wrap align-center justify-between myOrder_fd1_0_c1_c0_c2_ijjj'>
                  <view class='flex flex-wrap align-center'>
                    <text class='myOrder_fd1_0_c1_c0_c2_c0_c0_ijjj'>{{$t('合计')}}</text>
                    <text class='myOrder_fd1_0_c1_c0_c1_c1_c2_c0_c0_ijjj'>{{item.order_money}}</text>
                    <image class='myOrder_fd1_0_c1_c0_c1_c1_c2_c0_c1_ijjj' mode="aspectFill"
                      :src='STATIC_URL+"345.png"'></image>
                  </view>
                  <view class='flex flex-wrap align-stretch justify-end'>
                    <button class='myOrder_fd1_0_c1_c0_c2_c1_c0_ijjj' @tap.stop="openPopupFunc(1,item.order_sn)"
                      v-if=" item.order_status=='1' || item.order_status=='2'">{{$t('取消订单')}}</button>
                    <button class='myOrder_fd1_0_c1_c0_c2_c1_c1_ijjj' @tap.stop="openPopupFunc(2,item.order_sn)"
                      v-if=" item.order_status=='3'">{{$t('确认完成')}}</button>
                    <button class='myOrder_fd1_0_c1_c0_c2_c1_c1_ijjj'
                      v-if=" item.order_status=='4' && item. is_pingjia!='1'">{{$t('去评价')}}</button>
                    <button class='myOrder_fd1_0_c1_c0_c2_c1_c0_ijjj'
                      v-if=" item.order_status=='4'">{{$t('已评价')}}</button>
                    <button class='myOrder_fd1_0_c1_c0_c2_c1_c0_ijjj' @tap.stop="openPopupFunc(3,item.order_sn)"
                      v-if=" item.order_status=='6' || item.order_status=='7'">{{$t('删除订单')}}</button>
                    <button class='myOrder_fd1_0_c1_c0_c2_c1_c1_ijjj'
                      v-if=" item.order_status!='6' && item.order_status!='7'">{{$t('打赏')}}</button>
                  </view>
                </view>
              </view>
            </template>
            <fu-empty :pagingListLoadedAll="pagingListLoadedAll" :pagingListNoListData="pagingListNoListData"
              :listDataLength="listDataLength" :isLoadInit="isLoadInit"></fu-empty>
          </view>
        </view>
      </view>

      <!---flex布局flex布局结束-->
      <benben-popup v-model="popupShow1749524082479" :mask="true" :mask-close-able="false" mode='center'>
        <!---删除弹窗flex布局开始-->
        <view class="flex flex-direction flex-wrap align-center myOrder_flex_2_ijjj">
          <text class='myOrder_fd2_0_ijjj'>{{$t('确认开始服务？')}}</text>
          <view class='flex flex-wrap align-center myOrder_fd2_1_ijjj'>
            <button class='myOrder_fd2_1_c0_ijjj' @tap.stop="popupShow1749524082479=false">{{$t('再考虑一下')}}</button>
            <button class='myOrder_fd2_1_c1_ijjj' @tap.stop="getbh854cf33af5eeFunc()">{{$t('确认')}}</button>
          </view>
        </view>

        <!---删除弹窗flex布局结束-->

      </benben-popup>
      <benben-popup v-model="popupShow1749524102073" :mask="true" :mask-close-able="false" mode='center'>
        <!---删除弹窗flex布局开始-->
        <view class="flex flex-direction flex-wrap align-center myOrder_flex_3_ijjj">
          <text class='myOrder_fd4_0_ijjj'>{{$t('提示')}}</text>
          <text class='myOrder_fd3_0_ijjj'>{{$t('确认订单已完成？')}}</text>
          <view class='flex flex-wrap align-center myOrder_fd3_1_ijjj'>
            <button class='myOrder_fd3_1_c0_ijjj' @tap.stop="popupShow1749524102073=false">{{$t('取消')}}</button>
            <button class='myOrder_fd3_1_c1_ijjj' @tap.stop="goDoneFunc()">{{$t('确认')}}</button>
          </view>
        </view>

        <!---删除弹窗flex布局结束-->

      </benben-popup>
      <benben-popup v-model="popupShow1749522287368" :mask="true" :mask-close-able="false" mode='center'>
        <!---删除弹窗flex布局开始-->
        <view class="flex flex-direction flex-wrap align-center myOrder_flex_4_ijjj">
          <text class='myOrder_fd4_0_ijjj'>{{$t('提示')}}</text>
          <text class='myOrder_fd4_1_ijjj'>{{$t('订单取消后，鲜花原路退回，确认取消订单吗？')}}</text>
          <view class='flex flex-wrap align-center myOrder_fd4_2_ijjj'>
            <button class='myOrder_fd4_2_c0_ijjj' @tap.stop="popupShow1749522287368=false">{{$t('再考虑一下')}}</button>
            <button class='myOrder_fd4_2_c1_ijjj' @tap.stop="getwl85376e686b27Func()">{{$t('确认')}}</button>
          </view>
        </view>

        <!---删除弹窗flex布局结束-->

      </benben-popup>
      <benben-popup v-model="popupShow1749524133605" :mask="true" :mask-close-able="false" mode='center'>
        <!---删除弹窗flex布局开始-->
        <view class="flex flex-direction flex-wrap align-center myOrder_flex_5_ijjj">
          <text class='myOrder_fd5_0_ijjj'>{{$t('确认拒单后订单将自动结束，确定拒绝接单吗')}}</text>
          <view class='flex flex-wrap align-center myOrder_fd5_1_ijjj'>
            <button class='myOrder_fd5_1_c0_ijjj'>{{$t('取消')}}</button>
            <button class='myOrder_fd5_1_c1_ijjj'>{{$t('确认')}}</button>
          </view>
        </view>

        <!---删除弹窗flex布局结束-->

      </benben-popup>
      <benben-popup v-model="popupShow1749523938125" :mask="true" :mask-close-able="false" mode='center'>
        <!---删除弹窗flex布局开始-->
        <view class="flex flex-direction flex-wrap align-center myOrder_flex_6_ijjj">
          <text class='myOrder_fd6_0_ijjj'>{{$t('提示')}}</text>
          <text class='myOrder_fd6_1_ijjj'>{{$t('确认要删除次订单？')}}</text>
          <view class='flex flex-wrap align-center myOrder_fd6_2_ijjj'>
            <button class='myOrder_fd6_2_c0_ijjj' @tap.stop="popupShow1749523938125=false">{{$t('取消')}}</button>
            <button class='myOrder_fd6_2_c1_ijjj' @tap.stop="getDeleteFunc()">{{$t('确认')}}</button>
          </view>
        </view>

        <!---删除弹窗flex布局结束-->

      </benben-popup>
      <benben-popup v-model="popupShow1749797315151" :mask="true" :mask-close-able="true" mode='center' :z-index='999'>
        <!---flex布局7flex布局开始-->
        <view class="flex flex-direction flex-wrap align-center benben-flex-layout">
          <view class='flex flex-direction flex-wrap align-center myOrder_fd7_0_ijjj'>
            <text class='myOrder_fd7_0_c0_ijjj'>{{$t('温馨提示')}}</text>

            <scroll-view class='myOrder_fd7_0_c1_ijjj' :scroll-x='true' :scroll-y='true' :show-scrollbar='true'
              :enhanced="true">
              <view class='flex flex-direction align-stretch benben-scroll flex'>
                <jyf-parser class='myOrder_fd7_0_c1_c0_ijjj' :html="body | richTextFormat">
                </jyf-parser>
              </view>
            </scroll-view>

          </view>
          <image class='myOrder_fd7_1_ijjj' mode="aspectFit" :src='STATIC_URL+"24.png"'
            @tap.stop="popupShow1749797315151=false"></image>
        </view>

        <!---flex布局7flex布局结束-->

      </benben-popup>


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
        "popupShow1749797315151": false,
        "popupShow1749523938125": false,
        "popupShow1749524133605": false,
        "popupShow1749522287368": false,
        "popupShow1749524102073": false,
        "popupShow1749524082479": false,
        "tabsInfofd1_0_c0": {
          lineleft: '',
          lineWidth: '',
          moveX: 0,
          scrollX: 0,
          PageScrollX: 0,
          isInit: false
        },
        "minixPagingListsApi": "",
        "pageingListApiMethod": "",
        "allowOnloadGetList": false,
        /** ruleText【兑换规则】
         *   content【积分规则】 **/
        "ruleText": {
          "content": ""
        },
        "tabs": "1",
        "tabJiedan": "-1",
        "tabXuqiu": "-1",
        "body": "富文本内容",
        "dataList": [],
        "xuqiuDataList": [],
        "order_sn": "",
        "xuqiu_aid": ""
      };
    },
    computed: {

    },
    watch: {},
    onLoad(options) {
      this.changeTabFunc()
      this.getpk41568f1b6f87Func()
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


      //获取兑换规则
      async getRuleContentFunc() {
        //请求方法
        //数据验证


        let dataruleText = await this.$api.post(global.apiUrls.post64156a0fd7451, {

        });

        if (dataruleText.data.code != 1) {
          this.$message.info(dataruleText.data.msg);
          return
        }
        let inforuleText = dataruleText.data;
        this.ruleText = inforuleText.data

      },
      //用户端服务订单列表
      getgv8340e57870dfFunc() {
        this.minixPagingListsApi = global.apiUrls.post68340e57870df;
        this.pageingListApiMethod = 'get';
        this.allowOnloadGetList = false;
        this.pagingListPostDataContent = {
          order_status: this.tabJiedan
        }
        this.listData = [];
        this.dataList = this.listData;
        this.pagingListToggle();

      },
      //查询用户自己发布的定制订单
      getis8512be5a081eFunc() {
        this.minixPagingListsApi = global.apiUrls.post68512be5a081e;
        this.pageingListApiMethod = 'get';
        this.allowOnloadGetList = false;
        this.pagingListPostDataContent = {
          order_status: this.tabXuqiu
        }
        this.listData = [];
        this.xuqiuDataList = this.listData;
        this.pagingListToggle();

      },
      //切换tab
      changeTabFunc() {
        if (this.tabs == '1') {
          this.getgv8340e57870dfFunc()
        } else {
          this.getis8512be5a081eFunc()
        }
      },
      //打开弹窗
      openPopupFunc(type, order_sn) {
        this.order_sn = order_sn;
        if (type == '1') {
          this.popupShow1749522287368 = true;
        } else if (type == '2') {
          this.popupShow1749524102073 = true;
        } else if (type == '3') {
          this.popupShow1749523938125 = true;
        } else {

        }
      },
      //服务订单--确认完成
      async getnb8343d6891cd7Func() {
        //请求方法
        //数据验证


        let data68343d6891cd7 = await this.$api.dbPost(global.apiUrls.post68343d6891cd7, {
          order_sn: this.order_sn
        });
        if (!data68343d6891cd7) return
        if (data68343d6891cd7.data.code != 1) {
          this.$message.info(data68343d6891cd7.data.msg);
          return
        }
        let info68343d6891cd7 = data68343d6891cd7.data;


        this.popupShow1749524102073 = false;
        this.getgv8340e57870dfFunc()
        this.popupShow1749797315151 = true;
      },
      //删除订单
      async getry85377d38fc6fFunc() {
        //请求方法
        //数据验证


        let data685377d38fc6f = await this.$api.dbPost(global.apiUrls.post685377d38fc6f, {
          order_sn: this.order_sn,
          is_expert: '0'
        });
        if (!data685377d38fc6f) return
        if (data685377d38fc6f.data.code != 1) {
          this.$message.info(data685377d38fc6f.data.msg);
          return
        }
        let info685377d38fc6f = data685377d38fc6f.data;


        this.popupShow1749523938125 = false;
        uni.showToast({
          title: this.$t('删除成功'),
          mask: true,
          icon: 'none',
          duration: 1500
        });
        setTimeout(() => {
          this.getgv8340e57870dfFunc()
        }, 500)
      },
      //取消订单
      async getwl85376e686b27Func() {
        //请求方法
        //数据验证


        let data685376e686b27 = await this.$api.dbPost(global.apiUrls.post685376e686b27, {
          order_sn: this.order_sn
        });
        if (!data685376e686b27) return
        if (data685376e686b27.data.code != 1) {
          this.$message.info(data685376e686b27.data.msg);
          return
        }
        let info685376e686b27 = data685376e686b27.data;


        this.popupShow1749522287368 = false;
        uni.showToast({
          title: this.$t('取消成功'),
          mask: true,
          icon: 'none',
          duration: 1500
        });
        setTimeout(() => {
          this.getgv8340e57870dfFunc()
        }, 500)
      },
      //需求订单打开弹窗
      xuqiuOpenPopupFunc(aid, type) {
        this.xuqiu_aid = aid;
        if (type == '1') {
          this.popupShow1749523938125 = true;
        } else if (type == '2') {
          this.popupShow1749524082479 = true;
        } else if (type == '3') {
          this.popupShow1749524102073 = true;
        } else {
          this.popupShow1749523938125 = true;
        }
      },
      //定制单--开始服务
      async getbh854cf33af5eeFunc() {
        //请求方法
        //数据验证


        let data6854cf33af5ee = await this.$api.dbPost(global.apiUrls.post6854cf33af5ee, {
          aid: this.xuqiu_aid
        });
        if (!data6854cf33af5ee) return
        if (data6854cf33af5ee.data.code != 1) {
          this.$message.info(data6854cf33af5ee.data.msg);
          return
        }
        let info6854cf33af5ee = data6854cf33af5ee.data;


        this.getis8512be5a081eFunc()
        this.popupShow1749524082479 = false;
      },
      //操作定制单--完成服务
      async getul854cf7bedbdfFunc() {
        //请求方法
        //数据验证


        let data6854cf7bedbdf = await this.$api.dbPost(global.apiUrls.post6854cf7bedbdf, {
          aid: this.xuqiu_aid
        });
        if (!data6854cf7bedbdf) return
        if (data6854cf7bedbdf.data.code != 1) {
          this.$message.info(data6854cf7bedbdf.data.msg);
          return
        }
        let info6854cf7bedbdf = data6854cf7bedbdf.data;


        this.popupShow1749524102073 = false;
        this.getis8512be5a081eFunc()
        this.popupShow1749797315151 = true;
      },
      //服务订单还是定制单确认完成服务
      goDoneFunc() {
        if (this.tabs == '1') {
          this.getnb8343d6891cd7Func()
        } else {
          this.getul854cf7bedbdfFunc()
        }
      },
      //定制单--删除订单
      async getgw854d426afe5eFunc() {
        //请求方法
        //数据验证


        let data6854d426afe5e = await this.$api.dbPost(global.apiUrls.post6854d426afe5e, {
          aid: this.xuqiu_aid,
          is_expert: '0'
        });
        if (!data6854d426afe5e) return
        if (data6854d426afe5e.data.code != 1) {
          this.$message.info(data6854d426afe5e.data.msg);
          return
        }
        let info6854d426afe5e = data6854d426afe5e.data;


        this.popupShow1749523938125 = false;
        this.getis8512be5a081eFunc()
      },
      //服务订单还是定制单删除订单
      getDeleteFunc() {
        if (this.tabs == '1') {
          this.getry85377d38fc6fFunc()
        } else {
          this.getgw854d426afe5eFunc()
        }
      },
      //系统文章--获取系统单页内容
      async getpk41568f1b6f87Func() {
        //请求方法
        //数据验证


        let databody = await this.$api.get(global.apiUrls.post641568f1b6f87, {
          column_id: '29'
        });

        if (databody.data.code != 1) {
          this.$message.info(databody.data.msg);
          return
        }
        let infobody = databody.data;
        this.body = infobody.data.content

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
    background: #F6F7F9;
    background-size: 100% auto;

    .myOrder_fd7_0_ijjj {
      background: #FFFFFF;
      width: 540rpx;
      border-radius: 24rpx;
      padding: 28rpx 32rpx 45rpx 32rpx;

      .myOrder_fd7_0_c0_ijjj {
        color: #333333;
        font-size: 32rpx;
        font-weight: 500;
        margin: 0rpx 0rpx 16rpx 0rpx;
      }

      .myOrder_fd7_0_c1_ijjj {
        touch-action: none;
        width: 100%;
        height: 350rpx;
      }
    }

    .myOrder_fd7_1_ijjj {
      width: 56rpx;
      height: 56rpx;
      border-radius: 0rpx;
      margin: 48rpx 0rpx 0rpx 0rpx;
    }

    .myOrder_flex_6_ijjj {
      background: #fff;
      width: 540rpx;
      border-radius: 24rpx;

      .myOrder_fd6_0_ijjj {
        color: #212121;
        font-size: 36rpx;
        font-weight: 500;
        margin: 45rpx 0rpx 0rpx 0rpx;
      }

      .myOrder_fd6_1_ijjj {
        line-height: 52rpx;
        font-size: 32rpx;
        font-weight: 400;
        color: rgba(119, 119, 119, 1);
        margin: 37rpx 32rpx 0rpx 32rpx;
        text-align: center;
      }

      .myOrder_fd6_2_ijjj {
        margin: 56rpx 0rpx 0rpx 0rpx;

        .myOrder_fd6_2_c0_ijjj {
          line-height: 94rpx;
          border-radius: 0rpx 0rpx 0rpx 24rpx;
          font-size: 32rpx;
          background: #fff;
          color: #999999;
          border-top: 1px solid #eee;
          font-weight: 400;
          width: 270rpx;
        }

        .myOrder_fd6_2_c1_ijjj {
          line-height: 94rpx;
          border-radius: 0rpx 0rpx 24rpx 0rpx;
          font-size: 32rpx;
          background: #fff;
          color: rgba(28, 154, 251, 1);
          border-top: 1px solid #eee;
          border-left: 1px solid #eee;
          font-weight: 500;
          width: 270rpx;
        }
      }
    }

    .myOrder_flex_5_ijjj {
      background: #fff;
      width: 540rpx;
      border-radius: 24rpx;

      .myOrder_fd5_0_ijjj {
        line-height: 52rpx;
        font-size: 30rpx;
        font-weight: 500;
        color: #333333;
        margin: 56rpx 32rpx 0rpx 32rpx;
        text-align: center;
      }

      .myOrder_fd5_1_ijjj {
        margin: 56rpx 0rpx 0rpx 0rpx;

        .myOrder_fd5_1_c0_ijjj {
          line-height: 94rpx;
          border-radius: 0rpx 0rpx 0rpx 24rpx;
          font-size: 32rpx;
          background: #fff;
          color: #999999;
          border-top: 1px solid #eee;
          font-weight: 400;
          width: 270rpx;
        }

        .myOrder_fd5_1_c1_ijjj {
          line-height: 94rpx;
          border-radius: 0rpx 0rpx 24rpx 0rpx;
          font-size: 32rpx;
          background: #fff;
          color: #8262F6;
          border-top: 1px solid #eee;
          border-left: 1px solid #eee;
          font-weight: 500;
          width: 270rpx;
        }
      }
    }

    .myOrder_flex_4_ijjj {
      background: #fff;
      width: 540rpx;
      border-radius: 24rpx;

      .myOrder_fd4_0_ijjj {
        color: #212121;
        font-size: 36rpx;
        font-weight: 500;
        margin: 45rpx 0rpx 0rpx 0rpx;
      }

      .myOrder_fd4_1_ijjj {
        line-height: 52rpx;
        font-size: 30rpx;
        font-weight: 500;
        color: rgba(119, 119, 119, 1);
        margin: 45rpx 32rpx 0rpx 32rpx;
        text-align: center;
      }

      .myOrder_fd4_2_ijjj {
        margin: 74rpx 0rpx 0rpx 0rpx;

        .myOrder_fd4_2_c0_ijjj {
          line-height: 94rpx;
          border-radius: 0rpx 0rpx 0rpx 24rpx;
          font-size: 32rpx;
          background: #FFFFFF;
          color: #999999;
          border-top: 1px solid #eee;
          font-weight: 400;
          width: 270rpx;
        }

        .myOrder_fd4_2_c1_ijjj {
          line-height: 94rpx;
          border-radius: 0rpx 0rpx 24rpx 0rpx;
          font-size: 32rpx;
          background: #FFFFFF;
          color: rgba(28, 154, 251, 1);
          border-top: 1px solid #eee;
          border-left: 1px solid #eee;
          font-weight: 500;
          width: 270rpx;
        }
      }
    }
    .myOrder_fd4_0_ijjj {
      color: #212121;
      font-size: 36rpx;
      font-weight: 500;
      margin: 45rpx 0rpx 0rpx 0rpx;
    }

    .myOrder_flex_3_ijjj {
      background: #fff;
      width: 540rpx;
      border-radius: 24rpx;

      .myOrder_fd3_0_ijjj {
        line-height: 52rpx;
        font-size: 30rpx;
        font-weight: 500;
        color: #333333;
        margin: 32rpx 0rpx 32rpx 0rpx;
        text-align: center;
      }

      .myOrder_fd3_1_ijjj {
        // margin: 74rpx 0rpx 0rpx 0rpx;

        .myOrder_fd3_1_c0_ijjj {
          line-height: 94rpx;
          border-radius: 0rpx 0rpx 0rpx 24rpx;
          font-size: 30rpx;
          background: #fff;
          color: #333333;
          border-top: 1px solid #eee;
          font-weight: 500;
          width: 270rpx;
        }

        .myOrder_fd3_1_c1_ijjj {
          line-height: 94rpx;
          font-size: 32rpx;
          background: #FFFFFF;
          color: #1C9AFB;
          border-top: 1px solid #eee;
          border-left: 1px solid #eee;
          font-weight: 500;
          width: 270rpx;
          border-radius: 0rpx 0rpx 24rpx 0rpx;
        }
      }
    }

    .myOrder_flex_2_ijjj {
      background: #fff;
      width: 540rpx;
      border-radius: 24rpx;

      .myOrder_fd2_0_ijjj {
        line-height: 52rpx;
        font-size: 30rpx;
        font-weight: 500;
        color: #333333;
        margin: 89rpx 32rpx 0rpx 32rpx;
        text-align: center;
      }

      .myOrder_fd2_1_ijjj {
        margin: 74rpx 0rpx 0rpx 0rpx;

        .myOrder_fd2_1_c0_ijjj {
          line-height: 94rpx;
          border-radius: 0rpx 0rpx 0rpx 24rpx;
          font-size: 32rpx;
          background: #fff;
          color: #999999;
          border-top: 1px solid #eee;
          font-weight: 400;
          width: 270rpx;
        }

        .myOrder_fd2_1_c1_ijjj {
          line-height: 94rpx;
          border-radius: 0rpx 0rpx 24rpx 0rpx;
          font-size: 32rpx;
          background: #fff;
          color: #8262F6;
          border-top: 1px solid #eee;
          border-left: 1px solid #eee;
          font-weight: 500;
          width: 270rpx;
        }
      }
    }

    .checkTitlefd1_0_c0_ijjj {
      font-weight: 700 !important;
      font-size: 28rpx !important;
      color: #1C9AFB !important;
      background-color: rgba(255, 255, 255, 1) !important;
    }

    .myOrder_linefd1_0_c0_ijjj {
      width: 40rpx;
      height: 6rpx;
      top: 80rpx;
      background: #1C9AFB;
      background-size: 100% auto !important;
      border-radius: 3rpx;
    }

    .myOrder_fd1_0_c1_ijjj {
      padding: 24rpx;

      .myOrder_fd1_0_c1_c0_ijjj {
        background: #FFFFFF;
        background-size: 100% auto;
        border-radius: 16rpx;
        padding: 24rpx 30rpx 24rpx 30rpx;
        margin: 0rpx 0rpx 24rpx 0rpx;

        .myOrder_fd1_0_c1_c0_c0_ijjj {
          margin: 0rpx 0rpx 24rpx 0rpx;

          .myOrder_fd1_0_c1_c0_c0_c0_ijjj {
            color: #666666;
            font-size: 28rpx;
            font-weight: 500;
          }

          .myOrder_fd1_0_c1_c0_c0_c1_c0_ijjj {
            color: #1B8BFA;
            font-size: 28rpx;
            font-weight: 500;
          }
        }

        .myOrder_fd1_0_c1_c0_c1_ijjj {
          padding: 0rpx 0rpx 24rpx 0rpx;
          border-bottom: 1px solid #eee;

          .myOrder_fd1_0_c1_c0_c1_c0_ijjj {
            width: 164rpx;
            height: 164rpx;
            border-radius: 24rpx;
            margin: 0rpx 32rpx 0rpx 0rpx;
          }

          .myOrder_fd1_0_c1_c0_c1_c1_c0_c0_ijjj {
            color: #212121;
            font-size: 32rpx;
            font-weight: 500;
            -webkit-line-clamp: 1;
            overflow: hidden;
            text-overflow: ellipsis;
            display: -webkit-box;
            -webkit-box-orient: vertical;
            margin: 0rpx 16rpx 0rpx 0rpx;
          }

          .myOrder_fd1_0_c1_c0_c1_c1_c0_c1_c0_ijjj {
            border-radius: 8rpx 8rpx 8rpx 8rpx;
            background: rgba(248, 103, 157, 0.12);
            padding: 3rpx 9rpx 3rpx 9rpx;

            .myOrder_fd1_0_c1_c0_c1_c1_c0_c1_c0_c1_ijjj {
              color: #F8679D;
              font-size: 20rpx;
              font-weight: 400;
            }
          }

          .myOrder_fd1_0_c1_c0_c1_c1_c0_c1_c1_ijjj {
            border-radius: 8rpx 8rpx 8rpx 8rpx;
            background: rgba(28, 138, 250, 0.12);
            padding: 3rpx 9rpx 3rpx 9rpx;

            .myOrder_fd1_0_c1_c0_c1_c1_c0_c1_c1_c1_ijjj {
              color: #1C8AFA;
              font-size: 20rpx;
              font-weight: 400;
            }
          }

          .myOrder_fd1_0_c1_c0_c1_c1_c1_ijjj {
            margin: 8rpx 0rpx 16rpx 0rpx;

            .myOrder_fd1_0_c1_c0_c1_c1_c1_c0_ijjj {
              border-radius: 8rpx;
              padding: 0rpx 16rpx 0rpx 16rpx;
              background: rgba(24, 36, 59, 1);
              background-size: 100% auto;

              .myOrder_fd1_0_c1_c0_c1_c1_c1_c0_c0_ijjj {
                width: 20rpx;
                height: 20rpx;
                border-radius: 0rpx;
                margin: 0rpx 10rpx 0rpx 0rpx;
              }

              .myOrder_fd1_0_c1_c0_c1_c1_c1_c0_c1_ijjj {
                color: rgba(255, 255, 255, 1);
                font-size: 22rpx;
              }
            }
          }

          .myOrder_fd1_0_c1_c0_c1_c1_c2_c0_ijjj {
            color: #212121;
            font-size: 24rpx;
            font-weight: 400;

            .myOrder_fd1_0_c1_c0_c1_c1_c2_c0_c2_ijjj {
              color: #110B22;
              font-size: 22rpx;
              font-weight: 400;
            }
          }

          .myOrder_fd1_0_c1_c0_c1_c1_c2_c1_c0_ijjj {
            color: #A1A1A1;
            font-size: 24rpx;
            font-weight: 400;
          }
        }

        .myOrder_fd1_0_c1_c0_c2_ijjj {
          margin: 24rpx 0rpx 0rpx 0rpx;

          .myOrder_fd1_0_c1_c0_c2_c0_c0_ijjj {
            color: #333333;
            font-size: 24rpx;
            font-weight: 400;
            margin: 0rpx 12rpx 0rpx 0rpx;
          }
        }
      }
    }

    .myOrder_fd1_0_c1_c0_c0_c0_c1_ijjj {
      margin: 0rpx 0rpx 0rpx 10rpx;
    }

    .myOrder_fd1_0_c1_c0_c0_c1_c0_1_ijjj {
      color: rgba(27, 139, 250, 1);
      font-size: 28rpx;
      font-weight: 500;
    }

    .myOrder_fd1_0_c1_c0_c1_c1_c0_c1_c0_c0_ijjj {
      width: 18rpx;
      height: 18rpx;
      border-radius: 0rpx;
      margin: 0rpx 4rpx 0rpx 0rpx;
    }

    .myOrder_fd1_0_c1_c0_c1_c1_c2_c0_c0_ijjj {
      color: #FE6718;
      font-size: 36rpx;
      font-weight: 700;
    }

    .myOrder_fd1_0_c1_c0_c1_c1_c2_c0_c1_ijjj {
      width: 28rpx;
      height: 28rpx;
      border-radius: 0rpx;
    }

    .myOrder_fd1_0_c1_c0_c1_c1_c2_c1_c1_ijjj {
      color: #110B22;
      font-size: 24rpx;
      font-weight: 400;
    }

    .myOrder_fd1_0_c1_c0_c2_c1_c0_ijjj {
      border-radius: 28rpx;
      width: 138rpx;
      line-height: 52rpx;
      font-size: 24rpx;
      background: #F6F6F6;
      color: #333333;
      height: 52rpx;
      font-weight: 400;
      margin: 0rpx 0rpx 0rpx 24rpx;
    }

    .myOrder_fd1_0_c1_c0_c2_c1_c1_ijjj {
      border-radius: 28rpx;
      width: 138rpx;
      line-height: 52rpx;
      font-size: 24rpx;
      background: #1C9AFB;
      color: var(--benbenFontColor3);
      height: 52rpx;
      font-weight: 400;
      margin: 0rpx 0rpx 0rpx 24rpx;
    }

    .myOrder_flex_0_ijjj {
      width: 750rpx;
      height: 88rpx;
      overflow: hidden;
      z-index: 10;
      top: 0rpx;
      background: #fff;
      background-size: 100% auto !important;

      .myOrder_fd0_0_ijjj {
        padding: 0rpx 32rpx 0rpx 32rpx;

        .myOrder_fd0_0_c1_c0_ijjj {
          font-size: 36rpx;
          font-weight: 700;
          color: #333333;
          line-height: 50rpx;
        }
      }
    }

    .myOrder_fd0_0_c0_ijjj {
      width: 120rpx;

      .myOrder_fd0_0_c0_c0_ijjj {
        font-size: 36rpx;
        color: #333;
      }
    }
  }

  ::v-deep .myOrder_fd7_0_c1_c0_ijjj {
    width: 100%;
    color: #999999;
    font-size: 28rpx;
  }

  ::v-deep .myOrder_benbenTabsfd1_0_c0_ijjj {
    width: 750rpx;
    height: 90rpx;
    white-space: nowrap;
    background: #fff;
    text-align: center;
    font-size: 28rpx;
    font-weight: 400;
    color: #A1A1A1;
  }
</style>
