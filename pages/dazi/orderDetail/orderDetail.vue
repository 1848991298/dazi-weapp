<template>
  <page-body>
    <view class="page">
      <!-- #ifndef H5 -->
      <view class="flex benben-position-layout flex flex-wrap align-center orderDetail_flex_0_ijjj"
        :style="{height:(88+StatusBarRpx)+'rpx',paddingTop:StatusBarRpx+'rpx', }">
        <view class='flex flex-wrap align-center justify-between flex-sub orderDetail_fd0_0_ijjj'>
          <view class='flex flex-wrap align-center orderDetail_fd0_0_c0_ijjj' @tap.stop="handleJumpDiy" data-type="back"
            data-url="1">
            <text class='fu-iconfont2  orderDetail_fd0_0_c0_c0_ijjj'>&#xE794;</text>
          </view>
          <view class='flex flex-wrap align-stretch justify-center'>
            <text class='orderDetail_fd0_0_c1_c0_ijjj'>{{$t('详情')}}</text>
          </view>
          <view class='flex flex-wrap align-center justify-end orderDetail_fd0_0_c0_ijjj'>
          </view>
        </view>

      </view>
      <view :style="{height: (88+StatusBarRpx)+'rpx'}"></view>
      <!-- #endif -->

      <!---flex布局flex布局开始-->
      <view class="flex flex-direction flex-wrap align-stretch benben-flex-layout orderDetail_flex_1_ijjj">
        <view class='flex flex-direction flex-wrap align-stretch justify-between orderDetail_fd1_0_ijjj'>
          <text class='orderDetail_fd1_0_c0_ijjj' v-if=" dataInfo.order_status=='1'">{{$t('待接单')}}</text><text
            class='orderDetail_fd1_0_c0_ijjj' v-if=" dataInfo.order_status=='2'">{{$t('待服务')}}</text><text
            class='orderDetail_fd1_0_c0_ijjj' v-if=" dataInfo.order_status=='3'">{{$t('服务中')}}</text><text
            class='orderDetail_fd1_0_c0_ijjj'
            v-if=" dataInfo.order_status=='4' || dataInfo.order_status=='5'">{{$t('已完成')}}</text><text
            class='orderDetail_fd1_0_c0_ijjj' v-if=" dataInfo.order_status=='6'">{{$t('已拒单')}}</text><text
            class='orderDetail_fd1_0_c0_ijjj' v-if=" dataInfo.order_status=='7'">{{$t('已取消')}}</text>
          <view class='flex flex-wrap align-center orderDetail_fd1_0_c1_ijjj' v-if=" dataInfo.order_status=='1'">
            <benben-countdown class=' orderDetail_fd1_0_c1_c0_ijjj' :show-day='false' :show-hour='true'
              :show-minute='true' :show-second='true' :time-type='false' :type='1' :count-time="dataInfo.accept_surplus">

              <benben-countdown-item date-type="h"></benben-countdown-item>

              <text>:</text>

              <benben-countdown-item date-type="i"></benben-countdown-item>

              <text>:</text>

              <benben-countdown-item date-type="s"></benben-countdown-item>

              <text></text>

            </benben-countdown>
            <text>{{$t('后陪玩未接单自动取消')}}</text>
          </view>
        </view>
        <view class='flex flex-direction flex-wrap align-stretch orderDetail_fd1_1_ijjj'>
          <view class='flex flex-wrap align-center orderDetail_fd1_1_c0_ijjj'>
            <image class='orderDetail_fd1_1_c0_c0_ijjj' mode="aspectFit" :src='dataInfo.user_info && dataInfo.user_info.avatar'></image>
            <view class='flex flex-direction flex-wrap align-stretch flex-sub'>
              <view class='flex flex-wrap align-center orderDetail_fd1_1_c0_c1_c0_ijjj'>
                <text class='orderDetail_fd1_1_c0_c1_c0_c0_ijjj'>{{dataInfo.user_info && dataInfo.user_info.nickname}}</text>
                <view class='flex flex-wrap align-center'>
                  <view class='flex flex-wrap align-center orderDetail_fd1_1_c0_c1_c0_c1_c0_ijjj' v-if="dataInfo.user_info && dataInfo.user_info.gender==2">
                    <image class='orderDetail_fd1_1_c0_c1_c0_c1_c0_c0_ijjj' mode="aspectFill"
                      :src='STATIC_URL+"339.png"'></image>
                    <text class='orderDetail_fd1_1_c0_c1_c0_c1_c0_c1_ijjj'>{{dataInfo.user_info && dataInfo.user_info.age}}</text>
                  </view>
                  <view class='flex flex-wrap align-center orderDetail_fd1_1_c0_c1_c0_c1_c1_ijjj' v-if="dataInfo.user_info && dataInfo.user_info.gender!=2">
                    <image class='orderDetail_fd1_1_c0_c1_c0_c1_c0_c0_ijjj' mode="aspectFill"
                      :src='STATIC_URL+"340.png"'></image>
                    <text class='orderDetail_fd1_1_c0_c1_c0_c1_c1_c1_ijjj'>{{dataInfo.user_info && dataInfo.user_info.age}}</text>
                  </view>
                </view>
              </view>
              <view class='flex flex-wrap align-center'>
                <view class='flex flex-wrap align-center'>
                  <image class='orderDetail_fd1_1_c0_c1_c1_c0_c0_ijjj' mode="aspectFit" :src='STATIC_URL+"358.png"'
                    v-if=" dataInfo.user_info && dataInfo.user_info.address!=''"></image>
                  <text class='orderDetail_fd1_1_c0_c1_c1_c0_c1_ijjj'>{{dataInfo.user_info && dataInfo.user_info.address}}</text>
                </view>
              </view>
            </view>
            <image class='orderDetail_fd1_1_c0_c2_ijjj' mode="aspectFill" :src='STATIC_URL+"363.png"' @tap.stop="createdSession"></image>
            <image class='orderDetail_fd1_1_c0_c3_ijjj' mode="aspectFill" :src='STATIC_URL+"364.png"' @tap.stop="call"></image>
          </view>
          <view class='flex flex-wrap align-center orderDetail_fd1_1_c1_ijjj'>
            <text class='orderDetail_fd1_1_c1_c0_ijjj'>{{$t('搭组项目：')}}</text>
            <text class='orderDetail_fd1_1_c1_c1_ijjj'>线下-{{dataInfo.service_name}}</text>
          </view>
          <view class='flex flex-wrap align-center orderDetail_fd1_1_c1_ijjj'>
            <text class='orderDetail_fd1_1_c1_c0_ijjj'>{{$t('开始时间：')}}</text>
            <text class='orderDetail_fd1_1_c1_c1_ijjj'>{{dataInfo. start_date}}</text>
            <text class='orderDetail_fd1_1_c2_c2_ijjj'>{{dataInfo. service_start}}</text>
          </view>
          <view class='flex flex-wrap align-center orderDetail_fd1_1_c1_ijjj'>
            <text class='orderDetail_fd1_1_c1_c0_ijjj'>{{$t('结束时间：')}}</text>
            <text class='orderDetail_fd1_1_c2_c2_ijjj'>{{dataInfo. end_date}}</text>
            <text class='orderDetail_fd1_1_c1_c1_ijjj'>{{dataInfo. service_over}}</text>
          </view>
          <view class='flex flex-wrap align-center orderDetail_fd1_1_c1_ijjj'>
            <text class='orderDetail_fd1_1_c1_c0_ijjj'>{{$t('目的地：')}}</text>
            <text class='orderDetail_fd1_1_c1_c1_ijjj'>{{dataInfo. address}}</text>
            <image class='orderDetail_fd1_1_c4_c2_ijjj' mode="aspectFill" :src='STATIC_URL+"365.png"' @tap.stop="navigation"></image>
          </view>
          <view class='flex flex-wrap align-center orderDetail_fd1_1_c1_ijjj'>
            <text class='orderDetail_fd1_1_c1_c0_ijjj'>{{$t('其他备注：')}}</text>
            <text class='orderDetail_fd1_1_c1_c1_ijjj'>{{dataInfo.remark || '无'}}</text>
          </view>
        </view>
        <view class='flex flex-direction flex-wrap align-stretch orderDetail_fd1_2_ijjj'>
          <view class='flex flex-wrap align-center justify-between orderDetail_fd1_2_c0_ijjj'>
            <text class='orderDetail_fd1_1_c1_c1_ijjj'>{{$t('订单费用')}}</text>
            <view class='flex flex-wrap align-center orderDetail_fd1_2_c0_c1_ijjj'>
              <text>{{dataInfo.service_money}}</text>
              <text>{{$t('鲜花')}}</text>
            </view>
          </view>
          <view class='flex flex-wrap align-center justify-between orderDetail_fd1_2_c1_ijjj'>
            <text class='orderDetail_fd1_1_c1_c1_ijjj'>{{$t('交通补贴')}}</text>
            <view class='flex flex-wrap align-center orderDetail_fd1_2_c0_c1_ijjj'>
              <text>{{dataInfo.lu_price}}</text>
              <text>{{$t('鲜花')}}</text>
            </view>
          </view>
          <view class='flex flex-wrap align-center justify-end orderDetail_fd1_2_c2_ijjj'>
            <text class='orderDetail_fd1_2_c2_c0_ijjj'>{{$t('总计：')}}</text>
            <text class='orderDetail_fd1_2_c2_c1_ijjj'>{{dataInfo. order_money}}</text>
            <image class='orderDetail_fd1_2_c2_c2_ijjj' mode="aspectFill" :src='STATIC_URL+"345.png"'></image>
          </view>
        </view>
        <view class='flex flex-wrap align-center orderDetail_fd1_3_ijjj'>
        </view>
        <view class='flex flex-wrap align-center justify-end orderDetail_fd1_4_ijjj'>
          <button class='orderDetail_fd1_4_c0_ijjj' @tap.stop="openPopupFunc(3)"
            v-if=" dataInfo.order_status=='2'">{{$t('开始服务')}}</button>
          <button class='orderDetail_fd1_4_c0_ijjj' @tap.stop="openPopupFunc(1)"
            v-if=" dataInfo.order_status=='1'">{{$t('立即接单')}}</button>
          <button class='orderDetail_fd1_4_c2_ijjj' @tap.stop="openPopupFunc(2)"
            v-if=" dataInfo.order_status=='1'">{{$t('拒绝接单')}}</button>
          <button class='orderDetail_fd1_4_c2_ijjj' @tap.stop="openPopupFunc(4)"
            v-if=" dataInfo.order_status=='6' || dataInfo.order_status=='7'">{{$t('删除订单')}}</button>
        </view>
      </view>

      <!---flex布局flex布局结束-->
      <benben-popup v-model="popupShow1750062169845" :mask="true" :mask-close-able="false" mode='center'>
        <!---删除弹窗flex布局开始-->
        <view class="flex flex-direction flex-wrap align-center orderDetail_flex_2_ijjj">
          <text class='orderDetail_fd2_0_ijjj'>{{$t('提示')}}</text>
          <text class='orderDetail_fd2_1_ijjj'>{{$t('确认开始服务吗？')}}</text>
          <view class='flex flex-wrap align-center'>
            <button class='orderDetail_fd2_2_c0_ijjj' @tap.stop="popupShow1750062169845=false">{{$t('取消')}}</button>
            <button class='orderDetail_fd2_2_c1_ijjj' @tap.stop="getbt8343cfdb994fFunc()">{{$t('确认')}}</button>
          </view>
        </view>

        <!---删除弹窗flex布局结束-->

      </benben-popup>
      <benben-popup v-model="popupShow1750057923581" :mask="true" :mask-close-able="false" mode='center'>
        <!---删除弹窗flex布局开始-->
        <view class="flex flex-direction flex-wrap align-center orderDetail_flex_3_ijjj">
          <text class='orderDetail_fd3_0_ijjj'>{{$t('提示')}}</text>
          <text class='orderDetail_fd3_1_ijjj'>{{$t('确定要删除此订单？')}}</text>
          <view class='flex flex-wrap align-center orderDetail_fd3_2_ijjj'>
            <button class='orderDetail_fd3_2_c0_ijjj' @tap.stop="popupShow1750057923581=false">{{$t('取消')}}</button>
            <button class='orderDetail_fd3_2_c1_ijjj' @tap.stop="getsu85377d38fc6fFunc()">{{$t('确认')}}</button>
          </view>
        </view>

        <!---删除弹窗flex布局结束-->

      </benben-popup>
      <benben-popup v-model="popupShow1750058381633" :mask="true" :mask-close-able="false" mode='center'>
        <!---删除弹窗flex布局开始-->
        <view class="flex flex-direction flex-wrap align-center orderDetail_flex_4_ijjj">
          <text class='orderDetail_fd4_0_ijjj'>{{$t('提示')}}</text>
          <text class='orderDetail_fd4_1_ijjj'>{{$t('确认立即接单？')}}</text>
          <view class='flex flex-wrap align-center'>
            <button class='orderDetail_fd4_2_c0_ijjj' @tap.stop="popupShow1750058381633=false">{{$t('取消')}}</button>
            <button class='orderDetail_fd4_2_c1_ijjj' @tap.stop="getym83432700d3c0Func(2)">{{$t('确认')}}</button>
          </view>
        </view>

        <!---删除弹窗flex布局结束-->

      </benben-popup>
      <benben-popup v-model="popupShow1750057646458" :mask="true" :mask-close-able="false" mode='center'>
        <!---删除弹窗flex布局开始-->
        <view class="flex flex-direction flex-wrap align-center orderDetail_flex_5_ijjj">
          <text class='orderDetail_fd5_0_ijjj'>{{$t('拒单提醒')}}</text>
          <text class='orderDetail_fd5_1_ijjj'>{{$t('确认拒单后订单将自动结束，确定拒绝接单吗')}}</text>
          <view class='flex flex-wrap align-center'>
            <button class='orderDetail_fd5_2_c0_ijjj' @tap.stop="popupShow1750057646458=false">{{$t('取消')}}</button>
            <button class='orderDetail_fd5_2_c1_ijjj' @tap.stop="getym83432700d3c0Func(6)">{{$t('确认')}}</button>
          </view>
        </view>

        <!---删除弹窗flex布局结束-->

      </benben-popup>
      <benben-popup v-model="popupShow1750058760527" :mask="true" :mask-close-able="true" mode='center' :z-index='999'>
        <!---flex布局5flex布局开始-->
        <view class="flex flex-direction flex-wrap align-center justify-center benben-flex-layout">
          <view class='flex flex-direction flex-wrap align-stretch orderDetail_fd6_0_ijjj'>
            <view class='flex flex-wrap align-center justify-center orderDetail_fd6_0_c0_ijjj'>
              <text class='orderDetail_fd6_0_c0_c0_ijjj'>{{$t('温馨提示')}}</text>
            </view>

            <scroll-view class='orderDetail_fd6_0_c1_ijjj' :scroll-x='false' :scroll-y='true' :show-scrollbar='false'
              :enhanced="true">
              <view class='flex align-start benben-scroll flex'>
                <jyf-parser class='orderDetail_fd6_0_c1_c0_ijjj' :html="body | richTextFormat">
                </jyf-parser>
              </view>
            </scroll-view>

          </view>
          <image class='orderDetail_fd6_1_ijjj' mode="aspectFit" :src='STATIC_URL+"45.png"'
            @tap.stop="popupShow1750058760527=false"></image>
        </view>

        <!---flex布局5flex布局结束-->

      </benben-popup>
      <benben-popup v-model="popupShow1750058399686" :mask="true" :mask-close-able="true" mode='center' :z-index='999'>
        <!---flex布局6flex布局开始-->
        <view class="flex benben-flex-layout flex-wrap align-center">
          <view class='flex flex-direction flex-wrap align-center orderDetail_fd7_0_ijjj'>
            <image class='orderDetail_fd7_0_c0_ijjj' mode="aspectFit" :src='STATIC_URL+"282.png"'></image>
            <text class='flex-sub orderDetail_fd7_0_c1_ijjj'>{{$t('提交成功！')}}</text>
            <view class='flex flex-wrap align-center justify-center orderDetail_fd7_0_c2_ijjj'>
              <text class='orderDetail_fd7_0_c2_c0_ijjj'>{{$t('知道了')}}</text>
            </view>
          </view>
        </view>

        <!---flex布局6flex布局结束-->

      </benben-popup>
      <benben-popup v-model="popupShow1750059249432" :mask="true" :mask-close-able="true" mode='bottom' :z-index='999'>
        <!---flex布局7flex布局开始-->
        <view class="flex benben-flex-layout flex-wrap align-center">
          <view class='flex flex-direction flex-wrap align-stretch orderDetail_fd8_0_ijjj'>
            <view class='flex flex-wrap align-center justify-center orderDetail_fd8_0_c0_ijjj'>
              <text class='orderDetail_fd8_0_c0_c0_ijjj'>{{$t('评价')}}</text>
              <image class='orderDetail_fd8_0_c0_c1_ijjj' mode="aspectFit" :src='STATIC_URL+"116.png"'></image>
            </view>
            <view class='flex flex-direction flex-wrap align-stretch orderDetail_fd8_0_c1_ijjj'>
              <view class='flex flex-direction flex-wrap align-stretch orderDetail_fd8_0_c1_c0_ijjj'>
                <text class='orderDetail_fd8_0_c1_c0_c0_ijjj'>{{$t('服务满意度')}}</text>
                <benben-select-diy ref="showSelectPopup1750058896288" class-text='flex align-center'
                  :items.sync="manyiList" v-model="manyi_id" default-type="id" default-label="name"
                  :allow-cancel='false' type="radio" :disabled='false'>
                  <benben-select-item v-for='(item,key0) in manyiList' :hand-value='item.id' :key='key0'>
                    <template #selected>
                      <view class='flex align-center justify-center flex orderDetail_fd8_0_c1_c0_c1_c0_ijjj'>
                        <text>{{item.name}}</text>
                      </view>
                    </template><template #no-selected>
                      <view class='flex align-center justify-center flex orderDetail_fd8_0_c1_c0_c1_c1_ijjj'>
                        <text>{{item.name}}</text>
                      </view>
                    </template></benben-select-item></benben-select-diy>
              </view>
              <view class='flex flex-direction flex-wrap align-stretch orderDetail_fd8_0_c1_c0_ijjj'>
                <text class='orderDetail_fd8_0_c1_c0_c0_ijjj'>{{$t('技术水平')}}</text>
                <benben-select-diy ref="showSelectPopup1750059254679" class-text='flex align-center'
                  :items.sync="manyiList" v-model="manyi_id" default-type="id" default-label="name" :allow-cancel='true'
                  type="checkbox" :disabled='false' :max-select="-1">
                  <benben-select-item v-for='(item,key0) in manyiList' :hand-value='item.id' :key='key0'>
                    <template #selected>
                      <view class='flex align-center justify-center flex orderDetail_fd8_0_c1_c0_c1_c0_ijjj'>
                        <text>{{item.name}}</text>
                      </view>
                    </template><template #no-selected>
                      <view class='flex align-center justify-center flex orderDetail_fd8_0_c1_c0_c1_c1_ijjj'>
                        <text>{{item.name}}</text>
                      </view>
                    </template></benben-select-item></benben-select-diy>
              </view>
              <view class='flex flex-direction flex-wrap align-stretch orderDetail_fd8_0_c1_c0_ijjj'>
                <text class='orderDetail_fd8_0_c1_c0_c0_ijjj'>{{$t('其他评语')}}</text>
                <benben-select-diy ref="showSelectPopup1750059439642" class-text='flex align-center'
                  :items.sync="manyiList" v-model="manyi_id" default-type="id" default-label="name" :allow-cancel='true'
                  type="checkbox" :disabled='false' :max-select="-1">
                  <benben-select-item v-for='(item,key0) in manyiList' :hand-value='item.id' :key='key0'>
                    <template #selected>
                      <view class='flex align-center justify-center flex orderDetail_fd8_0_c1_c0_c1_c0_ijjj'>
                        <text>{{item.name}}</text>
                      </view>
                    </template><template #no-selected>
                      <view class='flex align-center justify-center flex orderDetail_fd8_0_c1_c0_c1_c1_ijjj'>
                        <text>{{item.name}}</text>
                      </view>
                    </template></benben-select-item></benben-select-diy>
              </view>
            </view>
            <view class='flex flex-wrap align-center justify-center orderDetail_fd8_0_c2_ijjj'>
              <text class='orderDetail_fd8_0_c2_c0_ijjj'>{{$t('提交评价')}}</text>
            </view>
          </view>
        </view>

        <!---flex布局7flex布局结束-->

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
        "popupShow1750059249432": false,
        "popupShow1750058399686": false,
        "popupShow1750058760527": false,
        "popupShow1750057646458": false,
        "popupShow1750058381633": false,
        "popupShow1750057923581": false,
        "popupShow1750062169845": false,
        "body": "富文本",
        "manyiList": [{
          "id": "1",
          "name": "非常满意"
        }, {
          "id": "2",
          "name": "很满意"
        }, {
          "id": "3",
          "name": "满意"
        }, {
          "id": "4",
          "name": "一般"
        }, {
          "id": "5",
          "name": "不满意"
        }],
        "manyi_id": "",
        /** is_pingjia【是否评价过 1 评价过 0 没评价过】
         *   user_id【会员列表ID】
         *   freeproductlist_id【商品列表ID】
         *   address_lng【经度】
         *   address_lat【纬度】
         *   address_address【详细地址】
         *   address_district【区】
         *   address_city【市】
         *   address_province【省】
         *   freeservicetime_id【服务时间ID】
         *   freeexpertlist_id【达人列表ID】
         *   freeserviceitems_id【服务项目ID】
         *   member_id【企业id】
         *   is_del【是否删除】
         *   sort【排序】
         *   status【状态】
         *   create_time【创建时间】
         *   update_time【更新时间】
         *   refund_money【退款金额】
         *   cancel_time【取消时间】
         *   pay_type【支付方式】
         *   cancel_remark【取消备注】
         *   order_status【订单状态】
         *   remark【备注】
         *   distance【距离】
         *   address【服务地址】
         *   lu_price【路费】
         *   order_money【总金额】
         *   accept_time【接单时间】
         *   arrive_time【到达时间】
         *   go_time【出发时间】
         *   refuse_accept_reason【技师拒绝原因】
         *   service_over【服务结束时间】
         *   service_start【服务开始时间】
         *   service_unit_price【服务单价】
         *   freeserviceitems_service_name【服务项目】
         *   freeproductlist_goods_name【商品名称】
         *   create_id【创建人】
         *   freeservicetime_time_area【时间段】
         *   date【日期】
         *   freeexpertlist_avatar【达人头像】
         *   order_sn【订单编号】
         *   freeexpertlist_identification【达人标识】
         *   user_nickname【昵称】
         *   aid【ID】 **/
        "dataInfo": {
          "aid": "",
          "user_nickname": "",
          "freeexpertlist_identification": "",
          "order_sn": "",
          "freeexpertlist_avatar": "",
          "date": "",
          "freeservicetime_time_area": "",
          "create_id": "",
          "freeproductlist_goods_name": "",
          "freeserviceitems_service_name": "",
          "service_unit_price": "",
          "service_start": "",
          "service_over": "",
          "refuse_accept_reason": "",
          "go_time": "",
          "arrive_time": "",
          "accept_time": "",
          "order_money": "",
          "lu_price": "",
          "address": "",
          "distance": "",
          "remark": "",
          "order_status": "",
          "cancel_remark": "",
          "pay_type": "",
          "cancel_time": "",
          "refund_money": "",
          "update_time": "",
          "create_time": "",
          "status": "",
          "sort": "",
          "is_del": "",
          "member_id": "",
          "freeserviceitems_id": "",
          "freeexpertlist_id": "",
          "freeservicetime_id": "",
          "address_province": "",
          "address_city": "",
          "address_district": "",
          "address_address": "",
          "address_lat": "",
          "address_lng": "",
          "freeproductlist_id": "",
          "user_id": "",
          "is_pingjia": 0
        },
        "time": "900",
        "order_sn": "DDBH250619104844752828"
      };
    },
    computed: {

    },
    watch: {},
    onLoad(options) {
      let {
        order_sn
      } = options
      if (order_sn !== undefined) this.order_sn = order_sn
      this.getae8340eeb0e24dFunc()
      this.getuu41568f1b6f87Func()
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
      async createdSession() {
      	console.log(111111111111111111111, this.$store.state.sessionUserList)
      	let realList = this.$store.state.sessionUserList.filter(i => {
      		return i.to == this.dataInfo.chat_uid
      	})
      	console.log(realList)
      	if (realList.length > 0) {
      		// 进入聊天页面
      		let name = realList[0].remark !== '' ? realList[0].remark : realList[0].userInfo.nickname;
      		let id = realList[0].session_id;
      		let to = realList[0].to;
      		let isTop = realList[0].isTop || 0;
      		uni.navigateTo({
      			url: `/pages/addressBook/components/chatReal/index?type=one&name=${name}&id=${id}&to=${to}&isTop=${isTop}&uid=${this.uid}&lid=${this.lid}`
      		});
      	} else {
      		let {
      			api_token,
      			uid
      		} = this.$store.state.WSURL;
      		let data = {
      			from: uid,
      			session_id: `C2C-${this.userIdataInfonfo.chat_uid}`,
      			api_token
      		};
      		let res = await this.$api.post(global.apiUrls.createdSession, data);
      		console.log(res);
      		if (res.data.code === '1') {
      			uni.setStorageSync('get_zhuan_info', res.data.data);
      			let objCom = {
      				id: res.data.data.session_id,
      				obj: res.data.data
      			};
      			this.$store.commit('ADD_USER_SESSION_LIST', objCom);
      			// 进入聊天页面
      			let name = res.data.data.remark !== '' ? res.data.data.remark : res.data.data.userInfo
      				.nickname;
      			let id = res.data.data.session_id;
      			let to = res.data.data.to;
      			let isTop = res.data.data.isTop;
      			uni.navigateTo({
      				url: `/pages/addressBook/components/chatReal/index?type=one&name=${name}&id=${id}&to=${to}&isTop=${isTop}&uid=${this.uid}&lid=${this.lid}`
      			});
      		}
      	}
      },
      // 导航
      navigation() {
        // console.log('zoulem');
        uni.getLocation({
          type: 'gcj02', //返回可以用于uni.openLocation的经纬度
          success: (res) => {
            const latitude = this.dataInfo.address_lat;
            const longitude = this.dataInfo.address_lng;
            uni.openLocation({
              latitude: parseFloat(latitude),
              longitude: parseFloat(longitude),
              name: this.dataInfo.address,
              address: this.dataInfo.address_address,
              success: function() {
                console.log('success');
              }
            });
          }
        });
      },
      // 打电话
      call(){
        uni.makePhoneCall({
          phoneNumber: this.dataInfo.user_mobile
        })
      },

      //查询服务订单详情
      async getae8340eeb0e24dFunc() {
        //请求方法
        //数据验证


        let datadataInfo = await this.$api.get(global.apiUrls.post68340eeb0e24d, {
          order_sn: this.order_sn
        });

        if (datadataInfo.data.code != 1) {
          this.$message.info(datadataInfo.data.msg);
          return
        }
        let infodataInfo = datadataInfo.data;
        this.dataInfo = infodataInfo.data

      },
      //打开弹窗
      openPopupFunc(type) {
        if (type == '1') {
          this.popupShow1750058381633 = true;
        } else if (type == '2') {
          this.popupShow1750057646458 = true;
        } else if (type == '3') {
          this.popupShow1750062169845 = true;
        } else {
          this.popupShow1750057923581 = true;
        }
      },
      //陪玩师接单/拒单按钮
      async getym83432700d3c0Func(status) {
        //请求方法
        //数据验证


        let data683432700d3c0 = await this.$api.dbPost(global.apiUrls.post683432700d3c0, {
          order_sn: this.order_sn,
          order_status: status
        });
        if (!data683432700d3c0) return
        if (data683432700d3c0.data.code != 1) {
          this.$message.info(data683432700d3c0.data.msg);
          return
        }
        let info683432700d3c0 = data683432700d3c0.data;


        if (status == '2') {
          this.popupShow1750058381633 = false;
          // this.popupShow1750058760527 = true;
        } else {
          this.popupShow1750057646458 = false;
          uni.showToast({
            title: this.$t('已拒绝'),
            mask: true,
            icon: 'none',
            duration: 1500
          });
        }
        setTimeout(() => {
          this.getae8340eeb0e24dFunc()
        }, 500)
      },
      //服务订单--开始服务
      async getbt8343cfdb994fFunc() {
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


        this.popupShow1750062169845 = false;
        uni.showToast({
          title: this.$t('已开始'),
          mask: true,
          icon: 'none',
          duration: 1500
        });
        setTimeout(() => {
          this.getae8340eeb0e24dFunc()
        }, 500)
      },
      //删除订单
      async getsu85377d38fc6fFunc() {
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


        this.popupShow1750057923581 = false;
        uni.showToast({
          title: this.$t('删除成功'),
          mask: true,
          icon: 'none',
          duration: 1500
        });
        setTimeout(() => {
          this.$urouter.navigateBack(1);
        }, 500)
      },
      //系统文章--获取系统单页内容
      async getuu41568f1b6f87Func() {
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

      }
    }
  };
</script>
<style lang="scss" scoped>
  .page {
    width: 100vw;
    overflow-x: hidden;
    min-height: calc(100vh - var(--benben-window-bottom, 0px));
    background: url(image-path('362.png')) no-repeat;
    background-size: 100% auto;

    .orderDetail_fd8_0_ijjj {
      background: #FFFFFF;
      background-size: 100% auto;
      width: 100%;
      border-radius: 24rpx 24rpx 0rpx 0rpx;

      .orderDetail_fd8_0_c0_ijjj {
        padding: 26rpx 0rpx 26rpx 0rpx;
        border-bottom: 1px solid #eee;
        position: relative;

        .orderDetail_fd8_0_c0_c0_ijjj {
          color: #212121;
          font-size: 32rpx;
          font-weight: 500;
        }

        .orderDetail_fd8_0_c0_c1_ijjj {
          width: 40rpx;
          height: 40rpx;
          border-radius: 0rpx;
          position: absolute;
          right: 30rpx;
          top: 30rpx;
        }
      }

      .orderDetail_fd8_0_c1_ijjj {
        padding: 32rpx 30rpx 32rpx 30rpx;
      }

      .orderDetail_fd8_0_c2_ijjj {
        background: #8262F6;
        height: 96rpx;
        width: 100%;

        .orderDetail_fd8_0_c2_c0_ijjj {
          color: #FFFFFF;
          font-size: 36rpx;
          font-weight: 500;
        }
      }
    }

    .orderDetail_fd8_0_c1_c0_ijjj {
      margin: 0rpx 0rpx 54rpx 0rpx;
    }

    .orderDetail_fd8_0_c1_c0_c0_ijjj {
      color: #333333;
      font-size: 32rpx;
      font-weight: 500;
      margin: 0rpx 0rpx 18rpx 0rpx;
    }

    .orderDetail_fd8_0_c1_c0_c1_c0_ijjj {
      background: #8262F6;
      width: 122rpx;
      height: 47rpx;
      color: #FFFFFF;
      font-size: 22rpx;
      font-weight: 500;
      border-radius: 8rpx;
      margin: 0rpx 16rpx 0rpx 0rpx;
    }

    .orderDetail_fd8_0_c1_c0_c1_c1_ijjj {
      background: #F5F5F5;
      width: 122rpx;
      height: 47rpx;
      border-radius: 8rpx;
      color: #777777;
      font-size: 22rpx;
      font-weight: 400;
      margin: 0rpx 16rpx 0rpx 0rpx;
    }

    .orderDetail_fd7_0_ijjj {
      background: #FFFFFF;
      width: 540rpx;
      height: 499rpx;
      border-radius: 24rpx;

      .orderDetail_fd7_0_c0_ijjj {
        width: 250rpx;
        height: 180rpx;
        border-radius: 0rpx;
        margin: 69rpx 0rpx 42rpx 0rpx;
      }

      .orderDetail_fd7_0_c1_ijjj {
        color: #333333;
        font-size: 32rpx;
        font-weight: 500;
      }

      .orderDetail_fd7_0_c2_ijjj {
        width: 100%;
        padding: 24rpx 0rpx 24rpx 0rpx;
        border-top: 1px solid #eee;

        .orderDetail_fd7_0_c2_c0_ijjj {
          color: #8262F6;
          font-size: 32rpx;
          font-weight: 500;
        }
      }
    }

    .orderDetail_fd6_0_ijjj {
      background: #FFFFFF;
      width: 540rpx;
      height: 472rpx;
      border-radius: 24rpx;
      padding: 28rpx 32rpx 45rpx 32rpx;
      margin: 0rpx 0rpx 48rpx 0rpx;

      .orderDetail_fd6_0_c0_ijjj {
        margin: 0rpx 0rpx 16rpx 0rpx;

        .orderDetail_fd6_0_c0_c0_ijjj {
          color: #333333;
          font-size: 32rpx;
          font-weight: 500;
        }
      }

      .orderDetail_fd6_0_c1_ijjj {
        touch-action: none;
        width: 100%;
        height: 300rpx;
      }
    }

    .orderDetail_fd6_1_ijjj {
      width: 56rpx;
      height: 56rpx;
      border-radius: 0rpx;
    }

    .orderDetail_flex_5_ijjj {
      background: #fff;
      width: 540rpx;
      border-radius: 24rpx;

      .orderDetail_fd5_0_ijjj {
        color: #212121;
        font-size: 36rpx;
        font-weight: 500;
        margin: 40rpx 0rpx 0rpx 0rpx;
      }

      .orderDetail_fd5_1_ijjj {
        line-height: 52rpx;
        font-size: 32rpx;
        font-weight: 400;
        color: #777777;
        margin: 32rpx 32rpx 32rpx 32rpx;
        text-align: center;
      }

      .orderDetail_fd5_2_c0_ijjj {
        line-height: 94rpx;
        border-radius: 0rpx 0rpx 0rpx 24rpx;
        font-size: 32rpx;
        background: #fff;
        color: #999999;
        border-top: 1px solid #eee;
        font-weight: 400;
        width: 270rpx;
      }

      .orderDetail_fd5_2_c1_ijjj {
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

    .orderDetail_flex_4_ijjj {
      background: #fff;
      width: 540rpx;
      border-radius: 24rpx;

      .orderDetail_fd4_0_ijjj {
        color: #333333;
        font-size: 32rpx;
        font-weight: 500;
        margin: 40rpx 0rpx 0rpx 0rpx;
      }

      .orderDetail_fd4_1_ijjj {
        line-height: 52rpx;
        font-size: 32rpx;
        font-weight: 400;
        color: #333333;
        margin: 32rpx 32rpx 32rpx 32rpx;
        text-align: center;
      }

      .orderDetail_fd4_2_c0_ijjj {
        line-height: 94rpx;
        border-radius: 0rpx 0rpx 0rpx 24rpx;
        font-size: 32rpx;
        background: #fff;
        color: #999999;
        border-top: 1px solid #eee;
        font-weight: 500;
        width: 270rpx;
      }

      .orderDetail_fd4_2_c1_ijjj {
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

    .orderDetail_flex_3_ijjj {
      background: #fff;
      width: 540rpx;
      border-radius: 24rpx;

      .orderDetail_fd3_0_ijjj {
        margin: 40rpx 0rpx 0rpx 0rpx;
        color: #333333;
        font-size: 32rpx;
        font-weight: 500;
      }

      .orderDetail_fd3_1_ijjj {
        line-height: 52rpx;
        font-size: 32rpx;
        font-weight: 400;
        color: #333333;
        margin: 32rpx 32rpx 0rpx 32rpx;
        text-align: center;
      }

      .orderDetail_fd3_2_ijjj {
        margin: 32rpx 0rpx 0rpx 0rpx;

        .orderDetail_fd3_2_c0_ijjj {
          line-height: 94rpx;
          border-radius: 0rpx 0rpx 0rpx 24rpx;
          font-size: 32rpx;
          background: #fff;
          color: #999999;
          border-top: 1px solid #eee;
          font-weight: 500;
          width: 270rpx;
        }

        .orderDetail_fd3_2_c1_ijjj {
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

    .orderDetail_flex_2_ijjj {
      background: #fff;
      width: 540rpx;
      border-radius: 24rpx;

      .orderDetail_fd2_0_ijjj {
        color: #333333;
        font-size: 32rpx;
        font-weight: 500;
        margin: 40rpx 0rpx 0rpx 0rpx;
      }

      .orderDetail_fd2_1_ijjj {
        line-height: 52rpx;
        font-size: 32rpx;
        font-weight: 400;
        color: #333333;
        margin: 32rpx 32rpx 32rpx 32rpx;
        text-align: center;
      }

      .orderDetail_fd2_2_c0_ijjj {
        line-height: 94rpx;
        border-radius: 0rpx 0rpx 0rpx 24rpx;
        font-size: 32rpx;
        background: #fff;
        color: #999999;
        border-top: 1px solid #eee;
        font-weight: 500;
        width: 270rpx;
      }

      .orderDetail_fd2_2_c1_ijjj {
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

    .orderDetail_flex_1_ijjj {
      padding: 0rpx 24rpx 0rpx 24rpx;

      .orderDetail_fd1_0_ijjj {
        margin: 19rpx 0rpx 30rpx 0rpx;

        .orderDetail_fd1_0_c1_ijjj {
          margin: 8rpx 0rpx 0rpx 0rpx;
          color: #FFFFFF;
          font-size: 24rpx;
          font-weight: 400;

          .orderDetail_fd1_0_c1_c0_ijjj {
            background: transparent;
          }
        }
      }

      .orderDetail_fd1_1_ijjj {
        border-radius: 24rpx;
        background: #FFFFFF;
        background-size: 100% auto;
        padding: 32rpx 32rpx 12rpx 32rpx;
        margin: 0rpx 0rpx 24rpx 0rpx;

        .orderDetail_fd1_1_c0_ijjj {
          padding: 0rpx 0rpx 32rpx 0rpx;
          border-bottom: 1px solid #eee;
          margin-bottom: 32rpx;

          .orderDetail_fd1_1_c0_c0_ijjj {
            width: 96rpx;
            height: 96rpx;
            border-radius: 48rpx;
            margin: 0rpx 24rpx 0rpx 0rpx;
          }

          .orderDetail_fd1_1_c0_c1_c0_ijjj {
            margin: 0rpx 0rpx 12rpx 0rpx;

            .orderDetail_fd1_1_c0_c1_c0_c0_ijjj {
              color: #333333;
              font-size: 30rpx;
              font-weight: 700;
            }

            .orderDetail_fd1_1_c0_c1_c0_c1_c0_ijjj {
              border-radius: 8rpx 8rpx 8rpx 8rpx;
              background: rgba(248, 103, 157, 0.12);
              padding: 3rpx 9rpx 3rpx 9rpx;
              margin: 0rpx 0rpx 0rpx 16rpx;

              .orderDetail_fd1_1_c0_c1_c0_c1_c0_c1_ijjj {
                color: #F8679D;
                font-size: 20rpx;
                font-weight: 400;
              }
            }

            .orderDetail_fd1_1_c0_c1_c0_c1_c1_ijjj {
              border-radius: 8rpx 8rpx 8rpx 8rpx;
              background: rgba(28, 138, 250, 0.12);
              padding: 3rpx 9rpx 3rpx 9rpx;
              margin: 0rpx 0rpx 0rpx 16rpx;

              .orderDetail_fd1_1_c0_c1_c0_c1_c1_c1_ijjj {
                color: #1C8AFA;
                font-size: 20rpx;
                font-weight: 400;
              }
            }
          }

          .orderDetail_fd1_1_c0_c1_c1_c0_c0_ijjj {
            width: 24rpx;
            height: 26rpx;
            border-radius: 0rpx;
            margin: 0rpx 16rpx 0rpx 0rpx;
          }

          .orderDetail_fd1_1_c0_c1_c1_c0_c1_ijjj {
            color: #1B8BFA;
            font-size: 24rpx;
            font-weight: 500;
          }

          .orderDetail_fd1_1_c0_c2_ijjj {
            width: 72rpx;
            height: 72rpx;
            border-radius: 0rpx;
          }

          .orderDetail_fd1_1_c0_c3_ijjj {
            width: 72rpx;
            height: 72rpx;
            border-radius: 0rpx;
            margin: 0rpx 0rpx 0rpx 32rpx;
          }
        }
      }

      .orderDetail_fd1_2_ijjj {
        border-radius: 24rpx;
        background: #FFFFFF;
        background-size: 100% auto;
        padding: 30rpx 32rpx 0rpx 32rpx;

        .orderDetail_fd1_2_c0_ijjj {
          padding: 0rpx 0rpx 24rpx 0rpx;
        }

        .orderDetail_fd1_2_c1_ijjj {
          padding: 0rpx 0rpx 24rpx 0rpx;
          border-bottom: 1px solid #eee;
        }

        .orderDetail_fd1_2_c2_ijjj {
          padding: 24rpx 0rpx 24rpx 0rpx;

          .orderDetail_fd1_2_c2_c0_ijjj {
            color: #333333;
            font-size: 24rpx;
            font-weight: 400;
          }

          .orderDetail_fd1_2_c2_c1_ijjj {
            color: #FE6718;
            font-size: 36rpx;
            font-weight: 700;
          }

          .orderDetail_fd1_2_c2_c2_ijjj {
            width: 28rpx;
            height: 28rpx;
            border-radius: 0rpx;
            margin: 0rpx 0rpx 0rpx 6rpx;
          }
        }
      }

      .orderDetail_fd1_3_ijjj {
        width: 100%;
        height: 200rpx;
      }

      .orderDetail_fd1_4_ijjj {
        width: 100%;
        height: 100rpx;
        background: #FFFFFF;
        background-size: 100% auto;
        position: fixed;
        left: 0rpx;
        bottom: calc(0rpx + var(--benben-window-bottom, 0px));
        padding: 0rpx 24rpx 0rpx 24rpx;
      }
    }

    .orderDetail_fd1_0_c0_ijjj {
      color: #FFFFFF;
      font-size: 32rpx;
      font-weight: 500;
    }

    .orderDetail_fd1_1_c0_c1_c0_c1_c0_c0_ijjj {
      width: 18rpx;
      height: 18rpx;
      border-radius: 0rpx;
      margin: 0rpx 4rpx 0rpx 0rpx;
    }

    .orderDetail_fd1_1_c1_ijjj {
      margin: 0rpx 0rpx 20rpx 0rpx;
    }

    .orderDetail_fd1_1_c1_c0_ijjj {
      color: #999999;
      font-size: 28rpx;
      font-weight: 500;
      width: 170rpx;
    }

    .orderDetail_fd1_1_c1_c1_ijjj {
      color: #333333;
      font-size: 28rpx;
      font-weight: 500;
    }

    .orderDetail_fd1_1_c2_c2_ijjj {
      color: #333333;
      font-size: 28rpx;
      font-weight: 500;
      margin: 0rpx 0rpx 0rpx 10rpx;
    }

    .orderDetail_fd1_1_c4_c2_ijjj {
      width: 30rpx;
      height: 30rpx;
      border-radius: 0rpx;
      margin: 0rpx 0rpx 0rpx 30rpx;
    }

    .orderDetail_fd1_2_c0_c1_ijjj {
      color: #333333;
      font-size: 28rpx;
      font-weight: 700;
    }

    .orderDetail_fd1_4_c0_ijjj {
      border-radius: 40rpx 40rpx 40rpx 40rpx;
      width: 170rpx;
      line-height: 60rpx;
      font-size: 24rpx;
      background: #1B8BFA;
      color: #FFFFFF;
      height: 60rpx;
      font-weight: 400;
      margin: 0rpx 0rpx 0rpx 24rpx;
    }

    .orderDetail_fd1_4_c2_ijjj {
      border-radius: 50rpx;
      width: 170rpx;
      line-height: 60rpx;
      font-size: 24rpx;
      background: #F6F6F6;
      color: rgba(51, 51, 51, 1);
      height: 60rpx;
      font-weight: 400;
      margin: 0rpx 0rpx 0rpx 24rpx;
    }

    .orderDetail_flex_0_ijjj {
      width: 750rpx;
      height: 88rpx;
      overflow: hidden;
      z-index: 10;
      top: 0rpx;
      background: url(image-path('362.png')) no-repeat;
      background-size: 100% auto !important;

      .orderDetail_fd0_0_ijjj {
        padding: 0rpx 32rpx 0rpx 32rpx;

        .orderDetail_fd0_0_c1_c0_ijjj {
          font-size: 36rpx;
          font-weight: 700;
          color: rgba(255, 255, 255, 1);
          line-height: 50rpx;
        }
      }
    }

    .orderDetail_fd0_0_c0_ijjj {
      width: 120rpx;

      .orderDetail_fd0_0_c0_c0_ijjj {
        font-size: 36rpx;
        color: rgba(255, 255, 255, 1);
      }
    }
  }

  ::v-deep .orderDetail_fd6_0_c1_c0_ijjj {
    width: 100%;
    color: #999999;
  }
</style>
