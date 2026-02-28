<template>
  <page-body>
    <view class="page">
      <!-- #ifndef H5 -->
      <view class="flex benben-position-layout flex flex-wrap align-center orderList_flex_0_ijjj"
        :style="{height:(88+StatusBarRpx)+'rpx',paddingTop:StatusBarRpx+'rpx', }">
        <view class='flex flex-wrap align-center justify-between flex-sub orderList_fd0_0_ijjj'>
          <view class='flex flex-wrap align-center orderList_fd0_0_c0_ijjj' @tap.stop="handleJumpDiy" data-type="back"
            data-url="1">
            <text class='fu-iconfont2  orderList_fd0_0_c0_c0_ijjj'>&#xE794;</text>
          </view>
          <view class='flex flex-wrap align-stretch justify-center'>
            <text class='orderList_fd0_0_c1_c0_ijjj'>{{$t('订单')}}</text>
          </view>
          <view class='flex flex-wrap align-center justify-end orderList_fd0_0_c0_ijjj'>
          </view>
        </view>

      </view>
      <view :style="{height: (88+StatusBarRpx)+'rpx'}"></view>
      <!-- #endif -->

      <!---flex布局flex布局开始-->
      <view class="flex flex-direction flex-wrap align-stretch benben-flex-layout">
        <view class='flex flex-direction flex-wrap align-stretch'>
          <view>
            <benben-flex-tabs class-text='orderList_benbenTabsfd1_0_c0_ijjj' v-model="tabJiedan"
              ref="benben_tabsfd1_0_c0" select-mark="benben_tabsfd1_0_c0" key="benben_tabsfd1_0_c0"
              :open-title-type='false' :open-sticky='true' :top='0' :is-show-content='false' :scrollspy='false'
              :tabs-info.sync="tabsInfofd1_0_c0" @change="getep8340eb0b098dFunc()">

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
                    class="benben-tabs-line flex benben-flex-tabs-line orderList_linefd1_0_c0_ijjj"
                    :class="{'benben-tabs-line-active':tabsInfofd1_0_c0.isInit}"></view>
                </view>
              </scroll-view>

            </benben-flex-tabs>

          </view>
          <view class='flex flex-direction flex-wrap align-stretch orderList_fd1_0_c1_ijjj'>
            <template v-for='(item,key0) in dataList'>
              <view class='flex flex-direction flex-wrap align-stretch orderList_fd1_0_c1_c0_ijjj'
                @tap.stop="handleJumpDiy" data-type="navigateTo"
                :data-url="`/pages/dazi/orderDetail/orderDetail?order_sn=${item.order_sn}`" :key='key0'>
                <view class='flex flex-wrap align-center justify-between orderList_fd1_0_c1_c0_c0_ijjj'>
                  <view class='flex flex-wrap align-center orderList_fd1_0_c1_c0_c0_c0_ijjj'>
                    <text>{{item.start_date}}</text>
                    <text class='orderList_fd1_0_c1_c0_c0_c0_c1_ijjj'>{{item.service_start}}</text>
                    <text class='orderList_fd1_0_c1_c0_c0_c0_c1_ijjj'>-</text>
                    <text>{{item.end_date}}</text>
                    <text class='orderList_fd1_0_c1_c0_c0_c0_c1_ijjj'>{{item.service_over}}</text>
                  </view>
                  <view class='flex flex-wrap align-center'>
                    <text class='orderList_fd1_0_c1_c0_c0_c1_c0_ijjj'
                      v-if=" item.order_status=='1'">{{$t('待接单')}}</text><text
                      class='orderList_fd1_0_c1_c0_c0_c1_c0_1_ijjj'
                      v-if=" item.order_status=='2'">{{$t('待服务')}}</text><text
                      class='orderList_fd1_0_c1_c0_c0_c1_c0_1_ijjj'
                      v-if=" item.order_status=='3'">{{$t('服务中')}}</text><text
                      class='orderList_fd1_0_c1_c0_c0_c1_c0_1_ijjj'
                      v-if=" item.order_status=='4'">{{$t('已完成')}}</text><text
                      class='orderList_fd1_0_c1_c0_c0_c1_c0_1_ijjj'
                      v-if=" item.order_status=='7'">{{$t('已取消')}}</text><text
                      class='orderList_fd1_0_c1_c0_c0_c1_c0_1_ijjj' v-if=" item.order_status=='6'">{{$t('已拒单')}}</text>
                  </view>
                </view>
                <view class='flex flex-wrap align-start orderList_fd1_0_c1_c0_c1_ijjj'>
                  <image class='orderList_fd1_0_c1_c0_c1_c0_ijjj' mode="aspectFill" :src='item.user_avatar'></image>
                  <view class='flex flex-direction flex-wrap align-stretch flex-sub'>
                    <view class='flex flex-wrap align-center'>
                      <text class='orderList_fd1_0_c1_c0_c1_c1_c0_c0_ijjj'>{{item.user_nickname}}</text>
                    </view>
                    <view class='flex flex-wrap align-center orderList_fd1_0_c1_c0_c1_c1_c1_ijjj'>
                      <view class='flex flex-wrap align-center orderList_fd1_0_c1_c0_c1_c1_c1_c0_ijjj'>
                        <image class='orderList_fd1_0_c1_c0_c1_c1_c1_c0_c0_ijjj' mode="aspectFill"
                          :src='item.service_thumb'></image>
                        <text class='orderList_fd1_0_c1_c0_c1_c1_c1_c0_c1_ijjj'>{{item.service_name}}</text>
                      </view>
                    </view>
                    <view class='flex flex-wrap align-center justify-between'>
                      <view class='flex flex-wrap align-center orderList_fd1_0_c1_c0_c1_c1_c2_c0_ijjj'>
                        <text class='orderList_fd1_0_c1_c0_c1_c1_c2_c0_c0_ijjj'>{{item.service_unit_price}}</text>
                        <image class='orderList_fd1_0_c1_c0_c1_c1_c2_c0_c1_ijjj' mode="aspectFill"
                          :src='STATIC_URL+"345.png"'></image>
                        <text class='orderList_fd1_0_c1_c0_c1_c1_c2_c0_c2_ijjj'>{{$t('/小时')}}</text>
                      </view>
                    </view>
                  </view>
                </view>
                <view class='flex flex-wrap align-center justify-between orderList_fd1_0_c1_c0_c2_ijjj'>
                  <view class='flex flex-wrap align-center'>
                    <text class='orderList_fd1_0_c1_c0_c2_c0_c0_ijjj'>{{$t('合计')}}</text>
                    <text class='orderList_fd1_0_c1_c0_c1_c1_c2_c0_c0_ijjj'>{{item.order_money}}</text>
                    <image class='orderList_fd1_0_c1_c0_c2_c0_c2_ijjj' mode="aspectFill" :src='STATIC_URL+"345.png"'>
                    </image>
                  </view>
                  <view class='flex flex-wrap align-stretch justify-end'>
                    <button class='orderList_fd1_0_c1_c0_c2_c1_c0_ijjj' @tap.stop="openPoupFunc(2,item.order_sn,6)"
                      v-if=" item.order_status=='1'">{{$t('拒绝订单')}}</button>
                    <button class='orderList_fd1_0_c1_c0_c2_c1_c1_ijjj' @tap.stop="openPoupFunc(1,item.order_sn,2)"
                      v-if=" item.order_status=='1'">{{$t('立即接单')}}</button>
                    <button class='orderList_fd1_0_c1_c0_c2_c1_c1_ijjj' @tap.stop="openPoupFunc(3,item.order_sn)"
                      v-if=" item.order_status=='2'">{{$t('开始服务')}}</button>
                    <button class='orderList_fd1_0_c1_c0_c2_c1_c0_ijjj' @tap.stop="openPoupFunc(4,item.order_sn)"
                      v-if=" item.order_status=='6' || item.order_status=='7'">{{$t('删除订单')}}</button>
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
        <view class="flex flex-direction flex-wrap align-center orderList_flex_2_ijjj">
          <text class='orderList_fd2_0_ijjj'>{{$t('开始服务')}}</text>
          <text class='orderList_fd2_1_ijjj'>{{$t('确认开始服务？')}}</text>
          <view class='flex flex-wrap align-center orderList_fd2_2_ijjj'>
            <button class='orderList_fd2_2_c0_ijjj' @tap.stop="popupShow1749524082479=false">{{$t('取消')}}</button>
            <button class='orderList_fd2_2_c1_ijjj' @tap.stop="getxi8343cfdb994fFunc()">{{$t('确认')}}</button>
          </view>
        </view>

        <!---删除弹窗flex布局结束-->

      </benben-popup>
      <benben-popup v-model="popupShow1749524102073" :mask="true" :mask-close-able="false" mode='center'>
        <!---删除弹窗flex布局开始-->
        <view class="flex flex-direction flex-wrap align-center orderList_flex_3_ijjj">
          <text class='orderList_fd3_0_ijjj'>{{$t('提示')}}</text>
          <text class='orderList_fd3_1_ijjj'>{{$t('确认立即接单？')}}</text>
          <view class='flex flex-wrap align-center orderList_fd3_2_ijjj'>
            <button class='orderList_fd3_2_c0_ijjj' @tap.stop="popupShow1749524102073=false">{{$t('取消')}}</button>
            <button class='orderList_fd3_2_c1_ijjj' @tap.stop="getnb83432700d3c0Func()">{{$t('确认')}}</button>
          </view>
        </view>

        <!---删除弹窗flex布局结束-->

      </benben-popup>
      <benben-popup v-model="popupShow1749522287368" :mask="true" :mask-close-able="false" mode='center'>
        <!---删除弹窗flex布局开始-->
        <view class="flex flex-direction flex-wrap align-center orderList_flex_4_ijjj">
          <text class='orderList_fd4_0_ijjj'>{{$t('确认取消报名？')}}</text>
          <view class='flex flex-wrap align-center orderList_fd4_1_ijjj'>
            <button class='orderList_fd4_1_c0_ijjj' @tap.stop="popupShow1749522287368=false">{{$t('取消')}}</button>
            <button class='orderList_fd4_1_c1_ijjj' @tap.stop="getqx85531068a4acFunc()">{{$t('确认')}}</button>
          </view>
        </view>

        <!---删除弹窗flex布局结束-->

      </benben-popup>
      <benben-popup v-model="popupShow1749524133605" :mask="true" :mask-close-able="false" mode='center'>
        <!---删除弹窗flex布局开始-->
        <view class="flex flex-direction flex-wrap align-center orderList_flex_5_ijjj">
          <text class='orderList_fd5_0_ijjj'>{{$t('拒单提醒')}}</text>
          <text class='orderList_fd5_1_ijjj'>{{$t('确认拒单后订单将自动结束，确定拒绝接单吗')}}</text>
          <view class='flex flex-wrap align-center orderList_fd5_2_ijjj'>
            <button class='orderList_fd5_2_c0_ijjj' @tap.stop="popupShow1749524133605=false">{{$t('取消')}}</button>
            <button class='orderList_fd5_2_c1_ijjj' @tap.stop="getnb83432700d3c0Func()">{{$t('确认')}}</button>
          </view>
        </view>

        <!---删除弹窗flex布局结束-->

      </benben-popup>
      <benben-popup v-model="popupShow1749523938125" :mask="true" :mask-close-able="false" mode='center'>
        <!---删除弹窗flex布局开始-->
        <view class="flex flex-direction flex-wrap align-center orderList_flex_6_ijjj">
          <text class='orderList_fd6_0_ijjj'>{{$t('提示')}}</text>
          <text class='orderList_fd6_1_ijjj'>{{$t('确认要删除此订单？')}}</text>
          <view class='flex flex-wrap align-center orderList_fd6_2_ijjj'>
            <button class='orderList_fd6_2_c0_ijjj' @tap.stop="popupShow1749523938125=false">{{$t('取消')}}</button>
            <button class='orderList_fd6_2_c1_ijjj' @tap.stop="getDeleteFunc()">{{$t('确认')}}</button>
          </view>
        </view>

        <!---删除弹窗flex布局结束-->

      </benben-popup>
      <benben-popup v-model="popupShow1749797315151" :mask="true" :mask-close-able="true" mode='center' :z-index='999'>
        <!---flex布局7flex布局开始-->
        <view class="flex flex-direction flex-wrap align-center benben-flex-layout">
          <view class='flex flex-direction flex-wrap align-center orderList_fd7_0_ijjj'>
            <text class='orderList_fd7_0_c0_ijjj'>{{$t('温馨提示')}}</text>

            <scroll-view class='orderList_fd7_0_c1_ijjj' :scroll-x='true' :scroll-y='true' :show-scrollbar='true'
              :enhanced="true">
              <view class='flex flex-direction align-stretch benben-scroll flex'>
                <jyf-parser class='orderList_fd7_0_c1_c0_ijjj' :html="content | richTextFormat">
                </jyf-parser>
              </view>
            </scroll-view>

          </view>
          <image class='orderList_fd7_1_ijjj' mode="aspectFit" :src='STATIC_URL+"24.png"'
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
          /** content【温馨提示】 **/
          "content": ""
        },
        "tabs": "1",
        "tabJiedan": "-1",
        "tabXuqiu": "-1",
        "body": "富文本内容",
        "dataList": [],
        "xuqiuDataList": [],
        "status": "",
        /** order_status【接单2拒单6】 **/ "order_status": "",
        "order_sn": "",
        "xuqiu_id": "",
        /** content【温馨提示】 **/ "content": "",
        "daren_id": "2"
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
      this.changeTabFunc()
      this.getna41568f1b6f87Func()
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
      //陪玩师服务订单列表
      getep8340eb0b098dFunc() {
        this.minixPagingListsApi = global.apiUrls.post68340eb0b098d;
        this.pageingListApiMethod = 'get';
        this.allowOnloadGetList = false;
        this.pagingListPostDataContent = {
          order_status: this.tabJiedan,
          freeexpertlist_id: this.daren_id
        }
        this.listData = [];
        this.dataList = this.listData;
        this.pagingListToggle();

      },
      //切换tab
      changeTabFunc() {
        if (this.tabs == '1') {
          this.getep8340eb0b098dFunc()
        } else {
          this.getXuqiuListFunc()
        }
      },
      //达人需求订单列表
      getXuqiuListFunc() {
        this.minixPagingListsApi = global.apiUrls.post68512ff0e99ae;
        this.pageingListApiMethod = 'get';
        this.allowOnloadGetList = false;
        this.pagingListPostDataContent = {
          order_status: this.tabXuqiu
        }
        this.listData = [];
        this.xuqiuDataList = this.listData;
        this.pagingListToggle();

      },
      //打开弹窗
      openPoupFunc(type, order_sn, order_status) {
        this.order_sn = order_sn;
        if (type == '1') {
          this.order_status = order_status;
          this.popupShow1749524102073 = true;
        } else if (type == '2') {
          this.order_status = order_status;
          this.popupShow1749524133605 = true;
        } else if (type == '3') {
          this.popupShow1749524082479 = true;
        } else if (type == '4') {
          this.popupShow1749523938125 = true;
        } else {

        }
      },
      //陪玩师接单/拒单按钮
      async getnb83432700d3c0Func() {
        //请求方法
        //数据验证


        let data683432700d3c0 = await this.$api.dbPost(global.apiUrls.post683432700d3c0, {
          order_sn: this.order_sn,
          order_status: this.order_status
        });
        if (!data683432700d3c0) return
        if (data683432700d3c0.data.code != 1) {
          this.$message.info(data683432700d3c0.data.msg);
          return
        }
        let info683432700d3c0 = data683432700d3c0.data;


        if (this.order_status == '2') {
          this.popupShow1749524102073 = false;
          this.popupShow1749797315151 = true;
        } else {
          this.popupShow1749524133605 = false;
          uni.showToast({
            title: this.$t('已拒绝'),
            mask: true,
            icon: 'none',
            duration: 1500
          });
        }
        setTimeout(() => {
          this.getep8340eb0b098dFunc()
        }, 500)
      },
      //服务订单--开始服务
      async getxi8343cfdb994fFunc() {
        //请求方法
        //数据验证


        let data68343cfdb994f = await this.$api.dbPost(global.apiUrls.post68343cfdb994f, {
          order_sn: this.order_sn
        });
        if (!data68343cfdb994f) return
        if (data68343cfdb994f.data.code != 1) {
          this.$message.info(data68343cfdb994f.data.msg);
          return
        }
        let info68343cfdb994f = data68343cfdb994f.data;


        this.popupShow1749524082479 = false;
        this.getep8340eb0b098dFunc()
      },
      //删除订单
      async getrn85377d38fc6fFunc() {
        //请求方法
        //数据验证


        let data685377d38fc6f = await this.$api.dbPost(global.apiUrls.post685377d38fc6f, {
          order_sn: this.order_sn,
          is_expert: '1'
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
          this.getep8340eb0b098dFunc()
        }, 500)
      },
      //打开需求订单弹窗
      openXuqiuPopupFunc(aid, type) {
        this.xuqiu_id = aid;
        if (type == '1') {
          this.popupShow1749522287368 = true;
        } else {
          this.popupShow1749523938125 = true;
        }
      },
      //定制单--删除订单
      async getdx854d426afe5eFunc() {
        //请求方法
        //数据验证


        let data6854d426afe5e = await this.$api.dbPost(global.apiUrls.post6854d426afe5e, {
          aid: this.xuqiu_id,
          is_expert: '1'
        });
        if (!data6854d426afe5e) return
        if (data6854d426afe5e.data.code != 1) {
          this.$message.info(data6854d426afe5e.data.msg);
          return
        }
        let info6854d426afe5e = data6854d426afe5e.data;


        this.popupShow1749523938125 = false;
        this.getXuqiuListFunc()
      },
      //服务订单删除还是需求订单删除
      getDeleteFunc() {
        if (this.tabs == '1') {
          this.getrn85377d38fc6fFunc()
        } else {
          this.getdx854d426afe5eFunc()
        }
      },
      //取消定制报名
      async getqx85531068a4acFunc() {
        //请求方法
        //数据验证


        let data685531068a4ac = await this.$api.dbPost(global.apiUrls.post685531068a4ac, {
          freecustomizedorder_id: this.xuqiu_id,
          freeexpertlist_id: this.daren_id
        });
        if (!data685531068a4ac) return
        if (data685531068a4ac.data.code != 1) {
          this.$message.info(data685531068a4ac.data.msg);
          return
        }
        let info685531068a4ac = data685531068a4ac.data;


        this.popupShow1749522287368 = false;
        this.getXuqiuListFunc()
      },
      //系统文章--获取系统单页内容
      async getna41568f1b6f87Func() {
        //请求方法
        //数据验证


        let datacontent = await this.$api.get(global.apiUrls.post641568f1b6f87, {
          column_id: '29'
        });

        if (datacontent.data.code != 1) {
          this.$message.info(datacontent.data.msg);
          return
        }
        let infocontent = datacontent.data;
        this.content = infocontent.data.content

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

    .orderList_fd7_0_ijjj {
      background: #FFFFFF;
      width: 540rpx;
      border-radius: 24rpx;
      padding: 28rpx 32rpx 45rpx 32rpx;

      .orderList_fd7_0_c0_ijjj {
        color: #333333;
        font-size: 32rpx;
        font-weight: 500;
        margin: 0rpx 0rpx 16rpx 0rpx;
      }

      .orderList_fd7_0_c1_ijjj {
        touch-action: none;
        width: 100%;
        height: 350rpx;
      }
    }

    .orderList_fd7_1_ijjj {
      width: 56rpx;
      height: 56rpx;
      border-radius: 0rpx;
      margin: 48rpx 0rpx 0rpx 0rpx;
    }

    .orderList_flex_6_ijjj {
      background: #fff;
      width: 540rpx;
      border-radius: 24rpx;

      .orderList_fd6_0_ijjj {
        color: #333333;
        font-size: 32rpx;
        font-weight: 500;
        margin: 40rpx 0rpx 0rpx 0rpx;
      }

      .orderList_fd6_1_ijjj {
        line-height: 52rpx;
        font-size: 32rpx;
        font-weight: 400;
        color: #333333;
        margin: 45rpx 32rpx 0rpx 32rpx;
        text-align: center;
      }

      .orderList_fd6_2_ijjj {
        margin: 56rpx 0rpx 0rpx 0rpx;

        .orderList_fd6_2_c0_ijjj {
          line-height: 94rpx;
          border-radius: 0rpx 0rpx 0rpx 24rpx;
          font-size: 32rpx;
          background: #fff;
          color: #999999;
          border-top: 1px solid #eee;
          font-weight: 500;
          width: 270rpx;
        }

        .orderList_fd6_2_c1_ijjj {
          line-height: 94rpx;
          border-radius: 0rpx 0rpx 24rpx 0rpx;
          font-size: 32rpx;
          background: #fff;
          color: #1B8BFA;
          border-top: 1px solid #eee;
          border-left: 1px solid #eee;
          font-weight: 500;
          width: 270rpx;
        }
      }
    }

    .orderList_flex_5_ijjj {
      background: #fff;
      width: 540rpx;
      border-radius: 24rpx;

      .orderList_fd5_0_ijjj {
        color: #212121;
        font-size: 36rpx;
        font-weight: 500;
        margin: 45rpx 0rpx 0rpx 0rpx;
      }

      .orderList_fd5_1_ijjj {
        line-height: 52rpx;
        font-size: 32rpx;
        font-weight: 400;
        color: #777777;
        margin: 30rpx 32rpx 0rpx 32rpx;
        text-align: center;
      }

      .orderList_fd5_2_ijjj {
        margin: 56rpx 0rpx 0rpx 0rpx;

        .orderList_fd5_2_c0_ijjj {
          line-height: 94rpx;
          border-radius: 0rpx 0rpx 0rpx 24rpx;
          font-size: 32rpx;
          background: #fff;
          color: #999999;
          border-top: 1px solid #eee;
          font-weight: 400;
          width: 270rpx;
        }

        .orderList_fd5_2_c1_ijjj {
          line-height: 94rpx;
          border-radius: 0rpx 0rpx 24rpx 0rpx;
          font-size: 32rpx;
          background: #fff;
          color: #1B8BFA;
          border-top: 1px solid #eee;
          border-left: 1px solid #eee;
          font-weight: 500;
          width: 270rpx;
        }
      }
    }

    .orderList_flex_4_ijjj {
      background: #fff;
      width: 540rpx;
      border-radius: 24rpx;

      .orderList_fd4_0_ijjj {
        line-height: 52rpx;
        font-size: 30rpx;
        font-weight: 500;
        color: #333333;
        margin: 89rpx 32rpx 0rpx 32rpx;
        text-align: center;
      }

      .orderList_fd4_1_ijjj {
        margin: 74rpx 0rpx 0rpx 0rpx;

        .orderList_fd4_1_c0_ijjj {
          line-height: 94rpx;
          border-radius: 0rpx 0rpx 0rpx 24rpx;
          font-size: 32rpx;
          background: #FFFFFF;
          color: #999999;
          border-top: 1px solid #eee;
          font-weight: 400;
          width: 270rpx;
        }

        .orderList_fd4_1_c1_ijjj {
          line-height: 94rpx;
          border-radius: 0rpx 0rpx 24rpx 0rpx;
          font-size: 32rpx;
          background: #FFFFFF;
          color: #8262F6;
          border-top: 1px solid #eee;
          border-left: 1px solid #eee;
          font-weight: 500;
          width: 270rpx;
        }
      }
    }

    .orderList_flex_3_ijjj {
      background: #fff;
      width: 540rpx;
      border-radius: 24rpx;

      .orderList_fd3_0_ijjj {
        color: #333333;
        font-size: 32rpx;
        font-weight: 500;
        margin: 40rpx 0rpx 0rpx 0rpx;
      }

      .orderList_fd3_1_ijjj {
        line-height: 52rpx;
        font-size: 32rpx;
        font-weight: 400;
        color: #333333;
        margin: 32rpx 32rpx 0rpx 32rpx;
        text-align: center;
      }

      .orderList_fd3_2_ijjj {
        margin: 32rpx 0rpx 0rpx 0rpx;

        .orderList_fd3_2_c0_ijjj {
          line-height: 94rpx;
          border-radius: 0rpx 0rpx 0rpx 24rpx;
          font-size: 32rpx;
          background: #fff;
          color: #999999;
          border-top: 1px solid #eee;
          font-weight: 500;
          width: 270rpx;
        }

        .orderList_fd3_2_c1_ijjj {
          line-height: 94rpx;
          font-size: 32rpx;
          background: #FFFFFF;
          color: #1B8BFA;
          border-top: 1px solid #eee;
          border-left: 1px solid #eee;
          font-weight: 500;
          width: 270rpx;
          border-radius: 0rpx 0rpx 24rpx 0rpx;
        }
      }
    }

    .orderList_flex_2_ijjj {
      background: #fff;
      width: 540rpx;
      border-radius: 24rpx;

      .orderList_fd2_0_ijjj {
        color: #333333;
        font-size: 32rpx;
        font-weight: 500;
        margin: 40rpx 0rpx 0rpx 0rpx;
      }

      .orderList_fd2_1_ijjj {
        line-height: 52rpx;
        font-size: 32rpx;
        font-weight: 400;
        color: #333333;
        margin: 45rpx 32rpx 0rpx 32rpx;
        text-align: center;
      }

      .orderList_fd2_2_ijjj {
        margin: 32rpx 0rpx 0rpx 0rpx;

        .orderList_fd2_2_c0_ijjj {
          line-height: 94rpx;
          border-radius: 0rpx 0rpx 0rpx 24rpx;
          font-size: 32rpx;
          background: #fff;
          color: #999999;
          border-top: 1px solid #eee;
          font-weight: 500;
          width: 270rpx;
        }

        .orderList_fd2_2_c1_ijjj {
          line-height: 94rpx;
          border-radius: 0rpx 0rpx 24rpx 0rpx;
          font-size: 32rpx;
          background: #fff;
          color: #1B8BFA;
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

    .orderList_linefd1_0_c0_ijjj {
      width: 40rpx;
      height: 6rpx;
      top: 80rpx;
      background: #1C9AFB;
      background-size: 100% auto !important;
      border-radius: 3rpx;
    }

    .orderList_fd1_0_c1_ijjj {
      padding: 24rpx;

      .orderList_fd1_0_c1_c0_ijjj {
        background: #FFFFFF;
        background-size: 100% auto;
        border-radius: 16rpx;
        padding: 24rpx 30rpx 24rpx 30rpx;
        margin: 0rpx 0rpx 24rpx 0rpx;

        .orderList_fd1_0_c1_c0_c0_ijjj {
          margin: 0rpx 0rpx 32rpx 0rpx;

          .orderList_fd1_0_c1_c0_c0_c0_ijjj {
            color: #666666;
            font-size: 28rpx;
            font-weight: 500;
          }

          .orderList_fd1_0_c1_c0_c0_c1_c0_ijjj {
            color: #1B8BFA;
            font-size: 28rpx;
            font-weight: 500;
          }
        }

        .orderList_fd1_0_c1_c0_c1_ijjj {
          padding: 0rpx 0rpx 32rpx 0rpx;
          border-bottom: 1px solid #eee;

          .orderList_fd1_0_c1_c0_c1_c0_ijjj {
            width: 164rpx;
            height: 164rpx;
            border-radius: 24rpx;
            margin: 0rpx 24rpx 0rpx 0rpx;
          }

          .orderList_fd1_0_c1_c0_c1_c1_c0_c0_ijjj {
            color: #212121;
            font-size: 32rpx;
            font-weight: 500;
            -webkit-line-clamp: 1;
            overflow: hidden;
            text-overflow: ellipsis;
            display: -webkit-box;
            -webkit-box-orient: vertical;
          }

          .orderList_fd1_0_c1_c0_c1_c1_c1_ijjj {
            margin: 8rpx 0rpx 16rpx 0rpx;


          }
          .orderList_fd1_0_c1_c0_c1_c1_c1_c0_c0_ijjj {
            width: 20rpx;
            height: 20rpx;
            border-radius: 0rpx;
            margin: 0rpx 10rpx 0rpx 0rpx;
          }

          .orderList_fd1_0_c1_c0_c1_c1_c2_c0_ijjj {
            color: #212121;
            font-size: 24rpx;
            font-weight: 400;

            .orderList_fd1_0_c1_c0_c1_c1_c2_c0_c1_ijjj {
              width: 28rpx;
              height: 28rpx;
              border-radius: 0rpx;
              margin: 0rpx 8rpx 0rpx 8rpx;
            }

            .orderList_fd1_0_c1_c0_c1_c1_c2_c0_c2_ijjj {
              color: #110B22;
              font-size: 22rpx;
              font-weight: 400;
            }
          }
        }

        .orderList_fd1_0_c1_c0_c2_ijjj {
          margin: 32rpx 0rpx 0rpx 0rpx;

          .orderList_fd1_0_c1_c0_c2_c0_c0_ijjj {
            color: #333333;
            font-size: 24rpx;
            font-weight: 400;
            margin: 0rpx 12rpx 0rpx 0rpx;
          }

          .orderList_fd1_0_c1_c0_c2_c0_c2_ijjj {
            width: 28rpx;
            height: 28rpx;
            border-radius: 0rpx;
            margin: 0rpx 0rpx 0rpx 6rpx;
          }
        }
      }
    }
    .orderList_fd1_0_c1_c0_c1_c1_c1_c0_ijjj {
      padding: 0rpx 16rpx 0rpx 16rpx;
      border-radius: 8rpx;
      background: rgba(24, 36, 59, 1);
      background-size: 100% auto;



      .orderList_fd1_0_c1_c0_c1_c1_c1_c0_c1_ijjj {
        color: rgba(255, 255, 255, 1);
        font-size: 22rpx;
      }
    }

    .orderList_fd1_0_c1_c0_c0_c0_c1_ijjj {
      margin: 0rpx 0rpx 0rpx 10rpx;
    }

    .orderList_fd1_0_c1_c0_c0_c1_c0_1_ijjj {
      color: rgba(27, 139, 250, 1);
      font-size: 28rpx;
      font-weight: 500;
    }

    .orderList_fd1_0_c1_c0_c1_c1_c2_c0_c0_ijjj {
      color: #FE6718;
      font-size: 36rpx;
      font-weight: 700;
    }

    .orderList_fd1_0_c1_c0_c2_c1_c0_ijjj {
      border-radius: 28rpx 28rpx 28rpx 28rpx;
      width: 156rpx;
      line-height: 52rpx;
      font-size: 24rpx;
      background: #F6F6F6;
      color: #666666;
      height: 56rpx;
      font-weight: 500;
      margin: 0rpx 0rpx 0rpx 24rpx;
      border: 1px solid rgba(191, 191, 191, 1);
    }

    .orderList_fd1_0_c1_c0_c2_c1_c1_ijjj {
      border-radius: 28rpx 28rpx 28rpx 28rpx;
      width: 156rpx;
      line-height: 56rpx;
      font-size: 24rpx;
      background: #1C9AFB;
      color: #FFFFFF;
      height: 56rpx;
      font-weight: 500;
      margin: 0rpx 0rpx 0rpx 24rpx;
    }

    .orderList_flex_0_ijjj {
      width: 750rpx;
      height: 88rpx;
      overflow: hidden;
      z-index: 10;
      top: 0rpx;
      background: #fff;
      background-size: 100% auto !important;

      .orderList_fd0_0_ijjj {
        padding: 0rpx 32rpx 0rpx 32rpx;

        .orderList_fd0_0_c1_c0_ijjj {
          font-size: 36rpx;
          font-weight: 700;
          color: #333333;
          line-height: 50rpx;
        }
      }
    }

    .orderList_fd0_0_c0_ijjj {
      width: 120rpx;

      .orderList_fd0_0_c0_c0_ijjj {
        font-size: 36rpx;
        color: #333;
      }
    }
  }

  ::v-deep .orderList_fd7_0_c1_c0_ijjj {
    width: 100%;
    color: #999999;
    font-size: 28rpx;
  }

  ::v-deep .orderList_benbenTabsfd1_0_c0_ijjj {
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
