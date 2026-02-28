<template>
  <page-body>
    <view class="page">
      <!-- #ifndef H5 -->
      <view class="flex benben-position-layout flex flex-wrap align-center myShouyi_flex_0_ijjj"
        :style="{height:(88+StatusBarRpx)+'rpx',paddingTop:StatusBarRpx+'rpx', }">
        <view class='flex flex-wrap align-center justify-between flex-sub myShouyi_fd0_0_ijjj'>
          <view class='flex flex-wrap align-center myShouyi_fd0_0_c0_ijjj' @tap.stop="handleJumpDiy" data-type="back"
            data-url="1">
            <text class='fu-iconfont2  myShouyi_fd0_0_c0_c0_ijjj'>&#xE794;</text>
          </view>
          <view class='flex flex-wrap align-stretch justify-center'>
            <text class='myShouyi_fd0_0_c1_c0_ijjj'>{{$t('我的收益')}}</text>
          </view>
          <view class='flex flex-wrap align-center justify-end myShouyi_fd0_0_c0_ijjj'>
          </view>
        </view>

      </view>
      <view :style="{height: (88+StatusBarRpx)+'rpx'}"></view>
      <!-- #endif -->

      <!---flex布局flex布局开始-->
      <view class="flex flex-direction flex-wrap align-stretch benben-flex-layout">
        <view class='flex flex-direction flex-wrap align-stretch myShouyi_fd1_0_ijjj'>
          <view class='flex flex-direction flex-wrap align-stretch myShouyi_fd1_0_c0_ijjj'>
            <view class='flex flex-wrap align-center justify-between'>
              <view class='flex flex-direction flex-wrap align-start myShouyi_fd1_0_c0_c0_c0_ijjj'>
                <text class='myShouyi_fd1_0_c0_c0_c0_c0_ijjj'>{{$t('收益钻石')}}</text>
                <text class='myShouyi_fd1_0_c0_c0_c0_c1_ijjj'>{{dataInfo.withdrawal_money}}</text>
                <view class='flex flex-wrap align-center myShouyi_fd1_0_c0_c0_c0_c2_ijjj'>
                  <text>{{$t('冻结钻石')}}</text>
                  <text class='myShouyi_fd1_0_c0_c0_c0_c2_c1_ijjj'>{{dataInfo.freeze_money}}</text>
                  <image class='myShouyi_fd1_0_c0_c0_c0_c2_c2_ijjj' mode="aspectFit" :src='STATIC_URL+"397.png"'
                    @tap.stop="handleJumpDiy" data-type="navigateTo"
                    :data-url="`/pages/qbgl/amountFrozen/amountFrozen`"></image>
                </view>
              </view>
            </view>
            <view class='flex flex-wrap align-center justify-end myShouyi_fd1_0_c0_c1_ijjj'>
              <image class='myShouyi_fd1_0_c0_c1_c0_ijjj' mode="aspectFit" :src='STATIC_URL+"210.png"'
                @tap.stop="handleJumpDiy" data-type="navigateTo" :data-url="`/pages/qbgl/amountFrozen/amountFrozen`">
              </image>
              <button class='myShouyi_fd1_0_c0_c1_c1_ijjj' @tap.stop="popupShow1750322384766=true">{{$t('提现')}}</button>
            </view>
          </view>
        </view>
      </view>

      <!---flex布局flex布局结束-->
      <!---flex布局2flex布局开始-->
      <view class="flex flex-direction flex-wrap align-stretch benben-flex-layout myShouyi_flex_2_ijjj">
        <view class='flex flex-wrap align-center justify-between myShouyi_fd2_0_ijjj'>
          <view>
            <benben-flex-tabs class-text='myShouyi_benbenTabsfd2_0_c0_ijjj' v-model="tab" ref="benben_tabsfd2_0_c0"
              select-mark="benben_tabsfd2_0_c0" key="benben_tabsfd2_0_c0" :open-title-type='false' :open-sticky='false'
              :top='0' :is-show-content='false' :scrollspy='false' :tabs-info.sync="tabsInfofd2_0_c0"
              @change="getxl36dfee37deefFunc()">

              <scroll-view :throttle='false' @scroll="tabsInfofd2_0_c0.scrollX = $event.detail.scrollLeft"
                id="benben_tabsfd2_0_c0" class="benben-tabs" style="width:256rpx" :scroll-x="true"
                :scroll-left="tabsInfofd2_0_c0.moveX" scroll-with-animation="all .3s ease" :show-scrollbar='false'
                :enhanced="true">
                <view class="benben-tabs-content" id="benben_tabsfd2_0_c0-content">
                  <view id="benben_tabsfd2_0_c0-title" class="benben-tabs-title flex flex align-center justify-around">
                    <view :class="{ 'checkTitlefd2_0_c0_ijjj': tab == '0', 'flex flex-wrap align-center': true }"
                      @tap="tab = '0'" :id="`benben_tabsfd2_0_c0-title-item-${'0'}`">

                      <text>{{$t('全部')}}</text>

                    </view>
                    <view :class="{ 'checkTitlefd2_0_c0_ijjj': tab == '1', 'flex flex-wrap align-center': true }"
                      @tap="tab = '1'" :id="`benben_tabsfd2_0_c0-title-item-${'1'}`">

                      <text>{{$t('收入')}}</text>

                    </view>
                    <view :class="{ 'checkTitlefd2_0_c0_ijjj': tab == '2', 'flex flex-wrap align-center': true }"
                      @tap="tab = '2'" :id="`benben_tabsfd2_0_c0-title-item-${'2'}`">

                      <text>{{$t('支出')}}</text>

                    </view>
                  </view>
                  <view :style="{ left: tabsInfofd2_0_c0.lineleft, maxWidth: tabsInfofd2_0_c0.lineWidth ,}"
                    id="benben_tabsfd2_0_c0-line"
                    class="benben-tabs-line flex benben-flex-tabs-line myShouyi_linefd2_0_c0_ijjj"
                    :class="{'benben-tabs-line-active':tabsInfofd2_0_c0.isInit}"></view>
                </view>
              </scroll-view>

            </benben-flex-tabs>

          </view>
          <view class='flex flex-wrap align-center myShouyi_fd2_0_c1_ijjj' @tap.stop="pickerDiy1750320270173=true">
            <image class='myShouyi_fd2_0_c1_c0_ijjj' mode="aspectFit" :src='STATIC_URL+"303.png"'></image>
            <text class='myShouyi_fd2_0_c1_c1_ijjj' v-if=" time==''">{{$t('全部')}}</text><text
              class='myShouyi_fd2_0_c1_c1_1_ijjj' v-if=" time!=''">{{time}}</text>
          </view>
        </view>
        <template v-for='(item,key0) in dataList'>
          <view class='flex flex-wrap align-center justify-between myShouyi_fd2_1_ijjj' :key='key0'>
            <view class='flex flex-direction flex-wrap align-start'>
              <text class='myShouyi_fd2_1_c0_c0_ijjj'>{{item.remark}}</text>
              <text class='myShouyi_fd2_1_c0_c1_ijjj'>{{item.create_time}}</text>
            </view>
            <view class='flex flex-wrap align-center myShouyi_fd2_1_c1_ijjj' v-if=" item.money_type=='2'">
              <text>{{item.change_money}}</text>
            </view>
            <view class='flex flex-wrap align-center myShouyi_fd2_1_c2_ijjj' v-if=" item.money_type=='1'">
              <text>+</text>
              <text>{{item.change_money}}</text>
            </view>
          </view>
        </template>
        <fu-empty :pagingListLoadedAll="pagingListLoadedAll" :pagingListNoListData="pagingListNoListData"
          :listDataLength="listDataLength" :isLoadInit="isLoadInit"></fu-empty>
      </view>

      <!---flex布局2flex布局结束-->
      <!--筛选月份开始 -->
      <benben-picker class="" ref="benbenWritePickerCodepicker3" :visible.sync="pickerDiy1750320270173"
        :value.sync='time' @change="getxl36dfee37deefFunc()" mode='date' :picker-height='88' :current='true'
        :mask-show='true' fields='month' :timeout='true' start-year='1990-01-01' end-year='2050-12-31'>
        <template #picker-header>
          <view class='flex flex-wrap align-center justify-between myShouyi_picker3_0_ijjj'>
            <text class='myShouyi_picker3_0_c0_ijjj'
              @tap="$refs.benbenWritePickerCodepicker3.cancel()">{{$t('取消')}}</text>
            <text></text>
            <text class='myShouyi_picker3_0_c2_ijjj'
              @tap="$refs.benbenWritePickerCodepicker3.pickerConfirm()">{{$t('确定')}}</text>
          </view>
        </template>
      </benben-picker>
      <!--筛选月份结束 -->
      <benben-popup v-model="popupShow1750322384766" :mask="true" :mask-close-able="true" mode='bottom' :z-index='999'>
        <!---flex布局3flex布局开始-->
        <view class="flex benben-flex-layout flex-wrap align-center">
          <view class='flex flex-direction flex-wrap align-stretch myShouyi_fd4_0_ijjj'>
            <view class='flex flex-wrap align-center justify-center myShouyi_fd4_0_c0_ijjj'>
              <text class='myShouyi_fd4_0_c0_c0_ijjj'>{{$t('钻石提现')}}</text>
              <image class='myShouyi_fd4_0_c0_c1_ijjj' mode="aspectFit" :src='STATIC_URL+"377.png"'
                @tap.stop="popupShow1750322384766=false"></image>
            </view>
            <view class='flex flex-wrap align-center justify-between myShouyi_fd4_0_c1_ijjj'>
              <text class='myShouyi_fd4_0_c1_c0_ijjj'>{{$t('1钻石=￥1，必须是正整数')}}</text>
              <text class='myShouyi_fd4_0_c1_c1_ijjj' @tap.stop="handleJumpDiy" data-type="navigateTo"
                :data-url="`/pages/qbgl/withdrawalDetail/withdrawalDetail`">{{$t('提现记录')}}</text>
            </view>
            <view class='flex flex-direction flex-wrap align-stretch myShouyi_fd4_0_c2_ijjj'>
              <view class='flex flex-wrap align-center myShouyi_fd4_0_c1_ijjj'>
                <text class='myShouyi_fd4_0_c2_c0_c0_ijjj'>{{$t('请输入需要提现的钻石')}}</text>
              </view>
              <view class='flex flex-wrap align-center myShouyi_fd4_0_c2_c1_ijjj'>
                <image class='myShouyi_fd4_0_c2_c1_c0_ijjj' mode="aspectFit" :src='STATIC_URL+"345.png"'></image>
                <benben-input class='myShouyi_fd4_0_c2_c1_c1_ijjj' type="number"
                  :placeholder="`当前可提现钻石${dataInfo.withdrawal_money}`" confirm-type="done" :maxlength="-1"
                  :adjust-position='true' placeholder-style="color:rgba(211, 212, 220, 1);font-size:40rpx"
                  v-model="cash_fee" />
              </view>
              <view class='flex flex-wrap align-center justify-between'>
                <view class='flex flex-wrap align-center myShouyi_fd4_0_c2_c2_c0_ijjj' v-if=" isShow===true">
                  <text>{{$t('钻石不足')}}</text>
                  <text>{{dataInfo.withdrawal_money}}</text>
                  <text>{{$t('，无法兑换')}}</text>
                </view>
              </view>
            </view>
            <view class='flex flex-wrap align-center justify-between myShouyi_fd4_0_c1_ijjj'>
              <view class='flex flex-wrap align-center'>
                <text class='myShouyi_fd4_0_c3_c0_c0_ijjj'>{{$t('说明：提现收取')}}</text>
                <text class='myShouyi_fd4_0_c3_c0_c0_ijjj'>{{introData.withdrawal_fee}}</text>
                <text class='myShouyi_fd4_0_c3_c0_c0_ijjj'>{{$t('%的手续费')}}</text>
                <image class='myShouyi_fd4_0_c3_c0_c3_ijjj' mode="aspectFit" :src='STATIC_URL+"208.png"'></image>
              </view>
            </view>
            <view class='flex flex-wrap align-center myShouyi_fd4_0_c1_ijjj'>
              <text class='myShouyi_fd4_0_c0_c0_ijjj'>{{$t('提现账户')}}</text>
            </view>
            <view class='flex flex-wrap align-center justify-between myShouyi_fd4_0_c5_ijjj'>
              <view class='flex flex-wrap align-center'>
                <image class='myShouyi_fd4_0_c5_c0_c0_ijjj' mode="aspectFit" :src='STATIC_URL+"294.png"'></image>
                <text class='myShouyi_fd4_0_c5_c0_c1_ijjj'>{{$t('微信')}}</text>
              </view>
              <image class='myShouyi_fd4_0_c5_c1_ijjj' mode="aspectFit" :src='STATIC_URL+"326.png"'></image>
            </view>
            <button class='myShouyi_fd4_0_c6_ijjj' @tap.stop="geter36e4ff0626efFunc()">{{$t('立即提现')}}</button>
            <view class='flex flex-wrap align-center justify-center myShouyi_fd4_0_c7_ijjj'>
              <benben-flex-switch-new class-text='flex flex' v-model="isSelect" :disabled='false' :auto='true'>
                <template v-slot:checked>

                  <view class='flex flex position-relative align-center'>
                    <image class='myShouyi_checkfd4_0_c7_c0_c0_c0_ijjj' mode="aspectFit" :src='STATIC_URL+"326.png"'>
                    </image>
                  </view>

                </template>
                <template v-slot:unchecked>

                  <view class='flex flex position-relative justify-end align-center'>
                    <image class='myShouyi_noCheckfd4_0_c7_c0_c1_c0_ijjj' mode="aspectFit" :src='STATIC_URL+"66.png"'>
                    </image>
                  </view>

                </template>
              </benben-flex-switch-new>
              <text class='myShouyi_fd4_0_c7_c1_ijjj'>{{$t('已阅读并同意')}}</text>
              <text @tap.stop="handleJumpDiy" data-type="navigateTo"
                :data-url="`/pages/dlzc/agreements/agreements?type=30`">{{$t('《用户提现协议》')}}</text>
            </view>
          </view>
        </view>

        <!---flex布局3flex布局结束-->

      </benben-popup>
      <benben-popup v-model="popupShow1750644367859" :mask="true" :mask-close-able="false" mode='center'>
        <!---删除弹窗flex布局开始-->
        <view class="flex flex-direction flex-wrap align-center myShouyi_flex_5_ijjj">
          <text class='myShouyi_fd5_0_ijjj'>{{$t('提示')}}</text>
          <text class='myShouyi_fd5_1_ijjj'>{{$t('还未设置提现账户')}}</text>
          <view class='flex flex-wrap align-center myShouyi_fd5_2_ijjj'>
            <button class='myShouyi_fd5_2_c0_ijjj' @tap.stop="popupShow1750644367859=false">{{$t('取消')}}</button>
            <button class='myShouyi_fd5_2_c1_ijjj' @tap.stop="goSetFunc()">{{$t('去设置')}}</button>
          </view>
        </view>

        <!---删除弹窗flex布局结束-->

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
        "popupShow1750644367859": false,
        "popupShow1750322384766": false,
        "pickerDiy1750320270173": false,
        "tabsInfofd2_0_c0": {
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
        "tab": "0",
        "time": "",
        /** user_id【用户id】
         *   create_time【创建时间】
         *   discounts_money【自购省总额】
         *   share_money【分享赚总额】
         *   withdrawal_money【可提现金额】
         *   total_order_commission_money【产生佣金订单累计总金额】
         *   commission【分销佣金】
         *   count_score【累计获取积分】
         *   score【会员积分】
         *   empirical【成长值】
         *   total_revenue_virtual_money【总收入虚拟币】
         *   total_revenue_money【总收入金额】
         *   total_consumption_virtual_money【总消费虚拟币】
         *   total_consumption_money【总消费金额】
         *   freeze_money【冻结金额】
         *   user_money【会员余额】
         *   aid【ID】 **/
        "dataInfo": {
          "aid": "",
          "user_money": "",
          "freeze_money": "",
          "total_consumption_money": "",
          "total_consumption_virtual_money": "",
          "total_revenue_money": "",
          "total_revenue_virtual_money": "",
          "empirical": "",
          "score": "",
          "count_score": "",
          "commission": "",
          "total_order_commission_money": "",
          "withdrawal_money": "",
          "share_money": "",
          "discounts_money": "",
          "create_time": "",
          "user_id": ""
        },
        "dataList": [],
        "isSelect": false,
        /** tiixan_money【提现金额】 **/ "tiixan_money": "",
        /** member_id【企业id】
         *   is_del【是否删除】
         *   sort【排序】
         *   status【状态】
         *   create_time【创建时间】
         *   update_time【更新时间】
         *   create_id【创建人】
         *   aid【ID】
         *   grade_equity【等级权益】
         *   withdrawal_fee【提现手续费】
         *   threshold【门槛】
         *   upgrade_conditions【升级条件】
         *   title【称号】
         *   level【等级】 **/
        "introData": {
          "level": "",
          "title": "",
          "upgrade_conditions": "",
          "threshold": "",
          "withdrawal_fee": "",
          "grade_equity": "",
          "aid": "",
          "create_id": "",
          "update_time": "",
          "create_time": "",
          "status": "",
          "sort": "",
          "is_del": "",
          "member_id": ""
        },
        "isShow": false,
        /** cash_fee【提现金额】 **/ "cash_fee": "",
        /** remark【备注】
         *   bank_address【开户行】
         *   bank_name【银行名称】
         *   qrcode_url【收款二维码图片】
         *   account【提现账户】
         *   real_name【真实姓名】
         *   status【状态】
         *   update_time【更新时间】
         *   create_time【创建时间】
         *   is_default【设为默认】
         *   aid【ID】 **/
        "tixianInfo": {
          "aid": "",
          "is_default": "",
          "create_time": "",
          "update_time": "",
          "status": "",
          "real_name": "",
          "account": "",
          "qrcode_url": "",
          "bank_name": "",
          "bank_address": "",
          "remark": ""
        }
      };
    },
    computed: {

    },
    watch: {},
    onLoad(options) {
      this.getuy36d04052bb00Func()
      this.getxl36dfee37deefFunc()
      this.getim85612df4afb6Func()
      this.getch36cbb376d5d8Func()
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
      //钱包-钱包主页
      async getuy36d04052bb00Func() {
        //请求方法
        //数据验证


        let datadataInfo = await this.$api.get(global.apiUrls.post636d04052bb00, {

        });

        if (datadataInfo.data.code != 1) {
          this.$message.info(datadataInfo.data.msg);
          return
        }
        let infodataInfo = datadataInfo.data;
        this.dataInfo = infodataInfo.data

      },
      //钱包-余额明细
      getxl36dfee37deefFunc() {
        this.minixPagingListsApi = global.apiUrls.post636dfee37deef;
        this.pageingListApiMethod = 'get';
        this.allowOnloadGetList = false;
        this.pagingListPostDataContent = {
          money_type: this.tab,
          end_time: this.time,
          is_daren: 1
        }
        this.listData = [];
        this.dataList = this.listData;
        this.pagingListToggle();

      },
      //提现
      goTixianFunc() {
        if (!validate(this.tiixan_money, 'require')) {
          this.$message.info(this.$t('请输入提现金额'));
          return false;
        }
        if (this.isSelect === false) {
          this.$message.info(this.$t('请阅读并同意《用户提现协议》'));
          return false;
        }
        this.popupShow1750322384766 = false;
        this.$urouter.navigateTo(`/pages/qbgl/tixianSuccess/tixianSuccess`);
      },
      //查询陪玩师等级详情
      async getim85612df4afb6Func() {
        //请求方法
        //数据验证


        let dataintroData = await this.$api.get(global.apiUrls.post685612df4afb6, {

        });

        if (dataintroData.data.code != 1) {
          this.$message.info(dataintroData.data.msg);
          return
        }
        let infointroData = dataintroData.data;
        this.introData = infointroData.data

      },
      //钱包-提现
      async geter36e4ff0626efFunc() {
        if (!validate(this.cash_fee, 'require')) {
          this.$message.info(this.$t('请输入提现金额'));
          return false;
        }
        if (Number(this.cash_fee) > Number(this.dataInfo.withdrawal_money)) {
          this.cash_fee = ''
          this.isShow = true
          return false
        }
        console.log('2222', this.tixianInfo.real_name)

        console.log('2222', this.tixianInfo)
        if (!this.tixianInfo && !this.tixianInfo.real_name) {
          this.popupShow1750644367859 = true
          return false
        }

        if (this.isSelect === false) {
          this.$message.info(this.$t('请先阅读并同意《用户提现协议》'));
          return false;
        }
        //请求方法
        //数据验证


        let data636e4ff0626ef = await this.$api.post(global.apiUrls.post636e4ff0626ef, {
          account_type: 'wx',
          cash_fee: this.cash_fee
        });

        if (data636e4ff0626ef.data.code != 1) {
          this.$message.info(data636e4ff0626ef.data.msg);
          return
        }
        let info636e4ff0626ef = data636e4ff0626ef.data;


        this.cash_fee = '';
        this.popupShow1750322384766 = false;
        this.getuy36d04052bb00Func()
        this.getxl36dfee37deefFunc()
        this.$urouter.navigateTo(`/pages/qbgl/tixianSuccess/tixianSuccess`);
      },
      //钱包-查询提现账户
      async getch36cbb376d5d8Func() {
        //请求方法
        //数据验证


        let datatixianInfo = await this.$api.get(global.apiUrls.post636cbb376d5d8, {
          account_type: 'wx'
        });

        if (datatixianInfo.data.code != 1) {
          this.$message.info(datatixianInfo.data.msg);
          return
        }
        let infotixianInfo = datatixianInfo.data;
        this.tixianInfo = infotixianInfo.data

      },
      //去设置提现账户
      goSetFunc() {
        this.popupShow1750644367859 = false;
        this.$urouter.navigateTo(`/pages/qbgl/bindAccount/bindAccount`);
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
    background: url(image-path('378.png')) no-repeat;
    background-size: 100% auto;

    .myShouyi_flex_5_ijjj {
      background: #fff;
      width: 540rpx;
      border-radius: 24rpx;

      .myShouyi_fd5_0_ijjj {
        font-size: 36rpx;
        font-weight: 700;
        line-height: 32rpx;
        color: #333333;
        margin: 40rpx 0rpx 40rpx 0rpx;
      }

      .myShouyi_fd5_1_ijjj {
        line-height: 52rpx;
        font-size: 32rpx;
        font-weight: 400;
        color: #333333;
        margin: 0rpx 32rpx 0rpx 32rpx;
        text-align: center;
      }

      .myShouyi_fd5_2_ijjj {
        margin: 60rpx 0rpx 0rpx 0rpx;

        .myShouyi_fd5_2_c0_ijjj {
          line-height: 94rpx;
          border-radius: 0rpx 0rpx 0rpx 24rpx;
          font-size: 32rpx;
          background: #fff;
          color: rgba(153, 153, 153, 1);
          border-top: 1px solid #eee;
          font-weight: 400;
          width: 270rpx;
        }

        .myShouyi_fd5_2_c1_ijjj {
          line-height: 94rpx;
          border-radius: 0rpx 0rpx 24rpx 0rpx;
          font-size: 32rpx;
          background: #fff;
          color: rgba(27, 139, 250, 1);
          border-top: 1px solid #eee;
          border-left: 1px solid #eee;
          font-weight: 500;
          width: 270rpx;
        }
      }
    }

    .myShouyi_fd4_0_ijjj {
      width: 100%;
      background: #FFFFFF;
      background-size: 100% auto;
      border-radius: 24rpx 24rpx 0rpx 0rpx;
      padding: 38rpx 30rpx 65rpx 30rpx;

      .myShouyi_fd4_0_c0_ijjj {
        position: relative;
        margin: 0rpx 0rpx 40rpx 0rpx;

        .myShouyi_fd4_0_c0_c1_ijjj {
          width: 32rpx;
          height: 32rpx;
          border-radius: 0rpx;
          position: absolute;
          right: 0rpx;
          top: 0rpx;
        }
      }

      .myShouyi_fd4_0_c2_ijjj {
        background: #FAFAFA;
        background-size: 100% auto;
        border-radius: 24rpx;
        padding: 24rpx;
        margin: 0rpx 0rpx 15rpx 0rpx;

        .myShouyi_fd4_0_c2_c1_ijjj {
          padding: 0rpx 0rpx 32rpx 0rpx;
          border-bottom: 1px solid #eee;

          .myShouyi_fd4_0_c2_c1_c0_ijjj {
            width: 36rpx;
            height: 36rpx;
            border-radius: 0rpx;
            margin: 0rpx 24rpx 0rpx 0rpx;
          }

          .myShouyi_fd4_0_c2_c1_c1_ijjj {
            font-size: 40rpx;
            color: #333;
          }
        }

        .myShouyi_fd4_0_c2_c2_c0_ijjj {
          color: #FF8822;
          font-size: 20rpx;
          font-weight: 400;
        }
      }

      .myShouyi_fd4_0_c5_ijjj {
        margin: 0rpx 0rpx 51rpx 0rpx;

        .myShouyi_fd4_0_c5_c0_c0_ijjj {
          width: 56rpx;
          height: 56rpx;
          border-radius: 0rpx;
          margin: 0rpx 24rpx 0rpx 0rpx;
        }

        .myShouyi_fd4_0_c5_c0_c1_ijjj {
          color: #333333;
          font-size: 32rpx;
          font-weight: 400;
        }

        .myShouyi_fd4_0_c5_c1_ijjj {
          width: 36rpx;
          height: 36rpx;
          border-radius: 0rpx;
        }
      }

      .myShouyi_fd4_0_c6_ijjj {
        border-radius: 44rpx;
        width: 690rpx;
        line-height: 88rpx;
        font-size: 28rpx;
        background: #1B8BFA;
        color: #FFFFFF;
        height: 88rpx;
        font-weight: 500;
      }

      .myShouyi_fd4_0_c7_ijjj {
        color: rgba(27, 139, 250, 1);
        font-size: 22rpx;
        font-weight: 400;
        margin: 33rpx 0rpx 0rpx 0rpx;

        .myShouyi_checkfd4_0_c7_c0_c0_c0_ijjj {
          width: 24rpx;
          height: 24rpx;
          border-radius: 24rpx 24rpx 24rpx 24rpx;
        }

        .myShouyi_noCheckfd4_0_c7_c0_c1_c0_ijjj {
          border-radius: 24rpx 24rpx 24rpx 24rpx;
          width: 24rpx;
          height: 24rpx;
        }

        .myShouyi_fd4_0_c7_c1_ijjj {
          color: rgba(161, 161, 161, 1);
          margin: 0rpx 0rpx 0rpx 8rpx;
        }
      }
    }

    .myShouyi_fd4_0_c0_c0_ijjj {
      color: #212121;
      font-size: 28rpx;
      font-weight: 500;
    }

    .myShouyi_fd4_0_c1_ijjj {
      margin: 0rpx 0rpx 32rpx 0rpx;

      .myShouyi_fd4_0_c1_c0_ijjj {
        color: #A1A1A1;
        font-size: 24rpx;
        font-weight: 400;
      }

      .myShouyi_fd4_0_c1_c1_ijjj {
        color: #1B8BFA;
        font-size: 24rpx;
        font-weight: 400;
      }
    }

    .myShouyi_fd4_0_c2_c0_c0_ijjj {
      color: #212121;
      font-size: 28rpx;
      font-weight: 400;
    }

    .myShouyi_fd4_0_c3_c0_c0_ijjj {
      color: #777777;
      font-size: 24rpx;
      font-weight: 400;
    }

    .myShouyi_fd4_0_c3_c0_c3_ijjj {
      width: 21rpx;
      height: 21rpx;
      border-radius: 0rpx;
      margin: 0rpx 0rpx 0rpx 10rpx;
    }

    .myShouyi_picker3_0_ijjj {
      padding: 0rpx 32rpx 0rpx 32rpx;
      line-height: 88rpx;
      border-radius: 25rpx 25rpx 0rpx 0rpx;
      border-bottom: 1px solid #eee;
      background: #fff;
      background-size: 100% auto !important;

      .myShouyi_picker3_0_c0_ijjj {
        color: #212121;
        font-size: 28rpx;
        font-weight: 400;
      }

      .myShouyi_picker3_0_c2_ijjj {
        color: rgba(27, 139, 250, 1);
        font-size: 28rpx;
        font-weight: 500;
      }
    }

    .myShouyi_flex_2_ijjj {
      background: #FFFFFF;
      background-size: 100% auto;
      border-radius: 24rpx 24rpx 0rpx 0rpx;
      padding: 36rpx 24rpx 0rpx 24rpx;

      .myShouyi_fd2_0_ijjj {
        margin: 0rpx 0rpx 35rpx 0rpx;

        .checkTitlefd2_0_c0_ijjj {
          font-weight: 700 !important;
          font-size: 28rpx !important;
          color: #1C9AFB !important;
        }

        .myShouyi_linefd2_0_c0_ijjj {
          width: 100rpx;
          height: 8rpx;
          top: 80rpx;
          background: #d53215;
          background-size: 100% auto !important;
        }

        .myShouyi_fd2_0_c1_ijjj {
          background: #F5F5F5;
          background-size: 100% auto;
          border-radius: 12rpx;
          padding: 9rpx 15rpx 9rpx 15rpx;

          .myShouyi_fd2_0_c1_c0_ijjj {
            width: 24rpx;
            height: 24rpx;
            border-radius: 0rpx;
            margin: 0rpx 12rpx 0rpx 0rpx;
          }

          .myShouyi_fd2_0_c1_c1_ijjj {
            color: #666666;
            font-size: 22rpx;
            font-weight: 500;
          }

          .myShouyi_fd2_0_c1_c1_1_ijjj {
            color: #212121;
            font-size: 24rpx;
            font-weight: 700;
          }
        }
      }

      .myShouyi_fd2_1_ijjj {
        background: #FAFAFA;
        background-size: 100% auto;
        border-radius: 16rpx;
        padding: 32rpx;
        margin: 0rpx 0rpx 24rpx 0rpx;

        .myShouyi_fd2_1_c0_c0_ijjj {
          color: #212121;
          font-size: 28rpx;
          font-weight: 700;
          margin: 0rpx 0rpx 8rpx 0rpx;
        }

        .myShouyi_fd2_1_c0_c1_ijjj {
          color: #9C9C9C;
          font-size: 24rpx;
          font-weight: 400;
        }

        .myShouyi_fd2_1_c1_ijjj {
          color: #777777;
          font-size: 32rpx;
          font-weight: 700;
        }

        .myShouyi_fd2_1_c2_ijjj {
          color: #CF8234;
          font-size: 32rpx;
          font-weight: 700;
        }
      }
    }

    .myShouyi_fd1_0_ijjj {
      padding: 32rpx 30rpx 32rpx 30rpx;

      .myShouyi_fd1_0_c0_ijjj {
        background: url(image-path('394.png')) no-repeat;
        background-size: 100% 100%;
        padding: 24rpx;
        border-radius: 24rpx;

        .myShouyi_fd1_0_c0_c0_c0_ijjj {
          color: #FFFFFF;
          font-size: 28rpx;
          font-weight: 700;

          .myShouyi_fd1_0_c0_c0_c0_c0_ijjj {
            margin: 0rpx 0rpx 6rpx 0rpx;
            color: #FFFFFF;
            font-size: 28rpx;
            font-weight: 500;
          }

          .myShouyi_fd1_0_c0_c0_c0_c1_ijjj {
            font-size: 56rpx;
            color: #FFFFFF;
            font-weight: 700;
          }

          .myShouyi_fd1_0_c0_c0_c0_c2_ijjj {
            color: #FFFFFF;
            font-size: 24rpx;
            font-weight: 500;
            margin: 26rpx 0rpx 0rpx 0rpx;

            .myShouyi_fd1_0_c0_c0_c0_c2_c1_ijjj {
              margin: 0rpx 0rpx 0rpx 10rpx;
            }

            .myShouyi_fd1_0_c0_c0_c0_c2_c2_ijjj {
              width: 24rpx;
              height: 24rpx;
              border-radius: 0rpx;
              margin: 0rpx 0rpx 0rpx 16rpx;
            }
          }
        }

        .myShouyi_fd1_0_c0_c1_ijjj {
          color: #FFFFFF;
          font-size: 22rpx;
          font-weight: 400;
          margin: 26rpx 0rpx 0rpx 0rpx;

          .myShouyi_fd1_0_c0_c1_c0_ijjj {
            width: 18rpx;
            height: 18rpx;
            border-radius: 0rpx;
            margin: 0rpx 0rpx 0rpx 11rpx;
          }

          .myShouyi_fd1_0_c0_c1_c1_ijjj {
            border-radius: 40rpx 40rpx 40rpx 40rpx;
            width: 170rpx;
            line-height: 64rpx;
            font-size: 24rpx;
            background: #FFFFFF;
            color: #1B8BFA;
            height: 60rpx;
            font-weight: 700;
          }
        }
      }
    }

    .myShouyi_flex_0_ijjj {
      width: 750rpx;
      height: 88rpx;
      overflow: hidden;
      z-index: 10;
      top: 0rpx;
      background: url(image-path('378.png')) no-repeat;
      background-size: 100% auto !important;

      .myShouyi_fd0_0_ijjj {
        padding: 0rpx 32rpx 0rpx 32rpx;

        .myShouyi_fd0_0_c1_c0_ijjj {
          font-size: 36rpx;
          font-weight: 700;
          color: rgba(255, 255, 255, 1);
          line-height: 50rpx;
        }
      }
    }

    .myShouyi_fd0_0_c0_ijjj {
      width: 120rpx;

      .myShouyi_fd0_0_c0_c0_ijjj {
        font-size: 36rpx;
        color: rgba(255, 255, 255, 1);
      }
    }
  }

  ::v-deep .myShouyi_benbenTabsfd2_0_c0_ijjj {
    color: rgba(102, 102, 102, 1);
    font-size: 28rpx;
  }
</style>
